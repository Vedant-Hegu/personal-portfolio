import type { CaseStudyContent } from "./case-study-content";

const registerRows = [
  ...Array.from({ length: 8 }, (_, index) => ({
    address: `0x${(index * 4).toString(16).padStart(2, "0").toUpperCase()}`,
    register: `RB${index}`,
    access: "RW",
    reset: "0x0000_0000",
    description: "General-purpose 32-bit register; supports byte-lane WSTRB writes.",
    slot: "SLOT 0 · reg_bank",
  })),
  {
    address: "0x0000_0100", register: "CTRL", access: "RW", reset: "0x0000_0000",
    description: "[0] ENABLE · [1] AUTO_RELOAD · [2] IRQ_EN · [3] SOFT_RST (pulse; reads 0).", slot: "SLOT 1 · ctrl_status_regs",
  },
  {
    address: "0x0000_0104", register: "STATUS", access: "RO / W1C", reset: "0x0000_0000",
    description: "[0] RUNNING · [1] OVF_STICKY (W1C) · [2] IRQ_PENDING · [15:8] saturating MATCH_COUNT.", slot: "SLOT 1 · ctrl_status_regs",
  },
  {
    address: "0x0000_0108", register: "THRESHOLD", access: "RW", reset: "0x0000_000F",
    description: "32-bit counter match threshold.", slot: "SLOT 1 · ctrl_status_regs",
  },
  {
    address: "0x0000_010C", register: "COUNT", access: "RO", reset: "0x0000_0000",
    description: "Live 32-bit hardware up-counter; writes return SLVERR.", slot: "SLOT 1 · ctrl_status_regs",
  },
  {
    address: "0x0000_0110", register: "PERIPH_ID", access: "RO", reset: "0xA410_0100",
    description: "Constant peripheral identification value; writes return SLVERR.", slot: "SLOT 1 · ctrl_status_regs",
  },
  {
    address: "0x0000_0200", register: "GPIO_OUT", access: "RW", reset: "0x0000_0000",
    description: "32-bit external GPIO output register.", slot: "SLOT 2 · gpio_periph",
  },
  {
    address: "0x0000_0204", register: "GPIO_OE", access: "RW", reset: "0x0000_0000",
    description: "Per-pin output enable; 1 selects output and 0 selects input.", slot: "SLOT 2 · gpio_periph",
  },
  {
    address: "0x0000_0208", register: "GPIO_IN", access: "RO", reset: "0x0000_0000",
    description: "Input sample after the two-stage GPIO synchronizer; writes return SLVERR.", slot: "SLOT 2 · gpio_periph",
  },
  {
    address: "0x0000_020C", register: "SCRATCH", access: "RW", reset: "0x0000_0000",
    description: "General-purpose 32-bit scratchpad register.", slot: "SLOT 2 · gpio_periph",
  },
];

