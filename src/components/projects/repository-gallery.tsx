"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./repository-gallery.module.css";

interface Repository {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
}

type SortOrder = "updated" | "stars" | "name";

const updatedDateFormatter = new Intl.DateTimeFormat("en", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export default function RepositoryGallery() {
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("all");
  const [sort, setSort] = useState<SortOrder>("updated");
  const [initialLimit, setInitialLimit] = useState(6);
  const [visibleCount, setVisibleCount] = useState(6);
  const [revealStart, setRevealStart] = useState<number | null>(null);
  const limitRef = useRef(6);

  async function loadRepositories() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/github-repos");
      const payload = (await response.json()) as Repository[] | { error?: string };
      if (!response.ok || !Array.isArray(payload)) {
        throw new Error("error" in payload && payload.error ? payload.error : "Repositories could not be loaded.");
      }
      setRepositories(payload);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Repositories could not be loaded.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void loadRepositories(); }, []);

  useEffect(() => {
    function updateResponsiveLimit() {
      const nextLimit = window.innerWidth <= 600 ? 3 : window.innerWidth <= 1024 ? 4 : 6;
      if (limitRef.current === nextLimit) return;

      limitRef.current = nextLimit;
      setInitialLimit(nextLimit);
      setVisibleCount(nextLimit);
      setRevealStart(null);
    }

    updateResponsiveLimit();
    window.addEventListener("resize", updateResponsiveLimit);
    return () => window.removeEventListener("resize", updateResponsiveLimit);
  }, []);

  const languages = useMemo(
    () => [...new Set(repositories.map((repository) => repository.language).filter((item): item is string => Boolean(item)))].sort((a, b) => a.localeCompare(b)),
    [repositories],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return repositories
      .filter((repository) => (!needle || `${repository.name} ${repository.description ?? ""}`.toLocaleLowerCase().includes(needle)))
      .filter((repository) => language === "all" || repository.language === language)
      .sort((a, b) => {
        if (sort === "stars") return b.stargazers_count - a.stargazers_count || a.name.localeCompare(b.name);
        if (sort === "name") return a.name.localeCompare(b.name);
        return Date.parse(b.updated_at) - Date.parse(a.updated_at);
      });
  }, [repositories, query, language, sort]);

  const visibleRepositories = filtered.slice(0, visibleCount);
  const isCollapsed = visibleCount <= initialLimit;
  const canLoadMore = visibleCount < filtered.length;

  function resetVisibleCount() {
    setVisibleCount(initialLimit);
    setRevealStart(null);
  }

  function clearFilters() {
    setQuery("");
    setLanguage("all");
    setSort("updated");
    resetVisibleCount();
  }

  function loadMore() {
    const nextVisibleCount = Math.min(visibleCount + initialLimit, filtered.length);
    setRevealStart(visibleCount);
    setVisibleCount(nextVisibleCount);
  }

  function showLess() {
    resetVisibleCount();
  }

  return (
    <section className={styles.gallery} aria-labelledby="repository-heading">
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>03 / Public repositories</p>
          <h2 id="repository-heading">Repositories, in progress.</h2>
          <p className={styles.intro}>A live index of public work on GitHub, with its original metadata.</p>
        </div>
        <p className={styles.count} aria-live="polite"><strong>{loading ? "—" : filtered.length}</strong><span> / {loading ? "…" : repositories.length} repositories</span></p>
      </header>

      <div className={styles.toolbar}>
        <label className={styles.search}>
          <span className={styles.srOnly}>Search repository name or description</span>
          <span aria-hidden="true">⌕</span>
          <input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              resetVisibleCount();
            }}
            placeholder="Search the archive"
          />
        </label>
        <label className={styles.selectLabel}>
          <span>Language</span>
          <select
            value={language}
            onChange={(event) => {
              setLanguage(event.target.value);
              resetVisibleCount();
            }}
          >
            <option value="all">All languages</option>
            {languages.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label className={styles.selectLabel}>
          <span>Sort by</span>
          <select
            value={sort}
            onChange={(event) => {
              setSort(event.target.value as SortOrder);
              resetVisibleCount();
            }}
          >
            <option value="updated">Recently updated</option>
            <option value="stars">Most stars</option>
            <option value="name">Name</option>
          </select>
        </label>
        <button type="button" className={styles.clear} onClick={clearFilters} disabled={!query && language === "all" && sort === "updated"}>Clear filters</button>
      </div>

      {loading ? (
        <div className={styles.state} role="status"><span className={styles.stateRule} />Loading public repositories…</div>
      ) : error ? (
        <div className={styles.state} role="alert"><p>{error}</p><button type="button" className={styles.retry} onClick={() => void loadRepositories()}>Try again</button></div>
      ) : filtered.length === 0 ? (
        <div className={styles.state}><span className={styles.stateRule} />{repositories.length ? "No repositories match these filters." : "No public repositories were found."}</div>
      ) : (
        <>
          <div className={styles.grid} id="repository-results" data-collapsed={isCollapsed}>
            {visibleRepositories.map((repository, index) => (
              <article
                className={`${styles.card} ${revealStart !== null && index >= revealStart && index < visibleCount ? styles.revealedCard : ""}`}
                key={repository.id}
              >
                <div className={styles.cardTop}>
                  <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.updated}>Updated {updatedDateFormatter.format(new Date(repository.updated_at))}</span>
                </div>
                <div className={styles.identity} aria-hidden="true"><span>{repository.name.slice(0, 1).toUpperCase()}</span><i /></div>
                <h3>{repository.name}</h3>
                <p className={styles.description}>{repository.description || "No description provided by repository."}</p>
                <div className={styles.meta}>
                  {repository.language && <span className={styles.language}><i />{repository.language}</span>}
                  <span className={styles.stars}>☆ {repository.stargazers_count}</span>
                  {repository.fork && <span className={styles.flag}>Fork</span>}
                  {repository.archived && <span className={styles.flag}>Archived</span>}
                </div>
                <a className={styles.link} href={repository.html_url} target="_blank" rel="noreferrer" aria-label={`Open ${repository.full_name} on GitHub`}>
                  View on GitHub <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
          <div className={styles.disclosure}>
            <p className={styles.showingCount} aria-live="polite">
              {isCollapsed ? (
                <>
                  <span className={styles.mobileCount}>Showing {Math.min(filtered.length, 3)} of {filtered.length} repositories</span>
                  <span className={styles.tabletCount}>Showing {Math.min(filtered.length, 4)} of {filtered.length} repositories</span>
                  <span className={styles.desktopCount}>Showing {Math.min(filtered.length, 6)} of {filtered.length} repositories</span>
                </>
              ) : (
                <>Showing {visibleRepositories.length} of {filtered.length} repositories</>
              )}
            </p>
            {canLoadMore ? (
              <button type="button" className={styles.disclosureButton} onClick={loadMore} aria-controls="repository-results">
                Load more repositories <span aria-hidden="true">↓</span>
              </button>
            ) : filtered.length > initialLimit ? (
              <button type="button" className={styles.disclosureButton} onClick={showLess} aria-controls="repository-results">
                Show less <span aria-hidden="true">↑</span>
              </button>
            ) : null}
          </div>
        </>
      )}
    </section>
  );
}
