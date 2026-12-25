import styles from "./case-study.module.css";

export interface RegisterMapEntry {
  address: string;
  register: string;
  access: string;
  reset: string;
  description: string;
  slot: string;
}

export default function RegisterMap({ entries }: { entries: RegisterMapEntry[] }) {
  return (
    <section className={styles.registerSection} aria-labelledby="register-map-heading">
      <div className={styles.sectionIndex}><span>03</span><span>Register map</span></div>
      <div className={styles.registerBody}>
        <div className={styles.registerHeading}>
          <h2 id="register-map-heading">Three slots. Seventeen visible registers.</h2>
          <p>Absolute byte addresses are shown. RW, RO, and W1C describe the access semantics documented by the RTL.</p>
        </div>
        <div className={styles.registerTableScroll} tabIndex={0} aria-label="Scrollable AXI4-Lite register map">
          <table className={styles.registerTable}>
            <caption>AXI4-Lite memory-mapped register addresses</caption>
            <thead><tr><th scope="col">Address</th><th scope="col">Register</th><th scope="col">Access</th><th scope="col">Reset</th><th scope="col">Description</th></tr></thead>
            <tbody>
              {entries.map((entry, index) => {
                const startsSlot = index === 0 || entries[index - 1].slot !== entry.slot;
                return (
                  <FragmentRow key={entry.address} entry={entry} startsSlot={startsSlot} />
                );
              })}
            </tbody>
          </table>
        </div>
        <p className={styles.registerFootnote}>Each slot reserves a 256-byte address window. Register offsets not listed in the RTL return SLVERR; addresses outside mapped slots return DECERR.</p>
      </div>
    </section>
  );
}

function FragmentRow({ entry, startsSlot }: { entry: RegisterMapEntry; startsSlot: boolean }) {
  return (
    <>
      {startsSlot && <tr className={styles.slotRow}><th colSpan={5} scope="colgroup">{entry.slot}</th></tr>}
      <tr>
        <td className={styles.addressCell}>{entry.address}</td>
        <th scope="row">{entry.register}</th>
        <td><span className={styles.accessType}>{entry.access}</span></td>
        <td className={styles.addressCell}>{entry.reset}</td>
        <td>{entry.description}</td>
      </tr>
    </>
  );
}
