"use client";

import { useEffect, useState } from "react";

export default function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyEmail() {
    const address = "vedanthegu36@gmail.com";
    try {
      let copiedToClipboard = false;
      if (navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(address);
          copiedToClipboard = true;
        } catch {
          copiedToClipboard = false;
        }
      }
      if (!copiedToClipboard) {
        const input = document.createElement("textarea");
        input.value = address;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        try {
          copiedToClipboard = document.execCommand("copy");
        } finally {
          input.remove();
        }
      }
      if (!copiedToClipboard) throw new Error("Clipboard copy failed");
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      onClick={copyEmail}
      aria-label={copied ? "Email address copied to clipboard" : "Copy email address"}
      aria-live="polite"
      className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition hover:scale-105 hover:shadow-[0_6px_22px_rgba(205,169,219,0.16)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fuchsia-200/80"
    >
      {copied ? "Email copied ✓" : "Copy email ↗"}
    </button>
  );
}