export const axi4LiteCaseStudy: CaseStudyContent = {
  title: "AXI4-Lite SoC Explorer",
  category: "RTL design · Memory-mapped subsystem",
  projectNumber: "02",
  discipline: "DIGITAL SYSTEMS",
  summary:
    "A 32-bit AXI4-Lite peripheral subsystem in Verilog, paired with a live simulation explorer. The RTL maps general-purpose registers, a programmable counter and interrupt peripheral, and GPIO into three address slots.",
  tags: ["Verilog HDL", "AXI4-Lite", "RTL Design", "Register Banks", "Digital Verification", "Yosys"],
  repositoryUrl: "https://github.com/Vedant-Hegu/AXI4-Lite_SoC_Subsystem",
  image: "/projects/axi4-soc-explorer.webp",
  imageAlt: "AXI4-Lite SoC Explorer dashboard showing the register and peripheral interface",
  heroCaption: ["LIVE RTL EXPLORER", "AXI4-LITE / VERILOG"],
  technicalSummary: [
    { label: "Interface", value: "5-channel AXI4-Lite" },
    { label: "Address map", value: "3 × 256-byte slots" },
    { label: "Verification", value: "Icarus + Yosys" },
  ],
  overview: {
    title: "A small subsystem with observable hardware behavior.",
    paragraphs: [
      "The project combines an AXI4-Lite slave interface, address decoding, response routing, and three peripherals in a 32-bit Verilog subsystem. The peripheral slots provide a general-purpose register bank, a control/status register block with a hardware counter and interrupt output, and GPIO with synchronized inputs.",
      "The Explorer drives a persistent Icarus simulation rather than a software mock. This makes register reads and writes, byte strobes, channel skew, GPIO changes, timer behavior, and reset observable against the RTL top-level.",
    ],
    facts: [
      { label: "Top module", value: "axi4_lite_soc_top" },
      { label: "Mapped slots", value: "0 · 1 · 2 (256 bytes each)" },
      { label: "Peripheral IRQ", value: "irq_out" },
    ],
  },
  architecture: {
    kind: "axi4-lite",
    title: "Five channels in; decoded peripheral buses out.",
    description: "Independent AXI write and read paths converge on the address decoder and mapped peripherals, then return through the response router.",
  },
  registerMap: registerRows,
  result: {
    label: "LATEST REPOSITORY RTL REGRESSION",
    value: "10 / 10",
    caption: "All 10 Verilog testbenches passed, including tb_reg_bank (9 tests). The Yosys synthesis check reported 0 problems and 0 inferred latches.",
    note: "These are simulation and generic synthesis checks. They do not establish formal correctness, exhaustive AXI compliance, timing closure, or FPGA hardware validation.",
  },
  technologies: ["Verilog HDL", "Icarus Verilog", "GTKWave", "Yosys", "Cocotb", "Python", "FastAPI", "React", "TypeScript", "PySide6"],
  technologyNote: "Icarus Verilog runs the RTL simulation; GTKWave is listed for waveform inspection. Yosys is used for generic synthesis and structural checks. The interactive explorer also includes Cocotb, FastAPI, React + TypeScript, and a PySide6 desktop client.",
  previousProject: { title: "Bipedal Walker RL", href: "/projects/bipedal-walker-rl" },
  sections: [
    {
      id: "transactions",
      index: "04",
      eyebrow: "AXI4-Lite transactions",
      title: "Independent channels, explicit handshakes.",
      paragraphs: [
        "On writes, the AW address and W data/strobes are captured independently. Either may handshake first; the internal write request begins only after both have arrived. The B response is registered and held stable until BREADY accepts it.",
        "On reads, AR is captured before the internal read request. The RDATA and RRESP response is registered and remains stable while RVALID is stalled by RREADY. Separate read and write state machines allow one read and one write to be in flight concurrently; each path supports one outstanding transaction at a time.",
      ],
    },
    {
      id: "implementation",
      index: "05",
      eyebrow: "RTL organization",
      title: "A protocol boundary around the peripheral bus.",
      paragraphs: [
        "axi4_lite_soc_top wires axi4_lite_slave_if, addr_decoder, resp_router, and the three peripherals together. axi4_lite_slave_if translates the five AXI channels into separate internal read and write buses; the decoder independently selects read and write slots, and the response router returns each peripheral’s ready, response, and read data.",
        "Within reg_bank, eight parameterized 32-bit registers use byte write enables from WSTRB. Writes occur on aclock edges; the combinational read mux selects a register when rd_en is asserted. Unaligned and out-of-range local offsets return SLVERR.",
        "The subsystem maps 256-byte slots at 0x0000_0000, 0x0000_0100, and 0x0000_0200. Unmapped accesses return DECERR with 0xDEAD_BEEF; invalid, unaligned, or read-only writes inside a mapped slot return SLVERR.",
      ],
    },
    {
      id: "control-status",
      index: "06",
      eyebrow: "Counter and interrupt",
      title: "Control, status, and a programmable event source.",
      paragraphs: [
        "ctrl_status_regs exposes CTRL, STATUS, THRESHOLD, COUNT, and PERIPH_ID. CTRL enables the counter, selects auto-reload, masks the interrupt, and provides a self-clearing software reset pulse. The 32-bit counter advances while active and matches the programmed threshold; the match sets sticky overflow status and increments MATCH_COUNT up to its saturation limit.",
        "irq_out is the logical AND of the sticky overflow flag and IRQ_EN. STATUS exposes the running state and pending interrupt as read-only fields, while OVF_STICKY can be cleared with a write-one-to-clear operation. A hardware match takes priority over a same-cycle W1C clear.",
      ],
    },
    {
      id: "reset-verification",
      index: "07",
      eyebrow: "Reset and verification",
      title: "Asynchronous reset, synchronous register writes.",
      paragraphs: [
        "reg_bank uses always @(posedge aclk or negedge aresetn): a falling aresetn clears the register state asynchronously, and normal register writes commit on the rising aclk edge. The asynchronous reset event and synchronous write event are distinct parts of the same sequential block.",
        "tb_reg_bank checks reset values, reads and writes across all eight words, byte and zero WSTRB patterns, write-enable gating, alignment and range errors, simultaneous read/write behavior, and reset recovery. Its same-address case verifies that the read sees the pre-write value on the write edge, with the new value visible afterward.",
      ],
    },
  ],
};
