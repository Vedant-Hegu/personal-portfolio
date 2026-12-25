import styles from "./case-study.module.css";

export default function Axi4LiteArchitecture() {
  return (
    <div className={styles.axiArchitecture}>
      <figure className={styles.axiDiagram} tabIndex={0} aria-label="Scrollable AXI4-Lite subsystem architecture diagram">
        <svg viewBox="0 0 1100 560" role="img" aria-labelledby="axi-arch-title axi-arch-description">
          <title id="axi-arch-title">AXI4-Lite SoC subsystem RTL architecture</title>
          <desc id="axi-arch-description">The five AXI4-Lite channels enter axi4_lite_slave_if. Internal read and write buses go through addr_decoder to the register bank, counter and interrupt peripheral, and GPIO peripheral. Peripheral responses return through resp_router, while irq_out and GPIO pins leave their peripherals.</desc>
          <defs>
            <marker id="axi-arrow-main" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0L9 4.5L0 9Z" /></marker>
            <marker id="axi-arrow-return" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0L9 4.5L0 9Z" /></marker>
          </defs>
          <text x="40" y="39" className={styles.diagramEyebrow}>RTL DATA PATH / TOP-LEVEL SIGNAL GROUPS</text>
          <g className={styles.axiBlocks}>
            <rect x="40" y="78" width="170" height="112" rx="8" />
            <text x="125" y="112" textAnchor="middle" className={styles.diagramTitle}>AXI4-Lite</text>
            <text x="125" y="137" textAnchor="middle" className={styles.diagramSmall}>AW · W · B · AR · R</text>
            <text x="125" y="160" textAnchor="middle" className={styles.diagramTiny}>32-bit slave interface</text>

            <rect x="275" y="78" width="220" height="112" rx="8" />
            <text x="385" y="112" textAnchor="middle" className={styles.diagramTitle}>axi4_lite_slave_if</text>
            <text x="385" y="137" textAnchor="middle" className={styles.diagramSmall}>AW/W capture · AR capture</text>
            <text x="385" y="160" textAnchor="middle" className={styles.diagramTiny}>registered B and R responses</text>

            <rect x="560" y="78" width="190" height="112" rx="8" />
            <text x="655" y="112" textAnchor="middle" className={styles.diagramTitle}>addr_decoder</text>
            <text x="655" y="137" textAnchor="middle" className={styles.diagramSmall}>independent read / write</text>
            <text x="655" y="160" textAnchor="middle" className={styles.diagramTiny}>slot 0 · slot 1 · slot 2</text>

            <rect x="835" y="53" width="225" height="88" rx="8" />
            <text x="947" y="86" textAnchor="middle" className={styles.diagramTitle}>reg_bank</text>
            <text x="947" y="112" textAnchor="middle" className={styles.diagramSmall}>slot 0 · 0x000–0x0FF</text>

            <rect x="835" y="163" width="225" height="88" rx="8" />
            <text x="947" y="196" textAnchor="middle" className={styles.diagramTitle}>ctrl_status_regs</text>
            <text x="947" y="222" textAnchor="middle" className={styles.diagramSmall}>slot 1 · 0x100–0x1FF</text>

            <rect x="835" y="273" width="225" height="88" rx="8" />
            <text x="947" y="306" textAnchor="middle" className={styles.diagramTitle}>gpio_periph</text>
            <text x="947" y="332" textAnchor="middle" className={styles.diagramSmall}>slot 2 · 0x200–0x2FF</text>

            <rect x="560" y="395" width="190" height="86" rx="8" />
            <text x="655" y="430" textAnchor="middle" className={styles.diagramTitle}>resp_router</text>
            <text x="655" y="455" textAnchor="middle" className={styles.diagramSmall}>ready · response · read data</text>

            <rect x="275" y="395" width="220" height="86" rx="8" />
            <text x="385" y="430" textAnchor="middle" className={styles.diagramTitle}>AXI responses</text>
            <text x="385" y="455" textAnchor="middle" className={styles.diagramSmall}>B / BRESP · R / RDATA / RRESP</text>
          </g>

          <path className={styles.axiMainPath} d="M210 134H265M495 134H550" markerEnd="url(#axi-arrow-main)" />
          <text x="237" y="116" textAnchor="middle" className={styles.diagramFlow}>5 channels</text>
          <text x="522" y="116" textAnchor="middle" className={styles.diagramFlow}>wr / rd buses</text>
          <path className={styles.axiMainPath} d="M750 112H790V97H825M750 134H815V207H825M750 156H795V317H825" markerEnd="url(#axi-arrow-main)" />
          <text x="786" y="77" className={styles.diagramFlow}>slot select</text>

          <path className={styles.axiReturnPath} d="M835 126H790V438H760M835 207H805V438H760M835 317H790V438H760" markerEnd="url(#axi-arrow-return)" />
          <path className={styles.axiReturnPath} d="M560 438H505" markerEnd="url(#axi-arrow-return)" />
          <path className={styles.axiReturnPath} d="M385 395V225H385V200" markerEnd="url(#axi-arrow-return)" />
          <text x="682" y="420" textAnchor="middle" className={styles.diagramFlow}>peripheral responses</text>

          <path className={styles.axiPeripheralPath} d="M947 251V263" markerEnd="url(#axi-arrow-main)" />
          <path className={styles.axiPeripheralPath} d="M1060 207H1080V403H1030" markerEnd="url(#axi-arrow-main)" />
          <text x="1043" y="389" textAnchor="end" className={styles.diagramTiny}>irq_out</text>
          <path className={styles.axiPeripheralPath} d="M1060 317H1080V516H1010" markerEnd="url(#axi-arrow-main)" />
          <text x="1002" y="536" textAnchor="end" className={styles.diagramTiny}>gpio_in / out / oe</text>

          <line x1="40" y1="510" x2="750" y2="510" className={styles.diagramDivider} />
          <text x="40" y="535" className={styles.diagramSmall}>Address slots are 256 bytes; the peripherals return local access status to the response router.</text>
        </svg>
        <figcaption>Write and read requests share the decoder and peripheral map. Response routing returns per-slot status and data to the AXI interface.</figcaption>
      </figure>

      <div className={styles.transactionLanes} aria-label="AXI4-Lite transaction sequences">
        <div className={styles.transactionLane}>
          <p><span>WRITE</span><strong>AW + W → B</strong></p>
          <ol>
            <li><b>01</b> AWVALID / AWREADY captures address</li>
            <li><b>02</b> WVALID / WREADY captures data + WSTRB</li>
            <li><b>03</b> Both captured → internal write bus</li>
            <li><b>04</b> BVALID / BRESP held until BREADY</li>
          </ol>
        </div>
        <div className={styles.transactionLane}>
          <p><span>READ</span><strong>AR → R</strong></p>
          <ol>
            <li><b>01</b> ARVALID / ARREADY captures address</li>
            <li><b>02</b> Internal read bus selects the slot</li>
            <li><b>03</b> Data + response return from peripheral</li>
            <li><b>04</b> RVALID / RDATA / RRESP held until RREADY</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
