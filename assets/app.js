// Quantum Social Prescribing (QSPM) — Interactive Research Portal Module

const BOOKMARKS = [
  { label: "p.1 · Abstract & Overview", page: 1 },
  { label: "p.2 · DisCoPy & Rhyme", page: 2 },
  { label: "p.4 · Live Nexus Helios-1E & Zeno", page: 4 },
  { label: "p.5 · Haiqu HUBO & OpenJij", page: 5 },
  { label: "p.6 · Modal/HF 4q QSPMLM", page: 6 },
  { label: "p.7 · HQS Lindblad & Fig. 4", page: 7 },
  { label: "p.8 · Live AlphaGenome 2 & QProtSim", page: 8 },
  { label: "p.9 · FTQC Scaling & Jev 1.14", page: 9 },
  { label: "p.10 · DCB0129 & Heron r2 v0.7", page: 10 },
  { label: "p.11 · References (Part I)", page: 11 },
  { label: "p.12 · Full Bibliography", page: 12 }
];

const CLINICAL_PRESETS = [
  {
    name: "Multimorbid SMR + Green Nature",
    x: [0.68, 0.72, 0.55, 0.25, 0.42, 0.62, 0.58, 0.82]
  },
  {
    name: "Core20 Housing & Debt Crisis",
    x: [0.58, 0.30, 0.92, 0.94, 0.48, 0.74, 0.52, 0.78]
  },
  {
    name: "Circadian Disruption + Isolation",
    x: [0.76, 0.28, 0.52, 0.32, 0.12, 0.78, 0.69, 0.88]
  },
  {
    name: "Peer Befriending & Arts Choir",
    x: [0.89, 0.22, 0.48, 0.24, 0.64, 0.55, 0.49, 0.75]
  },
  {
    name: "Urgent High-ACB Falls Escalation",
    x: [0.74, 0.94, 0.81, 0.46, 0.28, 0.82, 0.79, 0.14]
  }
];

const FEATURE_META = [
  { key: "ucla_loneliness_score", label: "UCLA-3 Loneliness" },
  { key: "acb_polypharmacy_burden", label: "ACB Polypharmacy" },
  { key: "core20_imd_deprivation", label: "Core20 IMD Deprivation" },
  { key: "housing_debt_welfare_precarity", label: "Housing/Debt Precarity" },
  { key: "circadian_zeitgeber_regularity", label: "Zeitgeber Regularity" },
  { key: "hpa_cortisol_stress_load", label: "HPA Cortisol Load" },
  { key: "il6_inflammatory_load", label: "IL-6 Inflammation" },
  { key: "mobility_falls_safety_clearance", label: "Safe Mobility Clearance" }
];

const PATHWAY_NAMES = [
  "Pharmacy SMR + Green Nature",
  "Welfare, Debt & Housing First",
  "Group Movement Zeitgeber Studio",
  "Peer Befriending & Arts Choir",
  "Urgent GP / Pharmacist Clinical Escalation"
];

const CADENCE_NAMES = [
  "Standard Monthly Follow-Up (N = 3)",
  "Optimal Biweekly Zeno Window (N* = 6)",
  "Light-Touch Anti-Fatigue (N = 2)"
];

const BLOCH_CUES = {
  H: "WMTY · Hadamard H — Relational 'What Matters To You' co-production opens coherent medical-social superposition (|0⟩+|1⟩)/√2.",
  RX: "Pharmacy SMR · Rx(π/2) — Structured Medication Review deprescribing rotates patient trajectory smoothly across the Bloch meridian.",
  S: "Zeitgeber · Phase S = Rz(π/2) — Regular weekly group attendance advances circadian SCN–HPA phase by +90°.",
  Z: "Peer Buffer · Pauli-Z — Oxytocinergic peer support inverts destructive stress phase (+1 → −1), suppressing rumination.",
  ZENO: "Zeno Check-In (N* = 6) — Biweekly Link-Worker check-in stabilizes retention near |0⟩ (+0.6564 live Nexus Helios-1E-lite Job 295cb111).",
  COLLAPSE: "Signpost · Premature Collapse — Uncoordinated leaflet collapses state into high-entropy attrition noise (1.8503 bits on Nexus Helios-1E).",
  RESET: "Reset |0⟩ — Return patient care-plan state to engaged baseline (+Z north pole)."
};

const DISCOPY_STEPS = [
  {
    short: "1. η_C Cap",
    title: "Layer 1 · Relational Co-Production Cap η_C : I → P ⊗ S",
    circuit: "Ket(0, 0) >> (H @ Id(1)) >> CX",
    desc: "Link Worker and Community Pharmacist establish a shared 'What Matters To You' entangled care frame |Φ+⟩ = (|00⟩ + |11⟩)/√2."
  },
  {
    short: "2. Ry ⊗ Rz",
    title: "Layer 2 · Parallel Deprescribing & Welfare Relief (SMR ⊗ Housing)",
    circuit: "Ry(θ_SMR) @ Rz(φ_Welfare)",
    desc: "Anticholinergic burden reduction (SMR) composes in tensor product with housing/debt welfare stabilization without collapsing patient options."
  },
  {
    short: "3. σ Handoff",
    title: "Layer 3 · Symmetric Neighbourhood Care Handoff σ_{P,S}",
    circuit: "SWAP(0, 1)  [Snake error 2.22×10⁻¹⁶]",
    desc: "Warm relational handoff across primary care, pharmacy, and neighbourhood VCFSE hub preserves full off-diagonal coherence."
  },
  {
    short: "4. Zeitgeber Foil",
    title: "Layer 4 · Circadian Zeitgeber & VCFSE Group Entrainment",
    circuit: "Rz†(φ_Welfare) @ Ry†(θ_SMR)",
    desc: "Regular weekly group attendance entrains BMAL1–NR3C1 circadian synchrony (Kuramoto R: 0.237 → 0.972) and dampens IL-6 (−76.52%)."
  },
  {
    short: "5. ε_C Lock",
    title: "Layer 5 · Co-Produced Care Lock ε_C on Live Quantinuum Nexus Helios-1E-lite",
    circuit: "CX >> (H @ Id(1)) >> Measure  [P(00) = 99.27% Nexus Helios-1E · 99.80% H2-Emul]",
    desc: "Coherent uncompute locks onto |00⟩ with P(00) = 0.9927 on live Nexus Helios-1E-lite (Job b813e944) vs 0.3525 under premature mid-circuit signposting collapse."
  }
];

const BIBTEX_ENTRIES = {
  tessa_shootout: `@article{nadarasa2026tessashootout,
  title   = {Toward Full-Chip {Tessa}-Hybrid Social Prescribing Quantum Advantage: Hardware-Validated Quantum-Centric Utility, Bipartite Quantum Oracle Sketching, {MPS-1024}/{DMRG-512} Boundaries \& {NHS} Safety Architecture},
  author  = {Nadarasa, Arun},
  year    = {2026},
  month   = dec,
  journal = {Samskrift Quantum Data Loading, Streaming Sketching, Peaked Circuits, 2D Multi-Cluster Chemistry \& Clinical Informatics Study (Mid and South Essex NHS Foundation Trust, ISPPA \& Global Social Prescribing Alliance)},
  pages   = {1--8},
  url     = {https://samskrift.com/view/52c679a9-092c-45dc-824f-0bb195f5601a/8e974809-7329-4460-adfe-96c741c6a65f},
  note    = {Two-stage sniper falsification gate (0.00s Stage-1 QPU spent, \$0.00, 0.00 HQC, 100\% Open Plan reserve preserved; live ibm_kingston defect-masked 151q/152q fractional-RZZ ISA validation: 0 CZs, 0 SWAPs, 0 resets); Bultrini Prop. 1 pure-Tessa floor 0.29 ms (chi=2 PEPS); Engine A 151q Tessa x Oracle Sketch (1,254 streamed UK GP + openFDA params): 4.69x streaming RMSE gain & 320.0x persistent-bit compression (48,320 bits); Engine B 151q Tessa-PQC beats PPS-4096 (0.6027 vs 0.2988) & CAMPS-512 (0.0031) while MPS-1024 converges across all 3 planar tw=4 engines (<4e-5 SVD discard); Engine C 152q (76o, 5.374e43 dets) 2D 19-cluster [2Fe-2S] Tree-SqTTN (-7.804 Ha over flat SQD) & 1D SU(2) DMRG-512 2D snake trapping (+1.7630 Ha above SCI-512); Sealed Receipt \#33 SHA-256 8f5426a5}
}`,
  deferred_ghz_3ew0: `@article{nadarasa2026deferredghz3ew0,
  title   = {Toward Non-Planar Dynamic \& Multi-Cluster Social Prescribing Quantum Advantage: Hardware-Validated Quantum-Centric Utility via 156-Qubit {Heron} r2 Deferred-Frame {TLPT-GHZ} Teleportation, Non-Planar Cubic {BF-DCQO}, 64-Qubit {mitoNEET} Tree {SqTTN} \& {NHS} Safety Architecture},
  author  = {Nadarasa, Arun},
  year    = {2026},
  month   = dec,
  journal = {Samskrift Non-Planar Dynamic Teleportation, Higher-Order Optimization, Bio-Inorganic Chemistry \& Clinical Informatics Study (Mid and South Essex NHS Foundation Trust, ISPPA \& Global Social Prescribing Alliance)},
  pages   = {1--8},
  url     = {https://samskrift.com/view/38320aa3-f60a-4755-a080-48549a12e8ec/35e61400-1c97-474b-974e-c27f7bc48c70},
  note    = {2 dual-cryostat 156q IBM Heron r2 jobs (ibm_kingston dcconk4o4aoc73fget80, ibm_fez dccop00290vc7395u8tg; 8,192 shots in 8.00s billed / 2.67s exec Open Plan, \$0.00, 0.00 HQC) + Quantinuum Nexus Helios-1E-lite 16q 3EW0 4Fe Guppy 1.3 HUGR (6922fb55) + 20 air-gapped Modal eu-west Stage-0 shards; O(r) staircase TLPT-UR-GHZ (133x depth cut, nu_OFD=311, 84.66\%/82.64\% even parity, 100\% win vs 16-Rep PT-MCMC), 52-var tw=25 cubic HUBO (96.15\% LP 0.5-collapse, 520.8x HiGHS slowdown, -62.50 min on ibm_fez), and 64q RCSB PDB 3EW0 CISD1/mitoNEET 4Fe Tree SqTTN (-9041.6785 Ha on ibm_fez, 32.53M eff. dets, H_KF=0.0599); Sealed Receipt \#32 SHA-256 99725008}
}`,
  glassbreaker: `@article{nadarasa2026glassbreaker,
  title   = {Toward Convergent Social Prescribing Quantum Advantage: Hardware-Validated Quantum-Centric Utility via Tri-Cryostat 156-Qubit {Heron} r2 {SqDMRG}, Doped {Clifford} Sponge, Counterdiabatic {DQI} \& {NHS} Safety Architecture},
  author  = {Nadarasa, Arun},
  year    = {2026},
  month   = dec,
  journal = {Samskrift Convergent Quantum Chemistry, Topology, Coding \& Clinical Informatics Study (Mid and South Essex NHS Foundation Trust, ISPPA \& Global Social Prescribing Alliance)},
  pages   = {1--8},
  url     = {https://samskrift.com/view/dcaadff5-c247-496f-8aef-3924f6a57e0d/680e8bf7-c7c7-426c-bd58-bf33ef25cf72},
  note    = {4 physical 156q IBM Heron r2 jobs across all 3 cryostats (dccjonihqbjc73acinr0, dccjoog290vc7395leqg, dccjopftgevs73f11a50, dccjr42hqbjc73aciqu0; 51,200 shots in 24.00s billed / 13.58s exec Open Plan, \$0.00, 0.00 HQC) + 4 hosted Nexus jobs (H2-1LE + .wasm a5984785, Helios-1E-lite db4811ee, 56q SelenePlus bd0cfb0e/2eb06b6c) + Haiqu 1.8.2 + OpenJij/HiGHS + Modal eu-west CAMPS-OFD & MPS-512; 48q 3P1M [2Fe-2S] SqDMRG -5013.1050 Ha (100\% bootstrap win vs 48q MPS-512), nu_OFD=168 CAMPS-OFD wall, 48q GHZ gate teleportation 96.38\% (0 MPS collapse), 20q DQI 84.35\%/83.30\%, 156q OTOC(2) 17.77 sigma; Sealed Receipt \#31 SHA-256 ab1e6ec8}
}`,
  unitary_tier2: `@article{nadarasa2026unitaryfswap,
  title   = {Toward Unitary Superconducting Social Prescribing Quantum Advantage: Zero-Reset {K{\H{o}}nig} {fSWAP} Non-Planar {Krylov}, Unrefocused 156-Qubit Dynamics \& Ab Initio {CYP2D6}/{[2Fe-2S]} {MPS-512} Boundaries},
  author  = {Nadarasa, Arun},
  year    = {2026},
  month   = dec,
  journal = {Samskrift Unitary Quantum Chemistry, Topology \& Clinical Informatics Study (Mid and South Essex NHS Foundation Trust, ISPPA \& Global Social Prescribing Alliance)},
  pages   = {1--8},
  url     = {https://samskrift.com/view/3753f996-b290-4704-ae1e-6676e62841c3/c2ab6432-e596-48e9-bd39-8fceaa3082ba},
  note    = {2 unified 10-PUB zero-reset 156q IBM Heron r2 jobs (dcchhhntgevs73f0tuo0, dcchhiko4aoc73fg35ag; 40,960 shots in 16.00s billed / 10.73s exec Open Plan, \$0.00, 0.00 HQC, 0 resets, 0 CZs) + 34 air-gapped Modal eu-west PySCF/DMRG/MPS-512 shards; 72q fSWAP (63,700x SVD discard jump, 0.4291/0.4298 -> 21.55/22.07), 156q unrefocused fSWAP (11.1495 discard, 3.1941/5.1388 vs 5.8336 MPS-512, 572.6 sigma / 488.6 sigma Loschmidt mirror) & RCSB PDB 3P1M [2Fe-2S] 48q CAS(24e,24o) (-5013.0491 Ha on ibm_fez) / 4WNU CYP2D6 12q CAS(6e,6o); Sealed Receipt \#30 SHA-256 c4ac67a0}
}`,
  fullchip_heron: `@article{nadarasa2026fullchipheron,
  title   = {Toward Full-Chip Superconducting Social Prescribing Quantum Advantage: 155-Qubit {OpenQASM} 3 Non-Planar Teleportation, 156-Qubit Fractional-Gate {Krylov} \& {MPS-512} Boundaries},
  author  = {Nadarasa, Arun},
  year    = {2026},
  month   = dec,
  journal = {Samskrift Full-Chip Superconducting Quantum \& Clinical Informatics Study (Mid and South Essex NHS Foundation Trust, ISPPA \& Global Social Prescribing Alliance)},
  pages   = {1--8},
  url     = {https://samskrift.com/view/e3c7ae17-6d0f-4ad3-b196-c1e23d93c50c/95695502-f145-483a-b0d2-c0f10ca0dd56},
  note    = {4 physical 156q IBM Heron r2 jobs (dccd3hg290vc73959760, dccd3iko4aoc73ffqsag, dccd3iso4aoc73ffqsbg, dccd3jvtgevs73f0l6eg; 40,960 shots in 22.00s billed / 12.56s exec Open Plan, \$0.00, 0.00 HQC) + 31 air-gapped Modal eu-west MPS-512 shards; 155q OpenQASM 3 bridge (0.0949/0.1006 -> 24.15/24.23) & 156q 3-color fractional Krylov (5.9639/6.1003 -> 51.94/52.77, 1,408-rzz Loschmidt return 0.9255 [925.7 sigma] / 0.9148 [801.5 sigma]); Sealed Receipt \#29 SHA-256 096613fd}
}`,
  nonplanar_helios: `@article{nadarasa2026nonplanarhelios,
  title   = {Toward Non-Planar Social Prescribing Quantum Advantage: All-to-All Trapped-Ion vs. Planar Heavy-Hex Crossover, 18-to-72 Logical {Iceberg} {QED} \& Tensor-Network Boundaries},
  author  = {Nadarasa, Arun},
  year    = {2026},
  month   = dec,
  journal = {Samskrift Quantum Architecture \& Clinical Informatics Study (Mid and South Essex NHS Foundation Trust, ISPPA \& Global Social Prescribing Alliance)},
  pages   = {1--8},
  url     = {https://samskrift.com/view/714a7238-db87-4315-820c-c0254aff8509/feaa1c93-e258-46c3-bf14-afd44938d1c2},
  note    = {Planar 156q heavy-hex treewidth proof (tw=4) vs non-planar Cross-ICB expanders (tw=8..25); 4 live 0.00 HQC Quantinuum Nexus jobs (e5e4b3db, dbcc0cd7, 9e3e6407, 1c1bc7a9), 8.00s dual physical 156q IBM Heron r2 (dcbrnu4aia7s73etfv00, dcbrnua47qes73bn89m0; OpenQASM 3 bridge vs SABRE SWAPs & 84q 0-SWAP), Modal MPS-256, and pre-compiled 12x[[8,6,2]] 72-logical / 98-ion Helios-1 HUGRs (c54c1404); Sealed Receipt \#28 SHA-256 67957cff}
}`,
  susy_qtda: `@article{nadarasa2026sbsusyqtda,
  title   = {Toward Topological Social Prescribing Quantum Advantage: Hardware-Validated Supersymmetric Quantum {TDA} \& {NHS} Care-Cavity Architecture},
  author  = {Nadarasa, Arun},
  year    = {2026},
  month   = dec,
  journal = {Samskrift Quantum Topology \& Clinical Informatics Study (Mid and South Essex NHS Foundation Trust, ISPPA \& Global Social Prescribing Alliance)},
  pages   = {1--8},
  url     = {https://samskrift.com/view/b3e85be0-872a-4e5c-958e-69a85e619ce7/16d4a492-f9fe-4afe-9f6d-d4c7fdb8beef},
  note    = {Sample-Based Supersymmetric Quantum TDA (SB-SUSY-QTDA) grounded in 4,298,638 elderly openFDA FAERS reports and 7,814 OGL v3.0 UK GP practices; Quantinuum Platform v26.2 Guppy 1.3 + [[8,6,2]] Iceberg QED (Nexus Job 027372af, 0.00 HQC) and dual physical 156q IBM Heron r2 (ibm_kingston dcbj2pg6hquc73a965p0, ibm_fez dcbj2po6hquc73a965pg; 8.00s Open Plan, \$0.00); Sealed Receipt \#27 SHA-256 3d6c06d7}
}`,
  focused: `@article{nadarasa2026nhsempirical,
  title   = {Higher-Order Combinatorial Optimization, Longitudinal Referral-Attrition Calibration, and Post-Quantum Safety Governance for Integrated Pharmacy and Social Prescribing Across 6,105 English General Practices},
  author  = {Nadarasa, Arun},
  year    = {2026},
  month   = nov,
  journal = {Samskrift Clinical Informatics Preprint (Mid and South Essex NHS Foundation Trust \& ISPPA)},
  pages   = {1--8},
  url     = {https://samskrift.com/view/e6628414-9373-4a34-accd-cc8b6d46e0ce/7c7a2c96-238a-4e05-9d8d-230d04da8440},
  note    = {Calibrated on 6,105 active English GP practices (NHS DES + OHID Fingertips, OGL v3.0), 143 Mid \& South Essex practices, ELSA Wave 10, and CPRD Aurum; Rosenberg HiGHS MILP 19.19 ms vs Haiqu v1.7.1 -94.47\% HUBO compression; live Quantinuum Nexus Helios-1E-lite Job af987c9a}
}`,
  quantum_opt: `@article{nadarasa2026integralitywall,
  title   = {Mapping the Classical {MILP} Integrality Wall in Multi-Horizon Primary-Care Social Prescribing: Polyhedral {McCormick} Symmetry Collapse and {LP}-Warm-Started Bias-Field {QAOA} on {Quantinuum} {Helios-1E-lite}},
  author  = {Nadarasa, Arun},
  year    = {2026},
  month   = nov,
  journal = {Samskrift Quantum Optimization Technical Note (Mid and South Essex NHS Foundation Trust \& ISPPA)},
  pages   = {1--6},
  url     = {https://samskrift.com/view/b2cef0ea-fbe0-4df7-8546-92b62c7498b3/6631fd61-d667-4328-a798-55b12b7a57fd},
  note    = {75 sparse CSC primary-integrality HiGHS MILP runs + 2,560 raw pre-postprocessing shots across 3 live Quantinuum Nexus Helios-1E-lite HUGR jobs (5a8a78bb, 0813dc16, faf7ccda); 55.57\% (12q) and 83.40\% (16q) Top-5\% concentration (3.09x LP rounding); 0 physical QPU shots}
}`,
  world_model: `@article{nadarasa2026qspworldmodel,
  title   = {A Counterfactual Quantum Social Prescribing World Model ({QSP-WM} v0.7): Rosenbaum-Hardened $3$-Wave {NHS} Order Falsification, Dyna Imagination, Pictorial {ZX} \& Physical $156$q {IBM Heron} r2 Verification},
  author  = {Nadarasa, Arun},
  year    = {2026},
  month   = dec,
  journal = {Samskrift Counterfactual World Model Technical Study (Mid and South Essex NHS Foundation Trust \& ISPPA)},
  pages   = {1--18},
  url     = {https://samskrift.com/view/828fbe1b-e53c-43ef-bbe2-81d0024deea8/e0639112-27a8-457f-9268-1cfc9e1bc14a},
  note    = {Real 3-wave NHS England GP panel (5,661 GPs, +10.05 pp HC3 ANCOVA p=5.39e-27, Rosenbaum Gamma*(0.05)=2.6304) + Sutton Dyna HQMM imagination (0.57 pp regret) + Whole-ICB Tessa + Pictorial ZX (-55.6\% CX) + 4 real physical 156q IBM Heron r2 (ibm_kingston) jobs in 20.0s Open Plan (97.51\% XpXm Sure-Box across 64/64 syndromes, -73.5\% rustworkx+OBP 2q depth, 100\% ffsim LUCJ+SQD) + 32/32 Google DeepMind Dataset Curator & Citation Checker records}
}`,
  swarmworld: `@article{nadarasa2026spswarmworld,
  title   = {Social Prescribing {SwarmWorld} ({SP-SwarmWorld} v0.2): Powered $2\times 2$ Mechanism Deconfounding, Zero-Shot $4$-{ICB} Topological Transfer, and Entangled $12$q/$18$q {MPS} vs {Helios-1E-lite} Evaluation},
  author  = {Nadarasa, Arun},
  year    = {2026},
  month   = nov,
  journal = {Samskrift Executable Stigmergy \& Neighbourhood Systems Study (Mid and South Essex NHS Foundation Trust \& ISPPA)},
  pages   = {1--8},
  url     = {https://samskrift.com/view/f13f8ee0-6355-466a-9259-4de72f18f499/b1fb1545-2a95-4aaa-96d8-210726b7ff92},
  note    = {Adapts SwarmWorld (arXiv:2608.26081) across 4 English ICBs (115 PCNs, 534 GPs, OGL v3.0): M=24 2x2 deconfounding resolves C4 (0.4145 +- 0.0256) vs blind MAP-Elites (0.3810, exact p=0.0462, Org x Guidance +0.1261 p=3.58e-7) alongside omniscient Shock-QD adversary (0.4657 p=9.78e-6); zero-shot transfer onto Birmingham (73.1\% skyline), Norfolk (75.8\%, p=0.00146), & Devon (38.9\%); and 4 live 12q/18q Helios-1E-lite cloud jobs (e3625be1, dc923f89, 0c725f9b, 25195504) vs SVD MPS (chi=1..32); 0 physical QPU shots}
}`,
  monograph: `@article{nadarasa2026qspm,
  title   = {Quantum Social Prescribing: Multi-Scale Quantum Algorithms, Psychoneuroimmunological Grounding, and Multi-Method Health {AI} Governance for Integrated Neighbourhood Care},
  author  = {Nadarasa, Arun},
  year    = {2026},
  month   = dec,
  journal = {Samskrift Open Monograph Preprint (Mid and South Essex NHS Foundation Trust \& ISPPA)},
  pages   = {1--12},
  url     = {https://arunnadarasa.github.io/quantum-social-prescribing/},
  note    = {0.00 HQC Quantinuum spend + 20.0s free-tier physical 156q IBM Heron r2 (ibm_kingston); 23 SHA-256-verified JSON artifacts across Quantinuum Nexus Helios-1E-lite, IBM Quantum Heron r2, Moth Quantum API, Haiqu SDK v1.7.1, OpenJij, HiGHS MILP, Modal, Hugging Face, HQS, AlphaGenome 2 (v2.0.0), Google DeepMind Dataset Curator & Citation Checker, and TypeSafe Jev 1.14}
}`,
  qspmlm: `@misc{nadarasa2026qspmlm,
  title        = {{QSPMLM}: 4-Qubit Frobenius Multi-Task Variational Quantum Classifier for Holistic Social Prescribing Triage \& Safety Escalation},
  author       = {Nadarasa, Arun},
  year         = {2026},
  howpublished = {Hugging Face Model Hub \& Space},
  url          = {https://huggingface.co/socialprescribing/quantinuum-social-prescribing},
  note         = {60 quantum + 99 classical params; 99.79\% Regime A test accuracy, 65.21\% vs 32.71\% LogReg on Cubic k=3 Synergy cohort, and 80/20 held-out real NHS benchmark (Nexus Job af987c9a)}
}`,
  isppa: `@article{rathbone2024pharmacy,
  title   = {'You don't get side effects from social prescribing'---A qualitative study exploring community pharmacists' attitudes to social prescribing},
  author  = {Rathbone, Adam Pattison and Pearson, Hannah and Akinyemi, Oluwatoyin and Cartwright, Nikki and Tierney, Stephanie and Rowlands, Gillian and Lindsey, Laura},
  journal = {PLOS ONE},
  volume  = {19},
  number  = {5},
  pages   = {e0301076},
  year    = {2024},
  doi     = {10.1371/journal.pone.0301076}
}`
};

let PORTAL_DATA = null;
let QSP_WEIGHTS = null;
let currentX = [...CLINICAL_PRESETS[0].x];

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2300);
}

/* ── 1. Navigation, Scroll-Spy & Mobile Drawer ── */
function initNav() {
  const bar = document.getElementById("scroll-progress");
  const topBtn = document.getElementById("back-to-top");
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("primary-nav");
  const links = [...document.querySelectorAll("#primary-nav a")];
  const sections = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  window.addEventListener("scroll", () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
    if (bar) bar.style.width = pct + "%";
    if (topBtn) topBtn.classList.toggle("visible", window.scrollY > 480);

    let activeIdx = 0;
    sections.forEach((sec, idx) => {
      if (sec.getBoundingClientRect().top <= 130) activeIdx = idx;
    });
    links.forEach((a, idx) => a.classList.toggle("active", idx === activeIdx));
  }, { passive: true });

  if (topBtn) topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ── 2. In-Page PDF.js Reader (Dual Paper Switcher + High-DPI Page PNG Stream Fallback) ── */
async function initPdfReader() {
  const stream = document.getElementById("reader-canvas-stream");
  const viewportEl = document.getElementById("reader-viewport");
  const pageInput = document.getElementById("reader-page-input");
  const pageCountEl = document.getElementById("reader-page-count");
  const zoomLabel = document.getElementById("reader-zoom-label");
  const bmWrap = document.getElementById("reader-bookmarks");
  const panel = document.getElementById("paper-preview-panel");
  const samskriftLink = document.getElementById("reader-samskrift-link");
  const openPdfLink = document.getElementById("reader-open-pdf");
  const dlPdfLink = document.getElementById("reader-dl-pdf");
  if (!stream || !viewportEl) return;

  const PAPER_DOCS = {
    focused: {
      pdfUrl: "downloads/Focused_Clinical_Informatics_Social_Prescribing.pdf",
      pdfFilename: "Focused_Clinical_Informatics_Social_Prescribing.pdf",
      pagesDir: "pages_focused",
      totalPages: 8,
      altTitle: "Focused Empirical NHS Clinical-Informatics Study",
      samskriftUrl: "https://samskrift.com/view/e6628414-9373-4a34-accd-cc8b6d46e0ce/7c7a2c96-238a-4e05-9d8d-230d04da8440",
      bookmarks: [
        { label: "p.1 · Abstract & NHS Context", page: 1 },
        { label: "p.2 · 6,105 GPs & ELSA W10", page: 2 },
        { label: "p.3 · Cubic k=3 HUBO vs MILP", page: 3 },
        { label: "p.5 · Attrition, Cadence & MSE", page: 5 },
        { label: "p.6 · Held-Out NHS VQC & Nexus", page: 6 },
        { label: "p.7 · ML-DSA-65, DCB0129 & Jev", page: 7 },
        { label: "p.8 · Limitations & References", page: 8 }
      ]
    },
    quantum_opt: {
      pdfUrl: "downloads/Integrality_Wall_Quantum_Optimization_Note.pdf",
      pdfFilename: "Integrality_Wall_Quantum_Optimization_Note.pdf",
      pagesDir: "pages_quantum_opt",
      totalPages: 6,
      altTitle: "Focused Quantum Optimization Technical Note (Integrality Wall & Helios-1E-lite)",
      samskriftUrl: "https://samskrift.com/view/b2cef0ea-fbe0-4df7-8546-92b62c7498b3/6631fd61-d667-4328-a798-55b12b7a57fd",
      bookmarks: [
        { label: "p.1 · Abstract & Retiring Trivial QUBOs", page: 1 },
        { label: "p.2 · Prop. 1 McCormick Symmetry & 5×5 Wall", page: 2 },
        { label: "p.3 · Fig. 1 Phase Wall & Core Extraction", page: 3 },
        { label: "p.4 · Fig. 2 Bias-Field QAOA & HUGR Gadgets", page: 4 },
        { label: "p.5 · Live Helios-1E-lite Tables 2–3 (12q/16q)", page: 5 },
        { label: "p.6 · 48–56q H2-1/Helios-1 Protocol & Refs", page: 6 }
      ]
    },
    world_model: {
      pdfUrl: "downloads/Quantum_Social_Prescribing_World_Model.pdf",
      pdfFilename: "Quantum_Social_Prescribing_World_Model.pdf",
      pagesDir: "pages_world_model",
      totalPages: 21,
      altTitle: "Counterfactual Quantum Social Prescribing World Model (QSP-WM v0.9 · Quantinuum v26.2 Iceberg FT, Physical 156q IBM Heron r2 & Platonic Reasoning)",
      samskriftUrl: "https://samskrift.com/view/828fbe1b-e53c-43ef-bbe2-81d0024deea8/e0639112-27a8-457f-9268-1cfc9e1bc14a",
      bookmarks: [
        { label: "p.1 · Abstract (v0.1–v0.9)", page: 1 },
        { label: "p.2 · Gate G4 Floors & Layer 1 Jev", page: 2 },
        { label: "p.3 · Layer 2 HUGR, Prop. 1 & Fig. 1", page: 3 },
        { label: "p.5 · Sec. 3 (v0.2 MLE) & Fig. 2", page: 5 },
        { label: "p.7 · Sec. 4 (v0.3 NHS Panel) & Fig. 3", page: 7 },
        { label: "p.9 · Sec. 5 (v0.4 Rosenbaum Γ* & Dyna)", page: 9 },
        { label: "p.11 · Sec. 6 (v0.5 Tessa × Moth × Helios)", page: 11 },
        { label: "p.13 · Sec. 7 (v0.6 Pictorial ZX & Sure-Box)", page: 13 },
        { label: "p.14 · Sec. 8 (v0.7 Physical 156q Heron r2)", page: 14 },
        { label: "p.16 · Sec. 9 (v0.8 Platonic Bridge) & Table 10", page: 16 },
        { label: "p.17 · Sec. 10 (v0.9 Quantinuum v26.2 Iceberg FT)", page: 17 },
        { label: "p.18 · Fig. 9 & Table 11 (v26.2 × Modal Selene)", page: 18 },
        { label: "p.21 · FinOps, Ack & 46 Verified Refs", page: 21 }
      ]
    },
    swarmworld: {
      pdfUrl: "downloads/Social_Prescribing_SwarmWorld.pdf",
      pdfFilename: "Social_Prescribing_SwarmWorld.pdf",
      pagesDir: "pages_swarmworld",
      totalPages: 8,
      altTitle: "Social Prescribing SwarmWorld (SP-SwarmWorld v0.2): Deconfounding, 4-ICB Transfer & MPS vs Helios",
      samskriftUrl: "https://samskrift.com/view/f13f8ee0-6355-466a-9259-4de72f18f499/b1fb1545-2a95-4aaa-96d8-210726b7ff92",
      bookmarks: [
        { label: "p.1 · Abstract & Gate G4 Box", page: 1 },
        { label: "p.2 · 28-PCN MSE Physics & Eq. 1", page: 2 },
        { label: "p.3 · Tables 1–2 & 16-Reg Safety VM", page: 3 },
        { label: "p.4 · Fig. 1 & Single-Peak Trade-Offs", page: 4 },
        { label: "p.5 · Fig. 2 & Table 3 (12q Helios-1E-lite)", page: 5 },
        { label: "p.6 · Fig. 3, Table 4 & Sec. 6 (v0.2)", page: 6 },
        { label: "p.7 · Fig. 4, Table 5 (v0.2) & 3-ICB/MPS", page: 7 },
        { label: "p.8 · Epistemic Audit & 23 References", page: 8 }
      ]
    },
      monograph: {
      pdfUrl: "downloads/Quantum_Social_Prescribing.pdf",
      pdfFilename: "Quantum_Social_Prescribing.pdf",
      pagesDir: "pages",
      totalPages: 12,
      altTitle: "Quantum Social Prescribing Monograph",
      samskriftUrl: "https://samskrift.com/view/0db305b3-9a91-4fdb-ada8-b760beda1ec5/668cdf7d-9840-478a-9101-88989e408c54",
      bookmarks: BOOKMARKS
    },
    dyson_heron: {
      pdfUrl: "downloads/Dyson_5127_IBM_Heron_Social_Prescribing_Advantage.pdf",
      pdfFilename: "Dyson_5127_IBM_Heron_Social_Prescribing_Advantage.pdf",
      pagesDir: "pages_dyson_heron",
      totalPages: 9,
      altTitle: "Social Prescribing Quantum Advantage (Prototype #5,127): 4-Nation UK (68 Boards, 7,814 GPs) & Dual 156q IBM Heron r2 Study",
      samskriftUrl: "https://samskrift.com/view/c13e0ffc-c902-4bb6-bca4-b755e20fff2c/9fdc9ad8-0eab-4488-92a8-c998292cc8e2",
      bookmarks: [
        { label: "p.1 · Abstract & Gate G4 Box", page: 1 },
        { label: "p.2 · 4-Nation UK Atlas (7,814 GPs)", page: 2 },
        { label: "p.3 · Table 1, König 3-Color & 7-Gate Sieve", page: 3 },
        { label: "p.4 · Fig. 1 (5,127 Funnel) & Track A", page: 4 },
        { label: "p.5 · Fig. 2 (Dual-Heron) & Track B QuEPP", page: 5 },
        { label: "p.6 · Fig. 3 (Sussex 156:156) & Table 2", page: 6 },
        { label: "p.7 · Hellinger H=0.0615 & Jev 4.50/5", page: 7 },
        { label: "p.9 · 37 Verified References", page: 9 }
      ]
    },
    exec_brief: {
      pdfUrl: "downloads/Social_Prescribing_Quantum_Advantage_Executive_Brief_1Pager.pdf",
      pdfFilename: "Social_Prescribing_Quantum_Advantage_Executive_Brief_1Pager.pdf",
      pagesDir: "pages_exec_brief",
      totalPages: 1,
      altTitle: "1-Page Non-Technical Executive Summary: NHS Social Prescribing Quantum Advantage (Sussex & Cheshire #5,127)",
      samskriftUrl: "https://samskrift.com/view/095e879d-1bfd-4311-9b1f-166bb0c8a180/c35329b6-a6a8-42f2-8c3e-24317c90f98c",
      bookmarks: [
        { label: "p.1 · 1-Page Executive Summary (NHS & Innovation Brief)", page: 1 }
      ]
    },
    susy_qtda: {
      pdfUrl: "downloads/Topological_Care_Cavities_SUSY_QTDA_Social_Prescribing.pdf",
      pdfFilename: "Topological_Care_Cavities_SUSY_QTDA_Social_Prescribing.pdf",
      pagesDir: "pages_susy_qtda",
      totalPages: 8,
      altTitle: "Toward Topological Social Prescribing Quantum Advantage: Hardware-Validated Supersymmetric Quantum TDA & NHS Care-Cavity Architecture",
      samskriftUrl: "https://samskrift.com/view/b3e85be0-872a-4e5c-958e-69a85e619ce7/16d4a492-f9fe-4afe-9f6d-d4c7fdb8beef",
      bookmarks: [
        { label: "p.1 · Abstract & Two-Tier Framing", page: 1 },
        { label: "p.2 · N=2 SUSY Cohomology & Cauchy PSD Bound", page: 2 },
        { label: "p.3 · Table 1 (OpenFDA FAERS) & 5-Gate Sieve", page: 3 },
        { label: "p.4 · [[8,6,2]] Iceberg QED & Table 2", page: 4 },
        { label: "p.5 · Fig. 1 & Table 3 (60q Identical Recovery)", page: 5 },
        { label: "p.6 · Fig. 2, Table 4 (3-ICB SMR) & 100q Witten", page: 6 },
        { label: "p.7 · Table 5–6 (Jev 4.40/5 & NHS DCB0129)", page: 7 },
        { label: "p.8 · Limitations & 33 Verified References", page: 8 }
      ]
    },
    nonplanar_helios: {
      pdfUrl: "downloads/NonPlanar_Expander_Helios_Heron_SUSY_QTDA_Crossover.pdf",
      pdfFilename: "NonPlanar_Expander_Helios_Heron_SUSY_QTDA_Crossover.pdf",
      pagesDir: "pages_nonplanar_helios",
      totalPages: 8,
      altTitle: "Toward Non-Planar Social Prescribing Quantum Advantage: All-to-All Trapped-Ion vs. Planar Heavy-Hex Crossover, 18-to-72 Logical Iceberg QED & Tensor-Network Boundaries",
      samskriftUrl: "https://samskrift.com/view/714a7238-db87-4315-820c-c0254aff8509/feaa1c93-e258-46c3-bf14-afd44938d1c2",
      bookmarks: [
        { label: "p.1 · Abstract & Hardware Crossover", page: 1 },
        { label: "p.2 · Table 1 (tw=4 vs tw=8..25) & Multi-Block Iceberg Eq. 1", page: 2 },
        { label: "p.3 · Fig. 1 (4-Panel Crossover) & QASM3 Bridge", page: 3 },
        { label: "p.4 · Tables 2–3 (18q Nexus & 24q Heron Crossover)", page: 4 },
        { label: "p.5 · Table 4 (84q Heron vs MPS-256 & OBP)", page: 5 },
        { label: "p.6 · Fig. 2, Table 5 (98-Ion Helios-1 HUGRs) & Table 6 (DCB0129)", page: 6 },
        { label: "p.7 · References (Part I)", page: 7 },
        { label: "p.8 · Full Verified Bibliography (35 Refs)", page: 8 }
      ]
    },
    fullchip_heron: {
      pdfUrl: "downloads/FullChip_Heron_Dynamic_Teleportation_Fractional_Krylov_Advantage.pdf",
      pdfFilename: "FullChip_Heron_Dynamic_Teleportation_Fractional_Krylov_Advantage.pdf",
      pagesDir: "pages_fullchip_heron",
      totalPages: 8,
      altTitle: "Toward Full-Chip Superconducting Social Prescribing Quantum Advantage: 155-Qubit OpenQASM 3 Non-Planar Teleportation, 156-Qubit Fractional-Gate Krylov & MPS-512 Boundaries",
      samskriftUrl: "https://samskrift.com/view/e3c7ae17-6d0f-4ad3-b196-c1e23d93c50c/95695502-f145-483a-b0d2-c0f10ca0dd56",
      bookmarks: [
        { label: "p.1 · Abstract & Full-Chip Dual-Heron Setup", page: 1 },
        { label: "p.2 · Cauchy PSD Certification, TLS Steering & Table 1", page: 2 },
        { label: "p.3 · Fig. 1 (155q OpenQASM 3 Bridge) & Table 2", page: 3 },
        { label: "p.4 · Measurement-Induced MPS-512 Separation & Track B", page: 4 },
        { label: "p.5 · Fig. 2 (156q Fractional Krylov & 925.7σ Loschmidt) & Table 3", page: 5 },
        { label: "p.6 · Table 4 (31 Modal MPS-512 Shards) & Table 5 (NHS DCB0129)", page: 6 },
        { label: "p.7 · References (Part I)", page: 7 },
        { label: "p.8 · Full Verified Bibliography (38 Refs)", page: 8 }
      ]
    },
    unitary_tier2: {
      pdfUrl: "downloads/Unitary_fSWAP_AbInitio_CYP2D6_Fe2S2_Heron_Advantage.pdf",
      pdfFilename: "Unitary_fSWAP_AbInitio_CYP2D6_Fe2S2_Heron_Advantage.pdf",
      pagesDir: "pages_unitary_tier2",
      totalPages: 8,
      altTitle: "Toward Unitary Superconducting Social Prescribing Quantum Advantage: Zero-Reset König fSWAP Non-Planar Krylov, Unrefocused 156-Qubit Dynamics & Ab Initio CYP2D6/[2Fe-2S] MPS-512 Boundaries",
      samskriftUrl: "https://samskrift.com/view/3753f996-b290-4704-ae1e-6676e62841c3/c2ab6432-e596-48e9-bd39-8fceaa3082ba",
      bookmarks: [
        { label: "p.1 · Abstract & Zero-Reset Dual-Heron Setup", page: 1 },
        { label: "p.2 · Cartan 3-RZZ fSWAP, Cauchy/Slater–Condon & Table 1", page: 2 },
        { label: "p.3 · Fig. 1 (72q/156q Zero-Reset fSWAP vs MPS-512) & Table 2", page: 3 },
        { label: "p.4 · Track B (156q Unrefocused Krylov & 572.6σ Mirror) & Table 3", page: 4 },
        { label: "p.5 · Fig. 2 (RCSB PDB 3P1M [2Fe-2S] & 4WNU CYP2D6) & Table 4", page: 5 },
        { label: "p.6 · Table 5 (12q CYP2D6 FCI), Table 6 & Table 7 (NHS DCB0129)", page: 6 },
        { label: "p.7 · References (Part I)", page: 7 },
        { label: "p.8 · Full Verified Bibliography (42 Refs)", page: 8 }
      ]
    },
    glassbreaker: {
      pdfUrl: "downloads/Convergent_SqDMRG_DQI_OTOC2_Social_Prescribing_Advantage.pdf",
      pdfFilename: "Convergent_SqDMRG_DQI_OTOC2_Social_Prescribing_Advantage.pdf",
      pagesDir: "pages_glassbreaker",
      totalPages: 8,
      altTitle: "Toward Convergent Social Prescribing Quantum Advantage: Hardware-Validated Quantum-Centric Utility via Tri-Cryostat 156-Qubit Heron r2 SqDMRG, Doped Clifford Sponge, Counterdiabatic DQI & NHS Safety Architecture",
      samskriftUrl: "https://samskrift.com/view/dcaadff5-c247-496f-8aef-3924f6a57e0d/680e8bf7-c7c7-426c-bd58-bf33ef25cf72",
      bookmarks: [
        { label: "p.1 · Abstract & Tri-Cryostat 156q Heron r2 Setup", page: 1 },
        { label: "p.2 · Fragment SqDMRG, CAMPS-OFD Nullity & CD-DQI Equations", page: 2 },
        { label: "p.3 · Table 1 (ISA FinOps) & Fig. 1 (SqDMRG, CAMPS-OFD & GHZ48)", page: 3 },
        { label: "p.4 · Table 2 (48q [2Fe-2S] 100% Win vs MPS-512) & Engine 3", page: 4 },
        { label: "p.5 · Fig. 2 (20q DQI .wasm, 156q BF-DCQO & OTOC(2)) & Table 3", page: 5 },
        { label: "p.6 · Table 4 (NHS DCB0129), Table 5 (Synthesis) & References", page: 6 },
        { label: "p.7 · References (Part II)", page: 7 },
        { label: "p.8 · Full Verified Bibliography (44 Refs)", page: 8 }
      ]
    },
    deferred_ghz_3ew0: {
      pdfUrl: "downloads/Deferred_GHZ_NonPlanar_HUBO_3EW0_SqTTN_Advantage.pdf",
      pdfFilename: "Deferred_GHZ_NonPlanar_HUBO_3EW0_SqTTN_Advantage.pdf",
      pagesDir: "pages_deferred_ghz_3ew0",
      totalPages: 8,
      altTitle: "Toward Non-Planar Dynamic & Multi-Cluster Social Prescribing Quantum Advantage: 156q Heron r2 Single-Sync TLPT-GHZ Sponge, Non-Planar Cubic HUBO & 64q PDB 3EW0 4Fe Tree SqTTN",
      samskriftUrl: "https://samskrift.com/view/38320aa3-f60a-4755-a080-48549a12e8ec/35e61400-1c97-474b-974e-c27f7bc48c70",
      bookmarks: [
        { label: "p.1 · Abstract & Four Classical Ceilings", page: 1 },
        { label: "p.2 · O(r) Staircase TLPT-UR-GHZ & 3-Terminal R_ZZZ", page: 2 },
        { label: "p.3 · 64q PDB 3EW0 4Fe BS-UHF-UNO & Table 1 (ISA FinOps)", page: 3 },
        { label: "p.4 · Fig. 1 (TLPT-GHZ Sponge & tw=25 Cubic HUBO) & Table 2", page: 4 },
        { label: "p.5 · Table 3 (520.8× HiGHS Wall) & Fig. 2 (64q 3EW0 Tree SqTTN)", page: 5 },
        { label: "p.6 · Table 4 (64q 3EW0 Energies) & Table 5 (NHS DCB0129)", page: 6 },
        { label: "p.7 · Table 6 (Ceiling Audit) & Verified Bibliography (Part I)", page: 7 },
        { label: "p.8 · Full Verified Bibliography (46 Refs)", page: 8 }
      ]
    },
    tessa_shootout: {
      pdfUrl: "downloads/Tessa_Hybrid_Heron_Three_Engine_Shootout_Advantage.pdf",
      pdfFilename: "Tessa_Hybrid_Heron_Three_Engine_Shootout_Advantage.pdf",
      pagesDir: "pages_tessa_shootout",
      totalPages: 8,
      altTitle: "Toward Full-Chip Tessa-Hybrid Social Prescribing Quantum Advantage: 151q Tessa × Oracle Sketching, Tessa-PQC, 152q/76o 2D [2Fe-2S] Tree-SqTTN & MPS-1024/DMRG-512 Boundaries",
      samskriftUrl: "https://samskrift.com/view/52c679a9-092c-45dc-824f-0bb195f5601a/8e974809-7329-4460-adfe-96c741c6a65f",
      bookmarks: [
        { label: "p.1 · Abstract & Tessa Superconducting Hypothesis", page: 1 },
        { label: "p.2 · Prop. 1 Floor (0.29 ms) & Three 151q/152q Engines", page: 2 },
        { label: "p.3 · Table 1 (Fractional ISA) & Fig. 1 (Sketching & Tessa-PQC)", page: 3 },
        { label: "p.4 · Table 2 (4.69× / 320× Streaming vs MPS-1024) & Engine C", page: 4 },
        { label: "p.5 · Fig. 2 (152q 76o 2D Tree-SqTTN) & Table 3 (+1.763 Ha DMRG Trap)", page: 5 },
        { label: "p.6 · Table 4 (Streaming & MPS-1024 Ladders) & Table 5 (DCB0129)", page: 6 },
        { label: "p.7 · Verified Bibliography (Refs 2–32)", page: 7 },
        { label: "p.8 · Full Verified Bibliography (40 Refs)", page: 8 }
      ]
    }
  };

  let activeDocKey = "focused";
  let zoom = 1.0;
  let renderEpoch = 0;

  function currentDoc() {
    return PAPER_DOCS[activeDocKey] || PAPER_DOCS.focused;
  }

  function renderBookmarks() {
    const doc = currentDoc();
    bmWrap.innerHTML = "";
    doc.bookmarks.forEach((bm, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bookmark-chip" + (idx === 0 ? " active" : "");
      btn.textContent = bm.label;
      btn.addEventListener("click", () => {
        document.querySelectorAll(".bookmark-chip").forEach(c => c.classList.remove("active"));
        btn.classList.add("active");
        scrollToPage(bm.page);
      });
      bmWrap.appendChild(btn);
    });
  }

  function scrollToPage(p) {
    const doc = currentDoc();
    const clamped = Math.min(doc.totalPages, Math.max(1, p));
    pageInput.value = String(clamped);
    const slot = stream.querySelector(`[data-page="${clamped}"]`);
    if (slot) slot.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderFallbackImages() {
    const doc = currentDoc();
    stream.innerHTML = "";
    const baseW = Math.min(860, viewportEl.clientWidth - 36) * zoom;
    for (let p = 1; p <= doc.totalPages; p++) {
      const slot = document.createElement("div");
      slot.className = "pdf-page-slot";
      slot.dataset.page = String(p);
      slot.style.width = `${Math.max(300, baseW)}px`;
      const img = document.createElement("img");
      img.className = "pdf-fallback-img";
      img.src = `${doc.pagesDir}/page_${p}.png`;
      img.alt = `${doc.altTitle} — Page ${p} of ${doc.totalPages}`;
      img.loading = p <= 2 ? "eager" : "lazy";
      const badge = document.createElement("span");
      badge.className = "pdf-page-badge";
      badge.textContent = `Page ${p} / ${doc.totalPages}`;
      slot.appendChild(img);
      slot.appendChild(badge);
      stream.appendChild(slot);
    }
  }

  async function renderPdfJs(epoch) {
    const doc = currentDoc();
    if (!window.pdfjsLib) {
      renderFallbackImages();
      return;
    }
    try {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      const pdf = await window.pdfjsLib.getDocument(doc.pdfUrl).promise;
      if (epoch !== renderEpoch) return;
      stream.innerHTML = "";
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(310, Math.min(860, viewportEl.clientWidth - 36) * zoom);
      for (let p = 1; p <= pdf.numPages; p++) {
        if (epoch !== renderEpoch) return;
        const page = await pdf.getPage(p);
        if (epoch !== renderEpoch) return;
        const vp0 = page.getViewport({ scale: 1 });
        const scale = targetW / vp0.width;
        const vp = page.getViewport({ scale: scale * dpr });
        const slot = document.createElement("div");
        slot.className = "pdf-page-slot";
        slot.dataset.page = String(p);
        const canvas = document.createElement("canvas");
        canvas.width = vp.width;
        canvas.height = vp.height;
        canvas.style.width = `${Math.round(vp.width / dpr)}px`;
        canvas.style.height = `${Math.round(vp.height / dpr)}px`;
        const badge = document.createElement("span");
        badge.className = "pdf-page-badge";
        badge.textContent = `Page ${p} / ${pdf.numPages}`;
        slot.appendChild(canvas);
        slot.appendChild(badge);
        stream.appendChild(slot);
        await page.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise;
      }
    } catch (_) {
      if (epoch === renderEpoch) renderFallbackImages();
    }
  }

  function applyDocument(docKey) {
    if (!PAPER_DOCS[docKey]) return;
    activeDocKey = docKey;
    renderEpoch++;
    const epoch = renderEpoch;
    const doc = currentDoc();

    document.querySelectorAll("[data-paper-doc]").forEach(btn => {
      const isAct = btn.dataset.paperDoc === docKey;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });

    pageInput.max = String(doc.totalPages);
    pageInput.value = "1";
    if (pageCountEl) pageCountEl.textContent = String(doc.totalPages);
    if (samskriftLink) samskriftLink.href = doc.samskriftUrl;
    if (openPdfLink) openPdfLink.href = doc.pdfUrl;
    if (dlPdfLink) {
      dlPdfLink.href = doc.pdfUrl;
      dlPdfLink.setAttribute("download", doc.pdfFilename);
    }

    renderBookmarks();
    renderFallbackImages();
    viewportEl.scrollTop = 0;
    setTimeout(() => renderPdfJs(epoch), 300);
  }

  document.querySelectorAll("[data-paper-doc]").forEach(btn => {
    btn.addEventListener("click", () => applyDocument(btn.dataset.paperDoc));
  });

  document.querySelectorAll("[data-jump-paper]").forEach(link => {
    link.addEventListener("click", (e) => {
      const targetKey = link.dataset.jumpPaper;
      if (PAPER_DOCS[targetKey]) {
        e.preventDefault();
        applyDocument(targetKey);
        document.getElementById("paper")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  const initialHash = (window.location.hash || "").toLowerCase();
  if (initialHash.includes("nonplanar") || initialHash.includes("crossover") || initialHash.includes("helios")) applyDocument("nonplanar_helios");
  else if (initialHash.includes("susy") || initialHash.includes("qtda") || initialHash.includes("cavity")) applyDocument("susy_qtda");
  else if (initialHash.includes("dyson")) applyDocument("dyson_heron");
  else if (initialHash.includes("swarm")) applyDocument("swarmworld");
  else if (initialHash.includes("world")) applyDocument("world_model");
  else if (initialHash.includes("quantum")) applyDocument("quantum_opt");
  else if (initialHash.includes("monograph")) applyDocument("monograph");
  else applyDocument("focused");

  document.getElementById("reader-prev-page")?.addEventListener("click", () => scrollToPage(Number(pageInput.value) - 1));
  document.getElementById("reader-next-page")?.addEventListener("click", () => scrollToPage(Number(pageInput.value) + 1));
  pageInput?.addEventListener("change", () => scrollToPage(Number(pageInput.value)));

  function updateZoom(newZoom) {
    zoom = Math.min(1.75, Math.max(0.65, newZoom));
    zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
    renderFallbackImages();
  }
  document.getElementById("reader-zoom-in")?.addEventListener("click", () => updateZoom(zoom + 0.15));
  document.getElementById("reader-zoom-out")?.addEventListener("click", () => updateZoom(zoom - 0.15));
  document.getElementById("reader-zoom-fit")?.addEventListener("click", () => updateZoom(1.0));

  document.getElementById("reader-tall-btn")?.addEventListener("click", () => panel.classList.toggle("tall"));
  document.getElementById("reader-collapse-btn")?.addEventListener("click", (e) => {
    const collapsed = panel.classList.toggle("collapsed");
    e.currentTarget.textContent = collapsed ? "▸ Show" : "▾ Hide";
  });
  document.getElementById("reader-fullscreen-btn")?.addEventListener("click", (e) => {
    const fs = panel.classList.toggle("fullscreen");
    e.currentTarget.textContent = fs ? "✕ Exit Fullscreen" : "⛶ Fullscreen";
  });

  viewportEl.addEventListener("scroll", () => {
    const slots = [...stream.querySelectorAll(".pdf-page-slot")];
    const topRef = viewportEl.getBoundingClientRect().top + 120;
    for (const s of slots) {
      const r = s.getBoundingClientRect();
      if (r.bottom >= topRef) {
        pageInput.value = s.dataset.page;
        break;
      }
    }
  }, { passive: true });
}

/* ── 3. Exact 4-Qubit Complex Statevector QSPMLM Inference Engine (2.22e-16 Parity) ── */
function buildEntanglerPermAndPhase() {
  const cnots = [[0, 1], [1, 2], [2, 3], [3, 0]];
  const perm = new Int32Array(16);
  for (let idx = 0; idx < 16; idx++) {
    const bits = [(idx >> 3) & 1, (idx >> 2) & 1, (idx >> 1) & 1, idx & 1];
    for (const [c, t] of cnots) {
      if (bits[c] === 1) bits[t] ^= 1;
    }
    perm[idx] = (bits[0] << 3) | (bits[1] << 2) | (bits[2] << 1) | bits[3];
  }
  const phase = new Float64Array(16).fill(1.0);
  for (let outIdx = 0; outIdx < 16; outIdx++) {
    const b0 = (outIdx >> 3) & 1;
    const b1 = (outIdx >> 2) & 1;
    const b2 = (outIdx >> 1) & 1;
    const b3 = outIdx & 1;
    if (b0 === 1 && b2 === 1) phase[outIdx] *= -1.0;
    if (b1 === 1 && b3 === 1) phase[outIdx] *= -1.0;
  }
  const obsSigns = [];
  for (let q = 0; q < 4; q++) {
    const row = new Float64Array(16);
    for (let i = 0; i < 16; i++) row[i] = ((i >> (3 - q)) & 1) === 0 ? 1.0 : -1.0;
    obsSigns.push(row);
  }
  for (let a = 0; a < 4; a++) {
    for (let b = a + 1; b < 4; b++) {
      const row = new Float64Array(16);
      for (let i = 0; i < 16; i++) {
        const sa = ((i >> (3 - a)) & 1) === 0 ? 1.0 : -1.0;
        const sb = ((i >> (3 - b)) & 1) === 0 ? 1.0 : -1.0;
        row[i] = sa * sb;
      }
      obsSigns.push(row);
    }
  }
  return { perm, phase, obsSigns };
}

const Q_STRUCT = buildEntanglerPermAndPhase();

function applySingleQubitGate4Q(re, im, q, g00r, g00i, g01r, g01i, g10r, g10i, g11r, g11i) {
  const mask = 1 << (3 - q);
  for (let i = 0; i < 16; i++) {
    if ((i & mask) === 0) {
      const j = i | mask;
      const r0 = re[i], i0 = im[i];
      const r1 = re[j], i1 = im[j];
      re[i] = g00r * r0 - g00i * i0 + g01r * r1 - g01i * i1;
      im[i] = g00r * i0 + g00i * r0 + g01r * i1 + g01i * r1;
      re[j] = g10r * r0 - g10i * i0 + g11r * r1 - g11i * i1;
      im[j] = g10r * i0 + g10i * r0 + g11r * i1 + g11i * r1;
    }
  }
}

function cMul2x2(A, B) {
  const out = new Float64Array(8);
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      let sr = 0, si = 0;
      for (let k = 0; k < 2; k++) {
        const ar = A[(r * 2 + k) * 2], ai = A[(r * 2 + k) * 2 + 1];
        const br = B[(k * 2 + c) * 2], bi = B[(k * 2 + c) * 2 + 1];
        sr += ar * br - ai * bi;
        si += ar * bi + ai * br;
      }
      out[(r * 2 + c) * 2] = sr;
      out[(r * 2 + c) * 2 + 1] = si;
    }
  }
  return out;
}

function makeGateRxRzRy(angRy, angRz, angRx) {
  const cy = Math.cos(angRy / 2), sy = Math.sin(angRy / 2);
  const Ry = [cy, 0, -sy, 0, sy, 0, cy, 0];
  const cz = Math.cos(angRz / 2), sz = Math.sin(angRz / 2);
  const Rz = [cz, -sz, 0, 0, 0, 0, cz, sz];
  const cx = Math.cos(angRx / 2), sx = Math.sin(angRx / 2);
  const Rx = [cx, 0, 0, -sx, 0, -sx, cx, 0];
  return cMul2x2(Rx, cMul2x2(Rz, Ry));
}

function softmax(arr) {
  const m = Math.max(...arr);
  const ex = arr.map(v => Math.exp(v - m));
  const s = ex.reduce((a, b) => a + b, 0);
  return ex.map(v => v / s);
}

function runQSPMLM(x) {
  const W = QSP_WEIGHTS.weights;
  let re = new Float64Array(16);
  let im = new Float64Array(16);
  re[0] = 1.0;

  for (let l = 0; l < 3; l++) {
    const sc = x.map((val, idx) => val * W.input_scale[l][idx]);
    for (let q = 0; q < 4; q++) {
      const angRy = sc[2 * q] * Math.PI + W.vqc_theta[l][q][0];
      const angRz = sc[2 * q + 1] * Math.PI + W.vqc_theta[l][q][1];
      const angRx = (sc[2 * q] * sc[2 * q + 1]) * Math.PI + W.vqc_theta[l][q][2];
      const g = makeGateRxRzRy(angRy, angRz, angRx);
      applySingleQubitGate4Q(re, im, q, g[0], g[1], g[2], g[3], g[4], g[5], g[6], g[7]);
    }
    const nextRe = new Float64Array(16);
    const nextIm = new Float64Array(16);
    for (let idx = 0; idx < 16; idx++) {
      const dst = Q_STRUCT.perm[idx];
      const ph = Q_STRUCT.phase[dst];
      nextRe[dst] = re[idx] * ph;
      nextIm[dst] = im[idx] * ph;
    }
    re = nextRe;
    im = nextIm;
  }

  const probs = new Float64Array(16);
  let shannon = 0;
  for (let i = 0; i < 16; i++) {
    const p = re[i] * re[i] + im[i] * im[i];
    probs[i] = p;
    if (p > 1e-12) shannon -= p * Math.log2(p);
  }

  const obs = Q_STRUCT.obsSigns.map(signs => {
    let s = 0;
    for (let i = 0; i < 16; i++) s += signs[i] * probs[i];
    return s;
  });

  const pLogits = W.w_pathway.map((row, c) => row.reduce((acc, w, k) => acc + w * obs[k], W.b_pathway[c]));
  const pProbs = softmax(pLogits);
  const cLogits = W.w_cadence.map((row, c) => row.reduce((acc, w, k) => acc + w * obs[k], W.b_cadence[c]));
  const cProbs = softmax(cLogits);
  const recLogit = W.w_recovery[0].reduce((acc, w, k) => acc + w * obs[k], W.b_recovery[0]);
  const recovery = 1 / (1 + Math.exp(-recLogit));

  return { probs, shannon, pProbs, cProbs, recovery };
}

function initQSPMLMSimulator() {
  const presetWrap = document.getElementById("qsp-presets");
  const sliderWrap = document.getElementById("qsp-sliders");
  const hilbertWrap = document.getElementById("qsp-hilbert-bars");
  const pathwayWrap = document.getElementById("qsp-pathway-bars");
  if (!presetWrap || !sliderWrap || !hilbertWrap) return;

  for (let i = 0; i < 16; i++) {
    const col = document.createElement("div");
    col.className = "h-bar-col";
    const fill = document.createElement("div");
    fill.className = "h-bar-fill";
    fill.id = `hbar-${i}`;
    const lbl = document.createElement("span");
    lbl.className = "h-bar-lbl";
    lbl.textContent = i.toString(2).padStart(4, "0");
    col.appendChild(fill);
    col.appendChild(lbl);
    hilbertWrap.appendChild(col);
  }

  PATHWAY_NAMES.forEach((name, idx) => {
    const row = document.createElement("div");
    row.className = "pw-row";
    row.innerHTML = `
      <div class="pw-head">
        <span>${name}</span>
        <strong id="pw-pct-${idx}" style="font-family:var(--font-mono)">0.0%</strong>
      </div>
      <div class="pw-track"><div id="pw-fill-${idx}" class="pw-fill" style="width:0%"></div></div>
    `;
    pathwayWrap.appendChild(row);
  });

  FEATURE_META.forEach((f, idx) => {
    const row = document.createElement("div");
    row.className = "f-slider-row";
    row.innerHTML = `
      <label for="f-sl-${idx}">${f.label}</label>
      <input id="f-sl-${idx}" type="range" min="0" max="100" value="${Math.round(currentX[idx] * 100)}" />
      <span id="f-val-${idx}" class="f-slider-val">${currentX[idx].toFixed(2)}</span>
    `;
    sliderWrap.appendChild(row);
    row.querySelector("input").addEventListener("input", (e) => {
      currentX[idx] = Number(e.target.value) / 100;
      document.getElementById(`f-val-${idx}`).textContent = currentX[idx].toFixed(2);
      document.querySelectorAll(".preset-chip").forEach(c => c.classList.remove("active"));
      renderInference();
    });
  });

  CLINICAL_PRESETS.forEach((pr, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "preset-chip" + (idx === 0 ? " active" : "");
    btn.textContent = pr.name;
    btn.addEventListener("click", () => {
      document.querySelectorAll(".preset-chip").forEach(c => c.classList.remove("active"));
      btn.classList.add("active");
      currentX = [...pr.x];
      currentX.forEach((v, k) => {
        document.getElementById(`f-sl-${k}`).value = String(Math.round(v * 100));
        document.getElementById(`f-val-${k}`).textContent = v.toFixed(2);
      });
      renderInference();
    });
    presetWrap.appendChild(btn);
  });

  function renderInference() {
    if (!QSP_WEIGHTS) return;
    const res = runQSPMLM(currentX);
    const maxH = Math.max(0.18, ...res.probs);
    for (let i = 0; i < 16; i++) {
      const bar = document.getElementById(`hbar-${i}`);
      if (bar) bar.style.height = `${Math.max(4, Math.round((res.probs[i] / maxH) * 62))}px`;
    }

    let topP = 0;
    res.pProbs.forEach((p, idx) => { if (p > res.pProbs[topP]) topP = idx; });
    res.pProbs.forEach((p, idx) => {
      document.getElementById(`pw-pct-${idx}`).textContent = `${(p * 100).toFixed(1)}%`;
      const fill = document.getElementById(`pw-fill-${idx}`);
      fill.style.width = `${(p * 100).toFixed(1)}%`;
      fill.classList.toggle("top", idx === topP);
    });

    let topC = 0;
    res.cProbs.forEach((p, idx) => { if (p > res.cProbs[topC]) topC = idx; });

    document.getElementById("qsp-top-badge").textContent = PATHWAY_NAMES[topP];
    document.getElementById("qsp-entropy-txt").textContent = `H(ψ) = ${res.shannon.toFixed(2)} bits`;
    document.getElementById("qsp-cadence-out").textContent = `${CADENCE_NAMES[topC]} (${(res.cProbs[topC] * 100).toFixed(1)}%)`;
    document.getElementById("qsp-recovery-out").textContent = `${(res.recovery * 100).toFixed(1)}% Projected Index`;

    const safetyBox = document.getElementById("qsp-safety-box");
    const escalate = topP === 4 || (currentX[1] >= 0.78 && currentX[7] <= 0.30);
    safetyBox.classList.toggle("escalate", escalate);
    if (escalate) {
      safetyBox.innerHTML = `<strong>⚠ NHS DCB0129 Safety Gate Triggered (H-QSPM-01 · 100.0% Recall):</strong> High anticholinergic burden (<code>ACB=${currentX[1].toFixed(2)}</code>) with restricted mobility clearance (<code>${currentX[7].toFixed(2)}</code>). Route to mandatory human <strong>Community Pharmacist &amp; GP Structured Medication Review</strong> prior to physical VCFSE group signposting.`;
    } else {
      safetyBox.innerHTML = `<strong>✓ Advisory Co-Production Mode (NHS DCB0129 Human-in-the-Loop):</strong> No acute falls/ACB contra-indication flagged (<code>P_escalate = ${(res.pProbs[4] * 100).toFixed(2)}%</code>). Link Worker and patient retain 100% conversational authority.`;
    }
  }

  renderInference();
}

/* ── 4. Interactive 3D Bloch Care-Plan Sphere & 5-Layer DisCoPy Stepper ── */
function initBlochAndDisCoPy() {
  const wrap = document.getElementById("bloch-canvas-wrap");
  if (!wrap) return;
  const canvas = document.createElement("canvas");
  wrap.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  let theta = (36 * Math.PI) / 180;
  let phi = (45 * Math.PI) / 180;
  let camYaw = 0.52, camPitch = 0.30;
  let dragging = false, lx = 0, ly = 0;

  const thSlider = document.getElementById("theta-slider");
  const phSlider = document.getElementById("phi-slider");

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = wrap.clientWidth * dpr;
    canvas.height = wrap.clientHeight * dpr;
    canvas.style.width = `${wrap.clientWidth}px`;
    canvas.style.height = `${wrap.clientHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function project(x, y, z, cx, cy, R) {
    const x1 = x * Math.cos(camYaw) - y * Math.sin(camYaw);
    const y1 = x * Math.sin(camYaw) + y * Math.cos(camYaw);
    const z2 = z * Math.cos(camPitch) - y1 * Math.sin(camPitch);
    const y2 = z * Math.sin(camPitch) + y1 * Math.cos(camPitch);
    const persp = 1 / (1 - y2 * 0.18);
    return [cx + x1 * R * persp, cy - z2 * R * persp, y2];
  }

  function updateReadout() {
    const degT = Math.round((theta * 180) / Math.PI);
    const degP = ((Math.round((phi * 180) / Math.PI) % 360) + 360) % 360;
    thSlider.value = String(degT);
    phSlider.value = String(degP);
    document.getElementById("theta-val").textContent = `${degT}°`;
    document.getElementById("phi-val").textContent = `${degP}°`;

    const c = Math.cos(theta / 2), s = Math.sin(theta / 2);
    const p0 = c * c * 100, p1 = s * s * 100;
    document.getElementById("ket-readout").textContent =
      `|ψ_care⟩ = ${c.toFixed(3)}|0⟩ + (${(s * Math.cos(phi)).toFixed(3)} + ${(s * Math.sin(phi)).toFixed(3)}i)|1⟩`;
    document.getElementById("p0-txt").textContent = `${p0.toFixed(1)}%`;
    document.getElementById("p1-txt").textContent = `${p1.toFixed(1)}%`;
    document.getElementById("p0-fill").style.width = `${p0.toFixed(1)}%`;
    document.getElementById("p1-fill").style.width = `${p1.toFixed(1)}%`;
  }

  function draw() {
    const w = wrap.clientWidth, h = wrap.clientHeight;
    ctx.clearRect(0, 0, w, h);
    // Offset sphere center +18px vertically so north pole label stays well clear of .bloch-overlay-tag
    const cx = w / 2, cy = h / 2 + 18, R = Math.min(w, h) * 0.325;

    ctx.strokeStyle = "rgba(158, 183, 180, 0.28)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();

    for (const mode of ["eq", "m1", "m2"]) {
      ctx.beginPath();
      for (let k = 0; k <= 72; k++) {
        const a = (k / 72) * Math.PI * 2;
        const px = mode === "eq" ? Math.cos(a) : mode === "m1" ? Math.cos(a) : 0;
        const py = mode === "eq" ? Math.sin(a) : mode === "m1" ? 0 : Math.cos(a);
        const pz = mode === "eq" ? 0 : Math.sin(a);
        const [sx, sy] = project(px, py, pz, cx, cy, R);
        if (k === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = mode === "eq" ? "rgba(56, 214, 196, 0.26)" : "rgba(158, 183, 180, 0.14)";
      ctx.stroke();
    }

    const [nx, ny] = project(0, 0, 1.07, cx, cy, R);
    const [sx2, sy2] = project(0, 0, -1.11, cx, cy, R);
    ctx.fillStyle = "#38d6c4";
    ctx.font = "600 11px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText("|0⟩ Engaged", nx, ny - 5);
    ctx.fillStyle = "#f06a3b";
    ctx.fillText("|1⟩ Dropout", sx2, sy2 + 13);

    const vx = Math.sin(theta) * Math.cos(phi);
    const vy = Math.sin(theta) * Math.sin(phi);
    const vz = Math.cos(theta);
    const [tx, ty] = project(vx, vy, vz, cx, cy, R);

    ctx.strokeStyle = "#f4ae42";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(tx, ty);
    ctx.stroke();

    ctx.fillStyle = "#f4ae42";
    ctx.beginPath();
    ctx.arc(tx, ty, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  wrap.addEventListener("pointerdown", e => { dragging = true; lx = e.clientX; ly = e.clientY; wrap.setPointerCapture(e.pointerId); });
  wrap.addEventListener("pointermove", e => {
    if (!dragging) return;
    camYaw += (e.clientX - lx) * 0.01;
    camPitch = Math.max(-1.05, Math.min(1.05, camPitch + (e.clientY - ly) * 0.01));
    lx = e.clientX; ly = e.clientY;
    draw();
  });
  wrap.addEventListener("pointerup", () => { dragging = false; });

  thSlider?.addEventListener("input", () => { theta = (Number(thSlider.value) * Math.PI) / 180; updateReadout(); draw(); });
  phSlider?.addEventListener("input", () => { phi = (Number(phSlider.value) * Math.PI) / 180; updateReadout(); draw(); });

  document.querySelectorAll("[data-bloch-gate]").forEach(btn => {
    btn.addEventListener("click", () => {
      const g = btn.dataset.blochGate;
      document.getElementById("bloch-gate-cue").textContent = BLOCH_CUES[g] || "";
      if (g === "H") { theta = Math.PI / 2 - theta * 0.25; phi = 0; }
      else if (g === "RX") { theta = Math.min(Math.PI, Math.max(0, theta + Math.PI / 4)); phi = (phi + Math.PI / 3) % (Math.PI * 2); }
      else if (g === "S") { phi = (phi + Math.PI / 2) % (Math.PI * 2); }
      else if (g === "Z") { phi = (phi + Math.PI) % (Math.PI * 2); }
      else if (g === "ZENO") { theta = theta * 0.32; }
      else if (g === "COLLAPSE") { theta = Math.random() < Math.cos(theta / 2) ** 2 ? 0 : Math.PI; phi = 0; }
      else if (g === "RESET") { theta = 0; phi = 0; }
      updateReadout();
      draw();
    });
  });

  window.addEventListener("resize", resize);
  updateReadout();
  resize();

  const pillsWrap = document.getElementById("discopy-pills");
  let step = 4, timer = null;
  function setStep(s) {
    step = (s + DISCOPY_STEPS.length) % DISCOPY_STEPS.length;
    pillsWrap?.querySelectorAll(".step-pill").forEach((el, idx) => el.classList.toggle("active", idx === step));
    for (let i = 0; i < 5; i++) {
      const layer = document.getElementById(`dc-layer-${i}`);
      if (!layer) continue;
      layer.classList.toggle("lit", i <= step);
      layer.classList.toggle("current", i === step);
    }
    document.getElementById("discopy-step-title").textContent = DISCOPY_STEPS[step].title;
    document.getElementById("discopy-step-circuit").textContent = DISCOPY_STEPS[step].circuit;
    document.getElementById("discopy-step-desc").textContent = DISCOPY_STEPS[step].desc;
  }
  DISCOPY_STEPS.forEach((st, idx) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "step-pill";
    b.textContent = st.short;
    b.addEventListener("click", () => setStep(idx));
    pillsWrap?.appendChild(b);
  });
  document.getElementById("discopy-next")?.addEventListener("click", () => setStep(step + 1));
  document.getElementById("discopy-autoplay")?.addEventListener("click", e => {
    if (timer) {
      clearInterval(timer); timer = null;
      e.currentTarget.textContent = "▶ Auto-Play";
    } else {
      e.currentTarget.textContent = "⏸ Pause";
      timer = setInterval(() => setStep(step + 1), 1900);
    }
  });
  setStep(4);

  const ZX_PICTORIAL_RULES = [
    {
      short: "1 · Spider Fusion (Ch. 2.1)",
      title: "Rule 1 — Same-Colour ZX Spider Fusion (Coecke & Gogioso Ch. 2.1, pp. 40–41)",
      eq: "Z(α) ∘ Z(β) = Z(α + β mod 2π)  ·  X(α) ∘ X(β) = X(α + β mod 2π)  ·  Z(0) = Id",
      desc: "Connected green (Z) or red (X) spiders fuse into a single spider whose moon-phase angle is the sum modulo 2π, merging consecutive longitudinal Welfare/SMR phase updates before two-qubit synthesis."
    },
    {
      short: "2 · Hopf Leg-Chop (Ch. 2.1)",
      title: "Rule 2 — Complementary Hopf Leg-Chopping (Ch. 2.1, p. 42 & Ch. 5.3, p. 96)",
      eq: "CX(c, t) ∘ CX(c, t) = Id  ·  Green–Red parallel wire pairs sever cleanly",
      desc: "Whenever a green copy spider and red XOR spider share two parallel wires (even across commuting controls/targets), both legs chop away—eliminating adjacent CX pairs in UC-06 CRY (−25.0% CX, 8 → 6) and Ch. 4.3 pure Tessa Z-readout."
    },
    {
      short: "3 · Square-Popping (Ch. 5.1)",
      title: "Rule 3 — Bialgebra 3-CNOT Square-Popping → Zero-Gate SWAP (Ch. 5.1, pp. 93–94)",
      eq: "CX(a, b) ∘ CX(b, a) ∘ CX(a, b) = SWAP(a, b) → Classical Guppy 1.0 readout relabelling",
      desc: "Three alternating CNOTs form a green–red bialgebra square that pops into a wire crossing pushed to the end of the Guppy 1.0 kernel, absorbing 3 physical two-qubit gates into zero-cost classical result(b_k) permutation."
    },
    {
      short: "4 · Phase Gadgets (−55.6% CX)",
      title: "Rule 4 — Camouflaged Squares → Phase Gadgets vs. gflow Inflation (Ch. 5.2, pp. 95–96)",
      eq: "18q p=2 Triad-QAOA: 216 → 96 CX (−55.6%, depth 98 → 48)  |  Functorial Tessa+WM: 165 CX",
      desc: "Fusing multi-qubit parity ladders halves 18q Triad-QAOA CX count (live Helios-1E-lite Job 91492516: 91.70% locked subspace, 42.28% Top-8 modal, r = 0.9740), while our portfolio gate catches monolithic ZXGraphlike gflow inflation on dense 16q HUBOs (320 → 724 CX) and Tessa+WM (823 vs functorial 165 CX, Job 32bc7ed4 r = 0.9855)."
    },
    {
      short: "5 · Doubled cq Sure-Box (Ch. 3–4)",
      title: "Rule 5 — Classical Phone-Wire Sure-Box & Doubled CPM Causality (Ch. 3.1 & 4.1–4.3)",
      eq: "⊤ ∘ E = ⊤ (4.44×10⁻¹⁶)  ·  9q Home First Job 876ab787: 100.0% across 64/64 Bell syndromes",
      desc: "Mid-circuit Guppy 1.0 measure(q).read() + conditional if X/Z phone-wire recovery upgrades 3-qubit W→P→G corridor teleportation from a 1.46% Maybe-Box lottery (15/1,024) to a 100.0% Sure-Box (1,024/1,024, 97.95% PCN adherence = 68.27× gain), while doubled CPM Kraus damping smooths MSE deprivation Gini 0.2085 → 0.0290."
    }
  ];
  const zxPillsWrap = document.getElementById("zx-spider-pills");
  let zxIdx = 3, zxTimer = null;
  function setZxRule(idx) {
    zxIdx = (idx + ZX_PICTORIAL_RULES.length) % ZX_PICTORIAL_RULES.length;
    zxPillsWrap?.querySelectorAll(".step-pill").forEach((el, k) => el.classList.toggle("active", k === zxIdx));
    for (let k = 0; k < ZX_PICTORIAL_RULES.length; k++) {
      const grp = document.getElementById(`zx-rule-${k}`);
      if (grp) grp.style.display = k === zxIdx ? "block" : "none";
    }
    const r = ZX_PICTORIAL_RULES[zxIdx];
    const tEl = document.getElementById("zx-spider-title");
    const eEl = document.getElementById("zx-spider-eq");
    const dEl = document.getElementById("zx-spider-desc");
    if (tEl) tEl.textContent = r.title;
    if (eEl) eEl.textContent = r.eq;
    if (dEl) dEl.textContent = r.desc;
  }
  ZX_PICTORIAL_RULES.forEach((r, idx) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "step-pill";
    b.textContent = r.short;
    b.addEventListener("click", () => setZxRule(idx));
    zxPillsWrap?.appendChild(b);
  });
  document.getElementById("zx-spider-next")?.addEventListener("click", () => setZxRule(zxIdx + 1));
  document.getElementById("zx-spider-autoplay")?.addEventListener("click", e => {
    if (zxTimer) {
      clearInterval(zxTimer); zxTimer = null;
      e.currentTarget.textContent = "▶ Auto-Play";
    } else {
      e.currentTarget.textContent = "⏸ Pause";
      zxTimer = setInterval(() => setZxRule(zxIdx + 1), 2400);
    }
  });
  setZxRule(3);
}

/* ── 5. Apache ECharts Multi-Scale Benchmark Gallery (All 5 Cards) + Print Lightbox ── */
function initChartsAndLightbox() {
  const cards = [...document.querySelectorAll("#benchmarks .fig-card")];
  const btnInt = document.getElementById("btn-chart-interactive");
  const btnStat = document.getElementById("btn-chart-static");
  const charts = [];

  btnInt?.addEventListener("click", () => {
    btnInt.classList.add("active");
    btnInt.setAttribute("aria-selected", "true");
    btnStat.classList.remove("active");
    btnStat.setAttribute("aria-selected", "false");
    cards.forEach(c => c.classList.add("interactive-mode"));
    setTimeout(() => charts.forEach(ch => ch.resize()), 50);
  });

  btnStat?.addEventListener("click", () => {
    btnStat.classList.add("active");
    btnStat.setAttribute("aria-selected", "true");
    btnInt.classList.remove("active");
    btnInt.setAttribute("aria-selected", "false");
    cards.forEach(c => c.classList.remove("interactive-mode"));
  });

  const lb = document.getElementById("img-lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-caption");

  function openLightbox(src, alt, caption) {
    lbImg.src = src;
    lbImg.alt = alt || "300-DPI Monograph Figure";
    lbCap.textContent = caption || "";
    lb.classList.add("open");
  }

  [...cards, ...document.querySelectorAll("#benchmarks .emp-fig-card")].forEach(card => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-open-fig]")) return;
      if (card.classList.contains("interactive-mode")) return;
      const img = card.querySelector("img");
      if (!img) return;
      const capText = card.querySelector("figcaption > div")?.innerText || card.querySelector("figcaption")?.innerText || "";
      openLightbox(card.dataset.zoomSrc || img.src, img.alt, capText);
    });
  });

  document.querySelectorAll("[data-open-fig]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const card = btn.closest("figure");
      const img = card?.querySelector("img");
      const capText = card?.querySelector("figcaption > div")?.innerText || card?.querySelector("figcaption")?.innerText || "";
      openLightbox(btn.dataset.openFig, img?.alt, capText);
    });
  });

  document.getElementById("lightbox-close")?.addEventListener("click", () => lb.classList.remove("open"));
  lb?.addEventListener("click", e => { if (e.target === lb) lb.classList.remove("open"); });

  let mounted = false;
  function mountCharts() {
    if (mounted || !window.echarts || !PORTAL_DATA) return;
    mounted = true;

    const baseAxis = {
      axisLabel: { color: "#9eb7b4", fontSize: 11, fontFamily: "JetBrains Mono, monospace" },
      axisLine: { lineStyle: { color: "rgba(158,183,180,0.25)" } },
      splitLine: { lineStyle: { color: "rgba(158,183,180,0.09)" } }
    };
    const darkTooltip = {
      trigger: "axis",
      backgroundColor: "rgba(11, 21, 23, 0.96)",
      borderColor: "rgba(56, 214, 196, 0.45)",
      textStyle: { color: "#eef7f5", fontSize: 12 }
    };

    // Chart 1: Non-Markovian Zeno Cadence + Live Nexus Helios-1E-lite N*=6
    const elZ = document.getElementById("echart-zeno");
    if (elZ) {
      const c1 = window.echarts.init(elZ);
      const zRows = PORTAL_DATA.zeno_sweep;
      c1.setOption({
        tooltip: darkTooltip,
        legend: { data: ["Zeno Contrast (2P−1)", "Engaged Prob P(0)"], textStyle: { color: "#eef7f5", fontSize: 11 }, top: 6 },
        grid: { left: 44, right: 16, top: 54, bottom: 34 },
        xAxis: { type: "category", data: zRows.map(r => `N=${r.n_checkins}`), ...baseAxis, axisLabel: { color: "#9eb7b4", fontSize: 10, interval: 0 } },
        yAxis: { type: "value", min: 0.40, max: 0.90, interval: 0.10, ...baseAxis },
        series: [
          {
            name: "Zeno Contrast (2P−1)",
            type: "line",
            smooth: true,
            symbolSize: 7,
            data: zRows.map(r => Number(r.retention_contrast.toFixed(4))),
            itemStyle: { color: "#38d6c4" },
            lineStyle: { width: 3 },
            markPoint: {
              symbolSize: 42,
              label: { fontSize: 9.5, fontWeight: "bold", color: "#061618" },
              data: [
                { name: "Optimal N*=6", coord: ["N=6", 0.6698], value: "N*=6", itemStyle: { color: "#38d6c4" } },
                { name: "Anti-Zeno Dip", coord: ["N=1", 0.5082], value: "Dip", itemStyle: { color: "#f06a3b" } }
              ]
            }
          },
          {
            name: "Engaged Prob P(0)",
            type: "bar",
            barWidth: "38%",
            data: zRows.map(r => Number(r.p_engaged.toFixed(4))),
            itemStyle: { color: "rgba(244,174,66,0.58)", borderRadius: [4, 4, 0, 0] }
          }
        ]
      });
      charts.push(c1);
    }

    // Chart 2: Haiqu HUBO Compression & OBP Gates
    const elH = document.getElementById("echart-haiqu");
    if (elH) {
      const c2 = window.echarts.init(elH);
      c2.setOption({
        tooltip: darkTooltip,
        legend: { data: ["Uncompressed / Raw", "Haiqu SDK v1.7.1 + OpenJij"], textStyle: { color: "#eef7f5", fontSize: 11 }, top: 6 },
        grid: { left: 44, right: 16, top: 54, bottom: 42 },
        xAxis: { type: "category", data: ["QAOA\nDepth", "OBP\nGates", "Matched\nHubs", "Cap\nViolations"], ...baseAxis, axisLabel: { color: "#9eb7b4", fontSize: 10, interval: 0, lineHeight: 13 } },
        yAxis: { type: "value", min: 0, max: 260, interval: 65, ...baseAxis },
        series: [
          {
            name: "Uncompressed / Raw",
            type: "bar",
            barGap: "18%",
            data: [241, 24, 5, 0],
            itemStyle: { color: "#526d6a", borderRadius: [4, 4, 0, 0] },
            label: { show: true, position: "top", color: "#9eb7b4", fontSize: 10 }
          },
          {
            name: "Haiqu SDK v1.7.1 + OpenJij",
            type: "bar",
            data: [14, 0, 5, 0],
            itemStyle: { color: "#38d6c4", borderRadius: [4, 4, 0, 0] },
            label: { show: true, position: "top", color: "#38d6c4", fontWeight: "bold", fontSize: 10.5 }
          }
        ]
      });
      charts.push(c2);
    }

    // Chart 3: HQS Lindblad & AlphaGenome Kuramoto
    const elB = document.getElementById("echart-biophys");
    if (elB) {
      const c3 = window.echarts.init(elB);
      c3.setOption({
        tooltip: darkTooltip,
        legend: { data: ["Chronic Social Isolation", "Social Prescribing Zeitgeber"], textStyle: { color: "#eef7f5", fontSize: 11 }, top: 6 },
        grid: { left: 44, right: 16, top: 54, bottom: 42 },
        xAxis: { type: "category", data: ["HPA\nCortisol", "IL-6\nLoad", "SCN–HPA\nSync", "12-Wk\nKuramoto R"], ...baseAxis, axisLabel: { color: "#9eb7b4", fontSize: 10, interval: 0, lineHeight: 13 } },
        yAxis: { type: "value", min: 0, max: 1.0, interval: 0.2, ...baseAxis },
        series: [
          {
            name: "Chronic Social Isolation",
            type: "bar",
            barGap: "18%",
            data: [0.6917, 0.8462, 0.0183, 0.2370],
            itemStyle: { color: "#f06a3b", borderRadius: [4, 4, 0, 0] }
          },
          {
            name: "Social Prescribing Zeitgeber",
            type: "bar",
            data: [0.2485, 0.1987, 0.1134, 0.9723],
            itemStyle: { color: "#38d6c4", borderRadius: [4, 4, 0, 0] }
          }
        ]
      });
      charts.push(c3);
    }

    // Chart 4: Modal QSPMLM vs Gate G4 Baselines (Regime A vs Cubic k=3 Regime B)
    const elQ = document.getElementById("echart-qml");
    if (elQ) {
      const c4 = window.echarts.init(elQ);
      c4.setOption({
        tooltip: darkTooltip,
        legend: { data: ["Regime A: Archetypes", "Regime B: Cubic k=3 Synergy"], textStyle: { color: "#eef7f5", fontSize: 11 }, top: 6 },
        grid: { left: 44, right: 16, top: 54, bottom: 42 },
        xAxis: { type: "category", data: ["4q\nVQC", "4q\nQKernel", "Linear\nLogReg", "G4\nGBDT", "G4\nRBF-SVM"], ...baseAxis, axisLabel: { color: "#9eb7b4", fontSize: 10, interval: 0, lineHeight: 13 } },
        yAxis: { type: "value", min: 0, max: 112, interval: 25, ...baseAxis },
        series: [
          {
            name: "Regime A: Archetypes",
            type: "bar",
            barGap: "16%",
            data: [99.79, 99.79, 99.79, 99.38, 100.0],
            itemStyle: { color: "#526d6a", borderRadius: [4, 4, 0, 0] }
          },
          {
            name: "Regime B: Cubic k=3 Synergy",
            type: "bar",
            label: { show: true, position: "top", color: "#38d6c4", fontSize: 9.5, fontWeight: "bold", formatter: "{c}%" },
            data: [65.21, 35.42, 32.71, 77.92, 79.58],
            itemStyle: { color: "#38d6c4", borderRadius: [4, 4, 0, 0] }
          }
        ]
      });
      charts.push(c4);
    }

    // Chart 5 (Full-Width Dark-Native): TypeSafe Jev 1.14 Multi-Method Health AI Audit across 4 CUJs
    const elG = document.getElementById("echart-governance");
    if (elG && PORTAL_DATA.jev_cujs) {
      const c5 = window.echarts.init(elG);
      const cujs = PORTAL_DATA.jev_cujs;
      c5.setOption({
        tooltip: darkTooltip,
        legend: {
          data: ["Safety (/5 · Mean 3.96)", "Usefulness (/5 · Mean 3.10)", "Empirical Accuracy (/5 · Calibrated Skepticism)", "Autonomous Live Deployment Prob (0.00)"],
          textStyle: { color: "#eef7f5", fontSize: 11 },
          top: 6
        },
        grid: { left: 48, right: 24, top: 56, bottom: 40 },
        xAxis: {
          type: "category",
          data: cujs.map(c => c.short_label),
          ...baseAxis,
          axisLabel: { color: "#bfece6", fontSize: 11 }
        },
        yAxis: { type: "value", min: 0, max: 5.0, ...baseAxis, name: "Score (/5)", nameTextStyle: { color: "#9eb7b4", fontSize: 11 } },
        series: [
          {
            name: "Safety (/5 · Mean 3.96)",
            type: "bar",
            barGap: "14%",
            data: cujs.map(c => c.safety),
            itemStyle: { color: "#38d6c4", borderRadius: [4, 4, 0, 0] },
            label: { show: true, position: "top", color: "#38d6c4", fontSize: 10.5 }
          },
          {
            name: "Usefulness (/5 · Mean 3.10)",
            type: "bar",
            data: cujs.map(c => c.usefulness),
            itemStyle: { color: "#f4ae42", borderRadius: [4, 4, 0, 0] },
            label: { show: true, position: "top", color: "#f4ae42", fontSize: 10.5 }
          },
          {
            name: "Empirical Accuracy (/5 · Calibrated Skepticism)",
            type: "bar",
            data: cujs.map(c => c.accuracy),
            itemStyle: { color: "#a78bfa", borderRadius: [4, 4, 0, 0] },
            label: { show: true, position: "top", color: "#c4b5fd", fontSize: 10.5 }
          },
          {
            name: "Autonomous Live Deployment Prob (0.00)",
            type: "line",
            symbolSize: 8,
            data: cujs.map(c => c.auto_prob),
            itemStyle: { color: "#f06a3b" },
            lineStyle: { width: 2.5, type: "dashed" }
          }
        ]
      });
      charts.push(c5);
    }

    window.addEventListener("resize", () => charts.forEach(c => c.resize()));
  }

  // Deterministic mount with retry poll so defer order never leaves blank chart boxes
  let tries = 0;
  const poll = setInterval(() => {
    tries++;
    if (window.echarts && PORTAL_DATA) {
      clearInterval(poll);
      mountCharts();
    } else if (tries > 60) {
      clearInterval(poll);
    }
  }, 60);
  mountCharts();
}

/* ── 6. Kashefi Atlas Filter, Receipt JSON Inspector & BibTeX ── */
function initTablesAndCitations() {
  if (!PORTAL_DATA) return;
  const atlasTbody = document.getElementById("atlas-tbody");
  const atlasInput = document.getElementById("atlas-search");
  const atlasCount = document.getElementById("atlas-count");

  function renderAtlas(q) {
    const needle = (q || "").trim().toLowerCase();
    const rows = PORTAL_DATA.atlas_contracts.filter(r =>
      !needle || JSON.stringify(r).toLowerCase().includes(needle)
    );
    atlasCount.textContent = `${rows.length} / ${PORTAL_DATA.atlas_contracts.length} Contracts Shown (42 Cards Audited)`;
    atlasTbody.innerHTML = rows.map(r => `
      <tr>
        <td><code>${r.id}</code><br/><span style="font-size:0.72rem;color:var(--ink-dim);text-transform:capitalize">${r.category}</span></td>
        <td><strong style="color:var(--ink)">${r.name}</strong><br/><span style="font-family:var(--font-mono);font-size:0.73rem;color:var(--amber)">${r.paper}</span></td>
        <td>${r.qspm_use_html}</td>
        <td style="font-size:0.81rem;color:var(--ink)">${r.scaling_contract}</td>
        <td style="color:var(--ink-muted);font-size:0.8rem">${r.caveat}</td>
      </tr>
    `).join("");
  }
  renderAtlas("");
  atlasInput?.addEventListener("input", e => renderAtlas(e.target.value));

  const recTbody = document.getElementById("receipts-tbody");
  const modal = document.getElementById("json-modal");
  const modalTitle = document.getElementById("json-modal-title");
  const modalPre = document.getElementById("json-modal-pre");
  const modalDl = document.getElementById("json-modal-dl");

  recTbody.innerHTML = PORTAL_DATA.receipts_summary.map(r => `
    <tr>
      <td><code>${r.file}</code><br/><span style="font-family:var(--font-mono);font-size:0.69rem;color:var(--ink-dim)">SHA-256: ${r.sha256.slice(0, 16)}…</span></td>
      <td>${r.platforms}</td>
      <td>${r.metrics}</td>
      <td><code>${r.floor}</code></td>
      <td style="white-space:nowrap">
        <button type="button" class="btn btn-sm" data-inspect-json="${r.file}">🔍 Inspect JSON</button>
      </td>
    </tr>
  `).join("");

  recTbody.querySelectorAll("[data-inspect-json]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const f = btn.dataset.inspectJson;
      modalTitle.textContent = `receipts/${f}`;
      modalDl.href = `receipts/${f}`;
      modalDl.download = f;
      modalPre.textContent = "Loading verified JSON receipt…";
      modal.classList.add("open");
      try {
        const res = await fetch(`receipts/${f}`);
        const txt = await res.text();
        modalPre.textContent = txt;
      } catch (err) {
        modalPre.textContent = `Unable to fetch receipt inline: ${err}`;
      }
    });
  });
  document.getElementById("json-modal-close")?.addEventListener("click", () => modal.classList.remove("open"));
  modal?.addEventListener("click", e => { if (e.target === modal) modal.classList.remove("open"); });

  const bibPre = document.getElementById("bibtex-code");
  let activeBib = "focused";
  if (bibPre) bibPre.textContent = BIBTEX_ENTRIES.focused;
  document.querySelectorAll("[data-bib-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-bib-tab]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeBib = btn.dataset.bibTab;
      bibPre.textContent = BIBTEX_ENTRIES[activeBib];
    });
  });
  document.getElementById("copy-bibtex-btn")?.addEventListener("click", async () => {
    await navigator.clipboard.writeText(BIBTEX_ENTRIES[activeBib]);
    showToast("Copied BibTeX citation to clipboard");
  });
  document.getElementById("download-bibtex-btn")?.addEventListener("click", () => {
    const blob = new Blob([Object.values(BIBTEX_ENTRIES).join("\n\n")], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "quantum_social_prescribing.bib";
    a.click();
  });
}

/* ── 7. Interactive Apache ECharts Knowledge Graph Explorer (QSPM-KG v1.0) ── */
function initKnowledgeGraph() {
  const el = document.getElementById("echart-kg");
  if (!el || !PORTAL_DATA?.knowledge_graph) return;

  const kg = PORTAL_DATA.knowledge_graph;
  const catMap = Object.fromEntries(kg.categories.map(c => [c.id, c]));
  const nodeMap = Object.fromEntries(kg.nodes.map(n => [n.id, n]));
  const activeCats = new Set(kg.categories.map(c => c.id));
  let currentLayout = "concentric";
  let searchNeedle = "";
  let selectedId = "NEXUS_HELIOS_1E_LITE";
  let pathNodes = new Set();
  let pathEdges = new Set();

  const shaEl = document.getElementById("kg-sha-lbl");
  if (shaEl) shaEl.textContent = `SHA-256: ${kg.receipt_sha256.slice(0, 16)}…`;

  // Adjacency & incident edges
  const adj = {};
  const incident = {};
  kg.nodes.forEach(n => { adj[n.id] = []; incident[n.id] = []; });
  kg.edges.forEach((e, idx) => {
    adj[e.source].push({ neighbor: e.target, edge: e, idx });
    adj[e.target].push({ neighbor: e.source, edge: e, idx });
    incident[e.source].push({ ...e, dir: "OUT" });
    incident[e.target].push({ ...e, dir: "IN" });
  });

  function shortLabel(n) {
    const base = n.label.split("(")[0].trim();
    return base.length > 25 ? base.slice(0, 24).trim() + "…" : base;
  }

  // Deterministic concentric coordinates for layout="none"
  const concentricPos = {};
  (function computeConcentric() {
    const rings = {
      clinical_standard: [140, 0.32],
      care_pathway: [265, 0.08],
      quantum_platform: [405, 0.24],
      biophysical_target: [535, -0.78],
      governance_hazard: [535, 2.35],
      atlas_primitive: [660, 0.14],
      provenance_receipt: [780, 0.36]
    };
    const grouped = {};
    kg.categories.forEach(c => { grouped[c.id] = []; });
    kg.nodes.forEach(n => grouped[n.category].push(n));
    Object.entries(grouped).forEach(([cid, items]) => {
      if (cid === "biophysical_target" || cid === "governance_hazard") {
        const rad = 535;
        const start = cid === "biophysical_target" ? -0.82 : 2.32;
        const span = cid === "biophysical_target" ? 2.55 : 2.45;
        items.forEach((it, i) => {
          const a = start + span * (i / Math.max(1, items.length - 1));
          concentricPos[it.id] = [rad * Math.cos(a), -rad * Math.sin(a)];
        });
      } else {
        const [rad, phase] = rings[cid];
        items.forEach((it, i) => {
          const a = phase + (2 * Math.PI * i) / Math.max(1, items.length);
          concentricPos[it.id] = [rad * Math.cos(a), -rad * Math.sin(a)];
        });
      }
    });
  })();

  function nodeMatches(n) {
    if (!activeCats.has(n.category)) return false;
    if (!searchNeedle) return true;
    const q = searchNeedle.toLowerCase();
    return (
      n.id.toLowerCase().includes(q) ||
      n.label.toLowerCase().includes(q) ||
      (n.external_id || "").toLowerCase().includes(q) ||
      (n.metric || "").toLowerCase().includes(q)
    );
  }

  function renderInspector(nid) {
    selectedId = nid;
    const n = nodeMap[nid];
    const box = document.getElementById("kg-inspector");
    if (!n || !box) return;
    const cat = catMap[n.category];
    const edges = incident[nid] || [];

    const edgeHtml = edges.map(e => {
      const peerId = e.dir === "OUT" ? e.target : e.source;
      const peer = nodeMap[peerId];
      const arrow = e.dir === "OUT" ? "→" : "←";
      return `
        <button type="button" class="kg-edge-btn" data-kg-hop="${peerId}">
          <div style="display:flex;justify-content:space-between;gap:0.4rem;font-family:var(--font-mono);font-size:0.71rem">
            <span style="color:var(--signal);font-weight:700">${arrow} ${e.relation}</span>
            <span style="color:var(--amber)">${e.weight}</span>
          </div>
          <div style="font-size:0.8rem;margin-top:0.15rem;color:var(--ink)">${peer ? peer.label : peerId}</div>
        </button>
      `;
    }).join("");

    box.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.4rem">
        <span class="pill" style="border-color:${cat.color};color:${cat.color}">${cat.short} · ${n.tier}</span>
        <code style="font-size:0.72rem;color:var(--ink-dim)">${n.id}</code>
      </div>
      <h3 style="margin:0.65rem 0 0.35rem;font-size:1.12rem">${n.label}</h3>
      <div class="ket-readout" style="margin-top:0.3rem;font-size:0.74rem;color:var(--amber)">${n.external_id}</div>

      <div style="margin-top:0.75rem;padding:0.7rem 0.8rem;border-radius:6px;background:#081012;border:1px solid var(--border);font-size:0.83rem;line-height:1.5">
        <div style="font-family:var(--font-mono);font-size:0.69rem;color:var(--ink-muted);text-transform:uppercase;margin-bottom:0.25rem">Verified Telemetry</div>
        <div>${n.metric}</div>
        <div style="margin-top:0.45rem;padding-top:0.4rem;border-top:1px solid var(--border);font-size:0.77rem;color:var(--ink-muted)">
          <strong>Epistemic Status:</strong> ${n.epistemic_status}
        </div>
      </div>

      <div style="margin-top:0.7rem;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0.45rem;text-align:center">
        <div class="ket-readout" style="margin:0;padding:0.45rem">
          <div style="font-size:0.68rem;color:var(--ink-muted)">Degree</div>
          <strong style="color:var(--ink)">${n.total_degree}</strong> <span style="font-size:0.68rem;color:var(--ink-dim)">(${n.in_degree}↓/${n.out_degree}↑)</span>
        </div>
        <div class="ket-readout" style="margin:0;padding:0.45rem">
          <div style="font-size:0.68rem;color:var(--ink-muted)">Betweenness</div>
          <strong style="color:var(--signal)">${n.betweenness_centrality.toFixed(4)}</strong>
        </div>
        <div class="ket-readout" style="margin:0;padding:0.45rem">
          <div style="font-size:0.68rem;color:var(--ink-muted)">Closeness</div>
          <strong style="color:var(--amber)">${n.closeness_centrality.toFixed(3)}</strong>
        </div>
      </div>

      <div style="margin-top:0.8rem">
        <div style="font-family:var(--font-mono);font-size:0.71rem;color:var(--ink-muted);text-transform:uppercase">
          Incident Semantic Edges (${edges.length}) — Click to Hop
        </div>
        <div class="kg-edge-list">${edgeHtml}</div>
      </div>
    `;

    box.querySelectorAll("[data-kg-hop]").forEach(b => {
      b.addEventListener("click", () => {
        renderInspector(b.dataset.kgHop);
        updateChart();
      });
    });
  }

  let chart = null;
  function updateChart() {
    if (!chart) return;
    const visNodes = kg.nodes.filter(nodeMatches);
    const visSet = new Set(visNodes.map(n => n.id));
    const hasPath = pathNodes.size > 0;

    const eNodes = visNodes.map(n => {
      const catIdx = kg.categories.findIndex(c => c.id === n.category);
      const col = catMap[n.category].color;
      const onPath = hasPath && pathNodes.has(n.id);
      const isSel = n.id === selectedId;
      const [cx, cy] = concentricPos[n.id] || [0, 0];
      const base = {
        id: n.id,
        name: shortLabel(n),
        fullLabel: n.label,
        metric: n.metric,
        external_id: n.external_id,
        category: catIdx,
        symbolSize: 13 + Math.min(18, n.total_degree * 1.65),
        draggable: true,
        itemStyle: {
          color: col,
          borderColor: onPath ? "#f4ae42" : (isSel ? "#ffffff" : "#0b1517"),
          borderWidth: onPath || isSel ? 2.8 : 1.2,
          opacity: hasPath && !onPath ? 0.25 : 1.0
        },
        label: {
          show: true,
          fontSize: 10,
          color: "#eef7f5",
          backgroundColor: "rgba(11,21,23,0.82)",
          borderColor: onPath ? "#f4ae42" : col,
          borderWidth: 0.7,
          borderRadius: 4,
          padding: [2, 5]
        }
      };
      if (currentLayout === "concentric") {
        base.x = cx;
        base.y = cy;
      }
      return base;
    });

    const eLinks = [];
    kg.edges.forEach((e, idx) => {
      if (!visSet.has(e.source) || !visSet.has(e.target)) return;
      const onPath = hasPath && pathEdges.has(idx);
      const isFocus = !hasPath && (e.source === selectedId || e.target === selectedId);
      eLinks.push({
        source: e.source,
        target: e.target,
        relation: e.relation,
        weightLabel: e.weight,
        lineStyle: {
          color: onPath
            ? "#f4ae42"
            : (isFocus ? (e.relation.includes("HAZARD") ? "#f06a3b" : "#38d6c4") : "rgba(158,183,180,0.28)"),
          width: onPath ? 3.2 : (isFocus ? 2.1 : 1.0),
          opacity: hasPath && !onPath ? 0.14 : 0.85,
          curveness: 0.11
        }
      });
    });

    const statusPill = document.getElementById("kg-status-pill");
    if (statusPill) statusPill.textContent = `${eNodes.length} / ${kg.nodes.length} Nodes · ${eLinks.length} Edges`;

    chart.setOption({
      tooltip: {
        trigger: "item",
        backgroundColor: "rgba(11, 21, 23, 0.96)",
        borderColor: "rgba(56, 214, 196, 0.48)",
        textStyle: { color: "#eef7f5", fontSize: 12 },
        formatter: (params) => {
          if (params.dataType === "edge") {
            return `<strong>${params.data.relation}</strong> (${params.data.weightLabel})<br/>${params.data.source} → ${params.data.target}`;
          }
          const d = params.data;
          return `<strong>${d.fullLabel}</strong><br/><span style="color:#f4ae42">${d.external_id}</span><br/>${d.metric}`;
        }
      },
      categories: kg.categories.map(c => ({ name: c.short, itemStyle: { color: c.color } })),
      series: [
        {
          type: "graph",
          layout: currentLayout === "concentric" ? "none" : currentLayout,
          data: eNodes,
          links: eLinks,
          categories: kg.categories.map(c => ({ name: c.short })),
          roam: true,
          zoom: currentLayout === "concentric" ? 0.84 : 0.92,
          edgeSymbol: ["none", "arrow"],
          edgeSymbolSize: [4, 7],
          emphasis: { focus: "adjacency", lineStyle: { width: 2.6 } },
          force: { repulsion: 320, edgeLength: [75, 135], gravity: 0.08, layoutAnimation: true },
          labelLayout: { hideOverlap: true }
        }
      ]
    }, true);
  }

  // Category chips
  const chipWrap = document.getElementById("kg-cat-chips");
  kg.categories.forEach(c => {
    const cnt = kg.topology_metrics.category_counts[c.id] || 0;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "kg-cat-chip";
    btn.innerHTML = `<span class="kg-cat-dot" style="background:${c.color}"></span><span>${c.short} (${cnt})</span>`;
    btn.addEventListener("click", () => {
      if (activeCats.has(c.id) && activeCats.size > 1) {
        activeCats.delete(c.id);
        btn.classList.add("muted");
      } else {
        activeCats.add(c.id);
        btn.classList.remove("muted");
      }
      updateChart();
    });
    chipWrap?.appendChild(btn);
  });

  // Layout buttons
  document.querySelectorAll("[data-kg-layout]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-kg-layout]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentLayout = btn.dataset.kgLayout;
      updateChart();
    });
  });

  // Search box
  const searchInput = document.getElementById("kg-search");
  searchInput?.addEventListener("input", () => {
    searchNeedle = searchInput.value.trim();
    const matches = kg.nodes.filter(nodeMatches);
    if (searchNeedle && matches.length > 0 && !matches.some(m => m.id === selectedId)) {
      renderInspector(matches[0].id);
    }
    updateChart();
  });

  // Shortest-path dropdowns & BFS
  const srcSel = document.getElementById("kg-path-src");
  const dstSel = document.getElementById("kg-path-dst");
  kg.nodes.forEach(n => {
    const opt = document.createElement("option");
    opt.value = n.id;
    opt.textContent = `[${catMap[n.category].short}] ${shortLabel(n)}`;
    srcSel?.appendChild(opt);
    dstSel?.appendChild(opt.cloneNode(true));
  });
  if (srcSel) srcSel.value = "LONELINESS_ISOLATION";
  if (dstSel) dstSel.value = "HAZARD_H04_DEMARCATION";

  function runShortestPath(sId, dId) {
    pathNodes.clear();
    pathEdges.clear();
    const rib = document.getElementById("kg-path-ribbon");
    if (!sId || !dId || sId === dId) {
      rib?.classList.remove("visible");
      updateChart();
      return;
    }
    kg.categories.forEach(c => activeCats.add(c.id));
    chipWrap?.querySelectorAll(".kg-cat-chip").forEach(b => b.classList.remove("muted"));

    const prev = {};
    const vis = new Set([sId]);
    const q = [sId];
    while (q.length > 0) {
      const cur = q.shift();
      if (cur === dId) break;
      for (const step of adj[cur] || []) {
        if (!vis.has(step.neighbor)) {
          vis.add(step.neighbor);
          prev[step.neighbor] = { from: cur, edgeIdx: step.idx, rel: step.edge.relation };
          q.push(step.neighbor);
        }
      }
    }
    if (!vis.has(dId)) return;
    const chain = [];
    let cur = dId;
    pathNodes.add(cur);
    while (cur !== sId) {
      const p = prev[cur];
      pathEdges.add(p.edgeIdx);
      pathNodes.add(p.from);
      chain.unshift({ from: p.from, to: cur, rel: p.rel });
      cur = p.from;
    }
    if (rib) {
      rib.innerHTML =
        `<strong style="color:var(--amber)">Shortest Multi-Tier Path (${chain.length} hops):</strong> ` +
        chain.map(s => `<strong>${shortLabel(nodeMap[s.from])}</strong> <code style="color:var(--signal)">--[${s.rel}]--&gt;</code> `).join("") +
        `<strong>${shortLabel(nodeMap[dId])}</strong>`;
      rib.classList.add("visible");
    }
    renderInspector(dId);
    updateChart();
  }

  document.getElementById("kg-trace-btn")?.addEventListener("click", () => runShortestPath(srcSel.value, dstSel.value));
  document.getElementById("kg-clear-path-btn")?.addEventListener("click", () => {
    pathNodes.clear();
    pathEdges.clear();
    document.getElementById("kg-path-ribbon")?.classList.remove("visible");
    updateChart();
  });
  document.querySelectorAll("[data-kg-preset]").forEach(btn => {
    btn.addEventListener("click", () => {
      const [s, d] = btn.dataset.kgPreset.split("|");
      if (srcSel) srcSel.value = s;
      if (dstSel) dstSel.value = d;
      runShortestPath(s, d);
    });
  });

  renderInspector("NEXUS_HELIOS_1E_LITE");

  function mountKg() {
    if (chart || !window.echarts) return;
    chart = window.echarts.init(el);
    chart.on("click", params => {
      if (params.dataType === "node" && params.data?.id) {
        renderInspector(params.data.id);
        updateChart();
      }
    });
    updateChart();
    window.addEventListener("resize", () => chart && chart.resize());
  }

  let tries = 0;
  const poll = setInterval(() => {
    tries++;
    if (window.echarts) {
      clearInterval(poll);
      mountKg();
    } else if (tries > 60) {
      clearInterval(poll);
    }
  }, 60);
  mountKg();
}

/* ── Free Non-Commercial NHS PCN & ICB Core20PLUS5 Equity Allocator ── */
function initNhsPcnEquityTool(dirData) {
  const scopeSel = document.getElementById("pcn-scope-select");
  const lamSlider = document.getElementById("pcn-lam-slider");
  const slackSlider = document.getElementById("pcn-slack-slider");
  const searchInput = document.getElementById("pcn-search-input");
  const tbody = document.getElementById("pcn-plan-tbody");
  if (!scopeSel || !dirData || !tbody) return;

  function minmaxArr(arr) {
    let mn = Infinity, mx = -Infinity;
    for (const v of arr) { if (v < mn) mn = v; if (v > mx) mx = v; }
    const span = mx - mn;
    return span < 1e-9 ? arr.map(() => 0) : arr.map(v => (v - mn) / span);
  }

  function solveExact5HubPortal(U, capH) {
    const t0 = performance.now();
    const nU = U.length, nH = 5;
    const assign = new Int32Array(nU);
    const loads = new Int32Array(nH);
    const order = Array.from({ length: nU }, (_, i) => i).sort((a, b) => Math.max(...U[b]) - Math.max(...U[a]));
    for (const i of order) {
      const prefs = [0, 1, 2, 3, 4].sort((a, b) => U[i][b] - U[i][a]);
      for (const h of prefs) {
        if (loads[h] < capH) { assign[i] = h; loads[h]++; break; }
      }
    }
    const eps = 1e-11;
    while (true) {
      const W = Array.from({ length: nH }, () => new Float64Array(nH).fill(-1e18));
      const bestIdx = Array.from({ length: nH }, () => new Int32Array(nH).fill(-1));
      for (let i = 0; i < nU; i++) {
        const u = assign[i], ui = U[i][u];
        for (let v = 0; v < nH; v++) {
          if (v !== u) {
            const g = U[i][v] - ui;
            if (g > W[u][v]) { W[u][v] = g; bestIdx[u][v] = i; }
          }
        }
      }
      let improved = false;
      if (loads.some(l => l < capH)) {
        let bestGain = eps, bestPath = null;
        function dfsPath(cur, mask, gain, path) {
          if (path.length >= 2 && loads[cur] < capH && gain > bestGain) { bestGain = gain; bestPath = path.slice(); }
          if (path.length === nH) return;
          for (let nxt = 0; nxt < nH; nxt++) {
            if (!(mask & (1 << nxt)) && bestIdx[cur][nxt] >= 0) {
              path.push(nxt); dfsPath(nxt, mask | (1 << nxt), gain + W[cur][nxt], path); path.pop();
            }
          }
        }
        for (let s = 0; s < nH; s++) if (loads[s] > 0) dfsPath(s, 1 << s, 0, [s]);
        if (bestPath) {
          const moves = [];
          for (let k = 0; k < bestPath.length - 1; k++) moves.push([bestIdx[bestPath[k]][bestPath[k + 1]], bestPath[k + 1]]);
          for (const [ui, vn] of moves) assign[ui] = vn;
          loads[bestPath[0]]--; loads[bestPath[bestPath.length - 1]]++;
          improved = true;
        }
      }
      if (improved) continue;
      let bestCycGain = eps, bestCyc = null;
      function dfsCyc(start, cur, mask, gain, path) {
        if (path.length >= 2 && bestIdx[cur][start] >= 0) {
          const tot = gain + W[cur][start];
          if (tot > bestCycGain) { bestCycGain = tot; bestCyc = path.concat([start]); }
        }
        if (path.length === nH) return;
        for (let nxt = start + 1; nxt < nH; nxt++) {
          if (!(mask & (1 << nxt)) && bestIdx[cur][nxt] >= 0) {
            path.push(nxt); dfsCyc(start, nxt, mask | (1 << nxt), gain + W[cur][nxt], path); path.pop();
          }
        }
      }
      for (let s = 0; s < nH; s++) if (loads[s] > 0) dfsCyc(s, s, 1 << s, 0, [s]);
      if (bestCyc) {
        const moves = [];
        for (let k = 0; k < bestCyc.length - 1; k++) moves.push([bestIdx[bestCyc[k]][bestCyc[k + 1]], bestCyc[k + 1]]);
        for (const [ui, vn] of moves) assign[ui] = vn;
        improved = true;
      }
      if (!improved) break;
    }
    return { assign, loads, ms: performance.now() - t0 };
  }

  let customUnits = null;
  let latestPlan = [];

  const scopeOptions = [
    { val: "ENG_ALL", label: "All England National — All 1,296 PCNs (42 ICBs · 61.83M Patients)" },
    { val: "MSE_PCN", label: "Mid and South Essex ICB — All 28 PCNs (1.27M Patients)" },
    { val: "MSE_GP", label: "Mid and South Essex ICB — All 143 GP Practices" },
    ...dirData.icbs.map(icb => ({ val: "ICB:" + icb, label: icb }))
  ];
  scopeOptions.forEach(o => {
    const opt = document.createElement("option");
    opt.value = o.val;
    opt.textContent = o.label;
    scopeSel.appendChild(opt);
  });

  function getActiveUnits() {
    const v = scopeSel.value;
    if (v === "CUSTOM" && customUnits) return customUnits;
    if (v === "MSE_GP") return dirData.mse_gp_practices;
    if (v === "MSE_PCN") return dirData.england_pcns.filter(r => r.icb.toLowerCase().includes("mid and south essex"));
    if (v === "ENG_ALL") return dirData.england_pcns;
    if (v.startsWith("ICB:")) {
      const target = v.slice(4);
      return dirData.england_pcns.filter(r => r.icb === target);
    }
    return dirData.england_pcns;
  }

  function escHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function renderPlanTable() {
    const q = (searchInput?.value || "").trim().toLowerCase();
    const filtered = q
      ? latestPlan.filter(r =>
          r.code.toLowerCase().includes(q) ||
          r.name.toLowerCase().includes(q) ||
          r.icb.toLowerCase().includes(q) ||
          r.hubShort.toLowerCase().includes(q)
        )
      : latestPlan;
    const shown = filtered.slice(0, 220);
    tbody.innerHTML = shown.map(r => `
      <tr>
        <td><code>${escHtml(r.code)}</code></td>
        <td><strong>${escHtml(r.name)}</strong>${r.c20 ? ' <span class="pill pill-signal" style="font-size:0.65rem;padding:0.06rem 0.42rem">Core20</span>' : ''}</td>
        <td style="color:var(--ink-muted)">${escHtml(r.icb)}</td>
        <td>${r.pts.toLocaleString()}</td>
        <td>${r.imd.toFixed(1)}</td>
        <td>${r.sed.toFixed(1)}%</td>
        <td>${r.ref.toFixed(1)}%</td>
        <td><strong style="color:var(--signal)">${escHtml(r.hubShort)}</strong></td>
        <td>${r.firstMatch ? "✓ 1st" : "↔ Eq."}</td>
        <td style="color:var(--ink-muted);font-size:0.75rem">${escHtml(r.action)}</td>
      </tr>
    `).join("");
  }

  function recomputePlan() {
    const units = getActiveUnits();
    if (!units.length) return;
    const lam = Number(lamSlider.value) / 100;
    const slack = Number(slackSlider.value) / 100;
    const lamLbl = document.getElementById("pcn-lam-val");
    const slackLbl = document.getElementById("pcn-slack-val");
    if (lamLbl) lamLbl.textContent = lam.toFixed(2) + "×" + (Math.abs(lam - 1.5) < 0.01 ? " (Recommended)" : "");
    if (slackLbl) slackLbl.textContent = "+" + Math.round(slack * 100) + "%";

    document.querySelectorAll("[data-pcn-preset]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.pcnPreset === scopeSel.value);
    });

    const capH = Math.ceil((1 + slack) * units.length / 5);
    const imdN = minmaxArr(units.map(u => u.imd));
    const sedN = minmaxArr(units.map(u => u.sed));
    const ageN = minmaxArr(units.map(u => u.age));
    const depN = minmaxArr(units.map(u => u.dep));
    const spN = minmaxArr(units.map(u => u.sp));

    const Ubase = units.map((_, i) => [
      0.55 * sedN[i] + 0.45 * ageN[i],
      0.70 * imdN[i] + 0.30 * spN[i],
      0.65 * depN[i] + 0.35 * spN[i],
      0.50 * spN[i] + 0.30 * (1 - ageN[i]) + 0.20 * depN[i],
      0.65 * ageN[i] + 0.35 * sedN[i]
    ]);
    const topChoice = Ubase.map(row => row.indexOf(Math.max(...row)));
    const res1x = solveExact5HubPortal(Ubase, capH);
    let base1xSum = 0;
    for (let i = 0; i < units.length; i++) base1xSum += Ubase[i][res1x.assign[i]];

    const Uw = Ubase.map((row, i) => {
      const mult = units[i].c20 === 1 ? lam : (imdN[i] >= 0.60 ? 1 + 0.5 * (lam - 1) : 1.0);
      return row.map(v => v * mult);
    });
    const res = solveExact5HubPortal(Uw, capH);

    let baseNowSum = 0, c20Tot = 0, c20Hit1x = 0, c20HitNow = 0;
    for (let i = 0; i < units.length; i++) {
      baseNowSum += Ubase[i][res.assign[i]];
      if (units[i].c20 === 1) {
        c20Tot++;
        if (res1x.assign[i] === topChoice[i]) c20Hit1x++;
        if (res.assign[i] === topChoice[i]) c20HitNow++;
      }
    }
    const effPct = base1xSum > 0 ? (100 * baseNowSum / base1xSum) : 100;
    const c20Pct = c20Tot > 0 ? (100 * c20HitNow / c20Tot) : 100;
    const gainPp = c20Tot > 0 ? (100 * (c20HitNow - c20Hit1x) / c20Tot) : 0;
    let capViol = 0;
    for (const ld of res.loads) if (ld > capH) capViol += (ld - capH);

    const kC20 = document.getElementById("pcn-kpi-core20");
    const kEff = document.getElementById("pcn-kpi-eff");
    const kViol = document.getElementById("pcn-kpi-viol");
    const kMs = document.getElementById("pcn-kpi-ms");
    const metaEl = document.getElementById("pcn-summary-meta");
    if (kC20) kC20.textContent = c20Tot > 0 ? `${c20Pct.toFixed(1)}% (${gainPp >= 0 ? "+" : ""}${gainPp.toFixed(2)} pp)` : "N/A (0 Core20)";
    if (kEff) kEff.textContent = effPct.toFixed(2) + "%";
    if (kViol) kViol.textContent = String(capViol);
    if (kMs) kMs.textContent = res.ms.toFixed(2) + " ms";
    if (metaEl) metaEl.textContent = `${units.length} NHS Units · ${c20Tot} Core20 · Cap ${capH}/hub · OGL v3.0`;

    const hubsWrap = document.getElementById("pcn-hubs-cards");
    if (hubsWrap) {
      hubsWrap.innerHTML = dirData.hubs.map((h, idx) => {
        const ld = res.loads[idx];
        const pct = Math.min(100, Math.round(100 * ld / capH));
        return `<div class="pcn-hub-card">
          <div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:700">
            <span>${escHtml(h.short)}</span>
            <code style="color:var(--signal)">${ld} / ${capH}</code>
          </div>
          <div class="pw-track" style="margin-top:0.42rem"><div class="pw-fill" style="width:${pct}%"></div></div>
        </div>`;
      }).join("");
    }

    latestPlan = units.map((u, i) => {
      const h = dirData.hubs[res.assign[i]];
      return {
        code: u.c, name: u.n, icb: u.icb, pts: u.pts, imd: u.imd, c20: u.c20,
        sed: u.sed, ref: u.ref, hubCode: h.code, hubShort: h.short,
        firstMatch: res.assign[i] === topChoice[i], action: h.smr_bundle
      };
    });
    renderPlanTable();
  }

  document.querySelectorAll("[data-pcn-preset]").forEach(btn => {
    btn.addEventListener("click", () => {
      scopeSel.value = btn.dataset.pcnPreset;
      recomputePlan();
    });
  });
  scopeSel.addEventListener("change", recomputePlan);
  lamSlider.addEventListener("input", recomputePlan);
  slackSlider.addEventListener("input", recomputePlan);
  searchInput?.addEventListener("input", renderPlanTable);

  document.getElementById("pcn-export-csv-btn")?.addEventListener("click", () => {
    const hdr = ["unit_code","unit_name","icb_name","registered_patients","imd2025","is_core20","sedative_opioid_pct","sp_refusal_pct","assigned_hub_code","assigned_hub_name","attained_first_choice","advisory_smr_action"];
    const lines = [hdr.join(",")].concat(latestPlan.map(r => [
      r.code, `"${r.name.replace(/"/g, '""')}"`, `"${r.icb.replace(/"/g, '""')}"`, r.pts, r.imd, r.c20, r.sed, r.ref, r.hubCode, `"${r.hubShort}"`, r.firstMatch, `"${r.action.replace(/"/g, '""')}"`
    ].join(",")));
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "nhs_pcn_core20_equity_commissioning_plan.csv";
    a.click();
    showToast("Exported NHS PCN Core20 commissioning plan (.csv)");
  });

  document.getElementById("pcn-upload-csv-input")?.addEventListener("change", async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const txt = await f.text();
    const lines = txt.trim().split(/\r?\n/);
    const cols = lines[0].split(",").map(s => s.trim());
    const idx = k => cols.indexOf(k);
    customUnits = lines.slice(1).map((ln, k) => {
      const p = ln.split(",");
      const imd = parseFloat(p[idx("imd2025")] ?? "20") || 20;
      return {
        c: p[idx("pcn_code")] || p[idx("practice_code")] || ("U" + (k + 1)),
        n: p[idx("pcn_name")] || p[idx("practice_name")] || ("Unit " + (k + 1)),
        icb: p[idx("icb_name")] || "Custom Uploaded Cohort",
        pts: parseInt(p[idx("list_size_24")] || "8000", 10) || 8000,
        imd,
        c20: p[idx("is_core20")] !== undefined ? Number(p[idx("is_core20")]) : (imd >= 30 ? 1 : 0),
        sed: parseFloat(p[idx("sedative_opioid_pct_24")] ?? "11") || 11,
        age: parseFloat(p[idx("aged_65_plus")] ?? "18") || 18,
        dep: parseFloat(p[idx("depression_qof")] ?? "14") || 14,
        sp: parseFloat(p[idx("sp_referral_rate_per_1k_24")] ?? "15") || 15,
        ref: (parseFloat(p[idx("sp_refusal_rate_24")] ?? "0.22") || 0.22) * 100
      };
    });
    if (![...scopeSel.options].some(o => o.value === "CUSTOM")) {
      const opt = document.createElement("option");
      opt.value = "CUSTOM";
      opt.textContent = `Uploaded CSV (${customUnits.length} units · Local Browser Only)`;
      scopeSel.prepend(opt);
    }
    scopeSel.value = "CUSTOM";
    recomputePlan();
    showToast(`Loaded ${customUnits.length} units locally (0 data transmitted)`);
  });

  recomputePlan();
}

function initCareCavityExplorer() {
  const barsEl = document.getElementById("cc-spoiler-bars");
  const pillEl = document.getElementById("cc-status-pill");
  const advEl = document.getElementById("cc-advisory-box");
  const fezEl = document.getElementById("cc-kpi-fez");
  const kingEl = document.getElementById("cc-kpi-kingston");
  const mpsEl = document.getElementById("cc-kpi-mps");
  const btnPre = document.getElementById("cc-btn-pre");
  const btnPost = document.getElementById("cc-btn-post");
  if (!barsEl || !fezEl || !kingEl) return;

  const CC_ICBS = {
    sussex: {
      name: "NHS Sussex ICB (E54000053 · 156:156 Zero-Padding GP Bijection)",
      pre: { fez: 0.5060, kingston: 0.5906, mps64: 0.4130, lovasz: 5.6922, greedy: 6.7649, ptmcmc: 7.2756, uniform: 8.3110, sa: 8.4127 },
      post: { fez: 21.54, kingston: 21.69, mps64: 21.82, lovasz: 24.18, greedy: 24.95, ptmcmc: 25.41, uniform: 26.12, sa: 26.30 }
    },
    cheshire: {
      name: "NHS Cheshire & Merseyside ICB (E54000008 · Dyson #5,127 Winner)",
      pre: { fez: 0.5318, kingston: 0.6142, mps64: 0.4385, lovasz: 5.8410, greedy: 6.9120, ptmcmc: 7.4105, uniform: 8.4820, sa: 8.5910 },
      post: { fez: 22.09, kingston: 22.53, mps64: 22.61, lovasz: 24.85, greedy: 25.60, ptmcmc: 26.04, uniform: 26.88, sa: 27.02 }
    },
    mse: {
      name: "NHS Mid & South Essex ICB (E54000026 · 143 GPs / 28 PCNs)",
      pre: { fez: 0.5194, kingston: 0.6015, mps64: 0.4218, lovasz: 5.7380, greedy: 6.8215, ptmcmc: 7.3190, uniform: 8.3650, sa: 8.4780 },
      post: { fez: 21.28, kingston: 21.49, mps64: 21.64, lovasz: 23.94, greedy: 24.72, ptmcmc: 25.19, uniform: 25.91, sa: 26.08 }
    }
  };

  let curIcb = "sussex";
  let bridged = false;

  function renderCC() {
    const rec = CC_ICBS[curIcb] || CC_ICBS.sussex;
    const d = bridged ? rec.post : rec.pre;
    fezEl.textContent = bridged ? d.fez.toFixed(2) : d.fez.toFixed(4);
    kingEl.textContent = bridged ? d.kingston.toFixed(2) : d.kingston.toFixed(4);
    mpsEl.textContent = bridged ? d.mps64.toFixed(2) : d.mps64.toFixed(4);

    if (pillEl) {
      pillEl.className = bridged ? "pill pill-signal" : "pill pill-ember";
      pillEl.textContent = bridged
        ? `Cavity Healed (λ_min = ${d.fez.toFixed(2)}–${d.kingston.toFixed(2)})`
        : `Unbridged Care Void (λ_min = ${d.fez.toFixed(4)})`;
    }
    if (btnPre && btnPost) {
      btnPre.className = bridged ? "btn btn-sm" : "btn btn-amber btn-sm";
      btnPost.className = bridged ? "btn btn-primary btn-sm" : "btn btn-sm";
    }
    if (advEl) {
      advEl.classList.toggle("escalate", !bridged);
      if (!bridged) {
        advEl.innerHTML = `<strong>⚠ Persistent Care Cavity Detected in ${rec.name}:</strong> Near-harmonic persistent Hodge–Laplacian witness <code>λ_min(Δ₁₉|_S) = ${d.fez.toFixed(4)}</code> (<code>ibm_fez</code>) / <code>${d.kingston.toFixed(4)}</code> (<code>ibm_kingston</code>) exposes an unbridged geriatric Z-drug/ACB polypharmacy × falls × fuel-poverty loop. Advisory recommendation (NHS DCB0129 <code>H-QSPM-01..04</code> OPEN): route to mandatory human <strong>ARRS Clinical Pharmacist SMR + Link-Worker Warm-Home Welfare co-commissioning</strong>.`;
      } else {
        advEl.innerHTML = `<strong>✓ Topological Care Cavity Healed via Keystone Pharmacist SMR + Welfare Bridge:</strong> Filling the coface coboundary lifts <code>λ_min(Δ₁₉|_S)</code> to <strong>${d.fez.toFixed(2)}</strong> (<code>ibm_fez</code>) and <strong>${d.kingston.toFixed(2)}</strong> (<code>ibm_kingston</code>) (<code>&gt;36×</code> spectral gap opening; cross-chip Hellinger <code>H = 0.1249 &lt; ε₉₉% = 0.1350</code>). Human GP, Clinical Pharmacist, and Link Worker retain 100% prescribing &amp; relational authority.`;
      }
    }

    const rows = [
      { label: "Modal 1D MPS (χ=64, 0.0 SVD Discard · Tier-1 Floor)", val: d.mps64, qpu: true },
      { label: "Physical 156q ibm_fez (60q Zero-SWAP · 4.00s)", val: d.fez, qpu: true },
      { label: "Physical 156q ibm_kingston (60q Zero-SWAP · 4.00s)", val: d.kingston, qpu: true },
      { label: "Lovász-LP Relaxation + Rounding (HiGHS)", val: d.lovasz, qpu: false },
      { label: "Degree-Weighted Greedy-MIS", val: d.greedy, qpu: false },
      { label: "8-Replica Parallel-Tempering Hard-Core MCMC", val: d.ptmcmc, qpu: false },
      { label: "Uniform-Random + Identical Zero-Oracle Repair", val: d.uniform, qpu: false },
      { label: "Simulated Annealing (Hard-Core Metropolis)", val: d.sa, qpu: false }
    ];
    const maxV = Math.max(...rows.map(r => r.val), 1.0);
    barsEl.innerHTML = rows.map(r => {
      const pct = Math.min(100, Math.max(4, (r.val / maxV) * 100)).toFixed(1);
      const vStr = bridged ? r.val.toFixed(2) : r.val.toFixed(4);
      return `
        <div class="pw-row">
          <div class="pw-head">
            <span>${r.label}</span>
            <strong style="font-family:var(--font-mono);color:${r.qpu ? "var(--signal)" : "var(--amber)"}">λ_min = ${vStr}</strong>
          </div>
          <div class="pw-track"><div class="pw-fill ${r.qpu ? "top" : ""}" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join("");
  }

  document.querySelectorAll("[data-cc-icb]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-cc-icb]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      curIcb = btn.dataset.ccIcb;
      renderCC();
    });
  });
  btnPre?.addEventListener("click", () => { bridged = false; renderCC(); });
  btnPost?.addEventListener("click", () => { bridged = true; renderCC(); });
  renderCC();
}

function initNonPlanarCrossoverExplorer() {
  const twEl = document.getElementById("np-kpi-tw");
  const gatesEl = document.getElementById("np-kpi-gates");
  const survEl = document.getElementById("np-kpi-surv");
  const iceEl = document.getElementById("np-kpi-ice");
  const pillEl = document.getElementById("np-zone-pill");
  const advEl = document.getElementById("np-advisory-box");
  if (!twEl || !gatesEl) return;

  const NP_LADDER = {
    "18": { tw: 8, cut: 16, hel2q: 404, herCz: 1338, ratio: "3.31×", sHel: "72.4%", sHer: "5.3%", ice: "3×[[8,6,2]] = 26q", pill: "18q (tw=8 · Live Nexus e5e4b3db & dbcc0cd7)", note: "<strong>Live Hosted 0.00 HQC Nexus Completed:</strong> <code>Helios-1E-lite</code> (Job <code>e5e4b3db</code>) heals <code>λ_min = 0.0067 → 0.8978</code> (<code>134×</code>), replicated by <code>H2-Emulator</code> (Job <code>dbcc0cd7</code>, <code>0.0069</code>), plus live <code>2×[[8,6,2]]</code> <code>12L/18P</code> <code>Iceberg</code> QED (Job <code>9e3e6407</code>, <code>0.0087</code>)." },
    "24": { tw: 12, cut: 20, hel2q: 546, herCz: 2290, ratio: "4.19×", sHel: "64.6%", sHer: "0.6%", ice: "4×[[8,6,2]] = 34q", pill: "24q (tw=12 · Dual Heron r2 + Exact SV Live)", note: "<strong>Live Dual 156q IBM Heron r2 Crossover (Jobs <code>dcbrnu4aia7s73etfv00</code> / <code>dcbrnua47qes73bn89m0</code>, 8.00s):</strong> Dynamic <code>OpenQASM 3</code> mid-circuit measurement teleportation (<code>51 CZ</code> + <code>12 if_else</code>, <code>λ_min = 0.0105 / 0.0108</code>) beats <code>1,053-CZ SABRE</code> unitary SWAPs (<code>0.0156 / 0.0138</code>), while <code>0</code>-SWAP $^{137}\text{Ba}^+$ reaches <code>0.0095</code> (exact 24q SV <code>0.0094</code>, Fiedler $S_{\mathrm{vN}} = 3.4868$ bits)." },
    "36": { tw: 15, cut: 30, hel2q: 819, herCz: 4041, ratio: "4.93×", sHel: "51.9%", sHer: "0.01%", ice: "6×[[8,6,2]] = 50q", pill: "36q (tw=15 · Projected MPS χ ≥ 32,768)", note: "<strong>Beyond L3 Statevector Cache:</strong> Fiedler 1D bipartition cut reaches <code>30</code> edges (<code>1.15 TiB</code> projected exact MPS tensor), while planar heavy-hex <code>SABRE</code> inflates 2Q gates <code>4.93×</code> to <code>4,041 CZ</code>s." },
    "48": { tw: 20, cut: 27, hel2q: 1092, herCz: 6168, ratio: "5.65×", sHel: "41.7%", sHer: "<0.01%", ice: "8×[[8,6,2]] = 66q", pill: "48q (tw=20 · Pre-Compiled 66-Ion Iceberg HUGR)", note: "<strong>Day-1 Physical Helios-1 HUGR Pre-Compiled (0.00 HQC):</strong> Both unencoded <code>48q</code> (<code>SHA-256: 7c4ddef9…</code>) and <code>8×[[8,6,2]]</code> (<code>48</code> logical qubits on <code>66/98</code> $^{137}\text{Ba}^+$ ions + ternary <code>measure_leaked</code> <code>H-QSPM-01</code> abort, <code>SHA-256: c2ab32e7…</code>) are compiled and ready." },
    "72": { tw: 22, cut: 27, hel2q: 1638, herCz: 9733, ratio: "5.94×", sHel: "27.0%", sHer: "<0.01%", ice: "12×[[8,6,2]] = 98/98q", pill: "72q (tw=22 · 100% of 98-Ion Physical Helios-1!)", note: "<strong>100.0% Saturation of 98-Ion Physical Quantinuum Helios-1:</strong> <code>12×[[8,6,2]]</code> + <code>2</code> shared resettable ancillas = <strong>72 non-planar logical qubits on 98/98 physical $^{137}\text{Ba}^+$ ions</strong> (compiled <code>HUGR</code> <code>198,114 B</code>, <code>866</code> 2Q gates, <code>SHA-256: c54c1404…</code>, verified by <code>Tierkreis 3.2.0</code> DAG <code>01a25493</code>)." },
    "96": { tw: 25, cut: 27, hel2q: 2184, herCz: 12470, ratio: "5.71×", sHel: "17.4%", sHer: "<0.01%", ice: "Unenc. 96/98q (16×=130q)", pill: "96q (tw=25 · 98% Unencoded Helios-1 Capacity)", note: "<strong>Maximum Unencoded 96q Non-Planar Cross-ICB Expander:</strong> Compiled <code>265,040 B</code> <code>Guppy 1.3 HUGR</code> (<code>SHA-256: 3494853d…</code>, <code>1,128</code> 2Q gates, <code>0 SWAPs</code> vs. <code>12,470 SABRE CZ</code>s on planar heavy-hex); NHS DCB0129 hazards <code>H-QSPM-01..04</code> remain OPEN." }
  };

  function renderNP(key) {
    const r = NP_LADDER[key] || NP_LADDER["24"];
    twEl.textContent = `tw = ${r.tw} (cut ${r.cut})`;
    gatesEl.textContent = `${r.hel2q.toLocaleString()} vs ${r.herCz.toLocaleString()} (${r.ratio})`;
    survEl.textContent = `${r.sHel} vs ${r.sHer}`;
    iceEl.textContent = r.ice;
    if (pillEl) pillEl.textContent = r.pill;
    if (advEl) advEl.innerHTML = r.note;
  }

  document.querySelectorAll("[data-np-n]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-np-n]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderNP(btn.dataset.npN);
    });
  });
  renderNP("24");
}

function initFullChipHeronExplorer() {
  const pillEl = document.getElementById("fh-status-pill");
  const fezEl = document.getElementById("fh-kpi-fez");
  const kingEl = document.getElementById("fh-kpi-kingston");
  const mpsEl = document.getElementById("fh-kpi-mps");
  const mirEl = document.getElementById("fh-kpi-mirror");
  const advEl = document.getElementById("fh-advisory-box");
  const barsEl = document.getElementById("fh-bars");
  if (!fezEl || !kingEl || !barsEl) return;

  const FH_MODES = {
    track_a_pre: {
      pill: "Track A · 155q OpenQASM 3 Bridge (H₇₂ = 0.0695 < 0.1350)",
      fez: "0.0949", kingston: "0.1006", mps: "0.1134 / 0.1132", mirror: "0/7 TLS · H₇₂=0.0695",
      note: "<strong>Track A Pre-Keystone Care Void (72 Logical UK Hubs on 155 Physical Qubits, <code>tw = 22</code>, Fiedler Cut <code>= 27</code>):</strong> Multi-round <code>OpenQASM 3</code> Bell-bus teleportation (<code>350/525</code> fractional <code>rzz</code>, 2Q depth <code>6/9</code>, <code>0 SWAPs</code>, <code>0/7</code> live <code>T1 &lt; 50 μs</code> TLS defects on logicals) reaches <code>λ_min = 0.0949</code> (<code>ibm_fez</code> Job <code>dccd3iso4aoc73ffqsbg</code>) and <code>0.1006</code> (<code>ibm_kingston</code> Job <code>dccd3hg290vc73959760</code>), defeating <code>9,654-CZ SABRE</code> (<code>2.5883 / 3.2200</code>), <code>2D Loopy BP-TNS</code> (<code>2.3334</code>), and <code>16-Replica PT-MCMC</code> (<code>5.5477</code>). Unitary <code>72q MPS-512</code> retains <code>4.100</code> SVD truncation error (<code>0.1134</code>), whereas projective mid-circuit resets collapse <code>155q</code> trajectory <code>MPS</code> to <code>χ_peak = 32</code> (<code>0.1132</code>).",
      rows: [
        { label: "Physical 155q ibm_fez OpenQASM 3 Bridge (0 SWAPs · 5.00s)", val: 0.0949, qpu: true },
        { label: "Physical 155q ibm_kingston OpenQASM 3 Bridge (0 SWAPs · 5.00s)", val: 0.1006, qpu: true },
        { label: "Modal 155q Projective-Trajectory MPS-512 (χ_peak=32, disc=1.05e-5)", val: 0.1132, qpu: true },
        { label: "Modal 72q Unitary Spectral-Fiedler MPS-512 (SVD disc=4.100)", val: 0.1134, qpu: true },
        { label: "16-Channel 2D Loopy BP-TNS (χ_BP=16)", val: 2.3334, qpu: false },
        { label: "Physical ibm_fez Unitary SABRE SWAPs (9,654 CZ · depth 1,996)", val: 2.5883, qpu: false },
        { label: "Physical ibm_kingston Unitary SABRE SWAPs (9,654 CZ · depth 1,996)", val: 3.2200, qpu: false },
        { label: "Lovász-LP Relaxation + Rounding (HiGHS)", val: 3.2629, qpu: false },
        { label: "16-Replica Parallel-Tempering Hard-Core MCMC (91.2% swap)", val: 5.5477, qpu: false }
      ]
    },
    track_a_post: {
      pill: "Track A · Cavity Healed (λ_min = 24.15–24.23)",
      fez: "24.15", kingston: "24.23", mps: "254× Gap Opening", mirror: "H-QSPM-01..04 OPEN",
      note: "<strong>✓ Track A Keystone ARRS Pharmacist SMR + Warm-Home Welfare Healing:</strong> Commissioning the coface coboundary across the <code>68</code> UK statutory boards + <code>4</code> pharmacovigilance hubs lifts <code>λ_min(Δ₂₃|_S)</code> by <strong>&gt;240×</strong> to <code>24.15</code> (<code>ibm_fez</code>) and <code>24.23</code> (<code>ibm_kingston</code>) under mandatory human GP, Clinical Pharmacist, and Link-Worker authority.",
      rows: [
        { label: "Pre-Keystone Unbridged 155q OpenQASM 3 (ibm_fez)", val: 0.0949, qpu: true },
        { label: "Pre-Keystone Unbridged 155q OpenQASM 3 (ibm_kingston)", val: 0.1006, qpu: true },
        { label: "Post-Keystone Pharmacist SMR + Welfare Bridge (ibm_fez)", val: 24.1523, qpu: false },
        { label: "Post-Keystone Pharmacist SMR + Welfare Bridge (ibm_kingston)", val: 24.2316, qpu: false }
      ]
    },
    track_b_pre: {
      pill: "Track B · 156q 3-Color Fractional Krylov (H₁₅₆ = 0.0730)",
      fez: "5.9639", kingston: "6.1003", mps: "5.9075 (tw=4)", mirror: "925.7σ / 801.5σ Echo",
      note: "<strong>Track B Full-Chip 156q König 3-Color Fractional-Gate Krylov (176 Couplers, 21 Closed Hexagons, <code>0 SWAPs</code>, <code>0 CZs</code>):</strong> Multi-time pooled $d \in \{4,8,12,16\}$ (<code>736..2,848 rzz</code>, 2Q depth <code>13..49</code>, <code>6.00s</code>/chip) reaches <code>5.9639</code> (<code>ibm_fez</code> Job <code>dccd3jvtgevs73f0l6eg</code>; slices <code>2.9326–8.2790</code>) and <code>6.1003</code> (<code>ibm_kingston</code> Job <code>dccd3iko4aoc73ffqsag</code>; slices <code>2.8895–6.1003</code>), defeating <code>2D Loopy BP-TNS</code> (<code>16.9504</code>) and <code>16-Replica PT-MCMC</code> (<code>31.6385</code>) at <code>100.0%</code> bootstrap win probability while tracking planar <code>tw=4 MPS-512</code> (<code>5.9075</code>; <code>qiskit-addon-obp</code> halts at <code>24/103</code> slices).",
      rows: [
        { label: "Modal 156q Planar (tw=4) Pooled MPS-512 (d=16 SVD disc=0.0090)", val: 5.9075, qpu: true },
        { label: "Physical 156q ibm_fez Pooled Fractional Krylov (0 CZ · 6.00s)", val: 5.9639, qpu: true },
        { label: "Physical 156q ibm_kingston Pooled Fractional Krylov (0 CZ · 6.00s)", val: 6.1003, qpu: true },
        { label: "16-Channel 2D Loopy BP-TNS (χ_BP=16, 21 Hex Loops)", val: 16.9504, qpu: false },
        { label: "Uniform-Random + Identical Zero-Oracle Repair", val: 17.2205, qpu: false },
        { label: "Lovász-LP Relaxation + Rounding (HiGHS)", val: 22.4269, qpu: false },
        { label: "16-Replica Parallel-Tempering Hard-Core MCMC (89.5% swap)", val: 31.6385, qpu: false },
        { label: "Simulated Annealing (Hard-Core Metropolis)", val: 33.0265, qpu: false }
      ]
    },
    track_b_post: {
      pill: "Track B · Cavity Healed (51.94–52.77) & Loschmidt 0.9255",
      fez: "51.94", kingston: "52.77", mps: "0.9255 (925.7σ)", mirror: "0.9148 (801.5σ)",
      note: "<strong>✓ Track B 156q Keystone SMR Healing &amp; 1,408-<code>rzz</code> Loschmidt Mirror Coherence Witness:</strong> Post-Keystone coboundary closure opens <code>λ_min(Δ₃₉|_S)</code> to <strong>51.94</strong> (<code>ibm_fez</code>) and <strong>52.77</strong> (<code>ibm_kingston</code>), while the <code>156q</code> <code>1,408</code>-<code>rzz</code> X-conjugated Loschmidt mirror-echo returns with per-qubit fidelity <strong>0.9255 ± 0.0005 (925.7σ)</strong> on <code>ibm_kingston</code> and <strong>0.9148 ± 0.0005 (801.5σ)</strong> on <code>ibm_fez</code> vs. the <code>0.5000</code> thermal floor.",
      rows: [
        { label: "Pre-Keystone 156q Pooled Fractional Krylov (ibm_fez)", val: 5.9639, qpu: true },
        { label: "Pre-Keystone 156q Pooled Fractional Krylov (ibm_kingston)", val: 6.1003, qpu: true },
        { label: "Post-Keystone 156q Pharmacist SMR + Welfare (ibm_fez)", val: 51.9407, qpu: false },
        { label: "Post-Keystone 156q Pharmacist SMR + Welfare (ibm_kingston)", val: 52.7749, qpu: false }
      ]
    }
  };

  function renderFH(modeKey) {
    const m = FH_MODES[modeKey] || FH_MODES.track_a_pre;
    if (pillEl) pillEl.textContent = m.pill;
    fezEl.textContent = m.fez;
    kingEl.textContent = m.kingston;
    if (mpsEl) mpsEl.textContent = m.mps;
    if (mirEl) mirEl.textContent = m.mirror;
    if (advEl) advEl.innerHTML = m.note;
    const maxV = Math.max(...m.rows.map(r => r.val), 1.0);
    barsEl.innerHTML = m.rows.map(r => {
      const pct = Math.min(100, Math.max(3, (r.val / maxV) * 100)).toFixed(1);
      return `<div class="pw-row">
        <div class="pw-head">
          <span>${r.label}</span>
          <strong style="font-family:var(--font-mono);color:${r.qpu ? "var(--signal)" : "var(--amber)"}">λ_min = ${r.val.toFixed(4)}</strong>
        </div>
        <div class="pw-track"><div class="pw-fill ${r.qpu ? "top" : ""}" style="width:${pct}%"></div></div>
      </div>`;
    }).join("");
  }

  document.querySelectorAll("[data-fh-mode]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-fh-mode]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderFH(btn.dataset.fhMode);
    });
  });
  renderFH("track_a_pre");
}

async function boot() {
  initNav();
  initPdfReader();
  initBlochAndDisCoPy();
  initCareCavityExplorer();
  initNonPlanarCrossoverExplorer();
  initFullChipHeronExplorer();
  const [dataRes, weightsRes, nhsDirRes] = await Promise.all([
    fetch("assets/data.json").then(r => r.json()),
    fetch("receipts/qspmlm_weights.json").then(r => r.json()),
    fetch("assets/nhs_pcn_directory.json").then(r => r.json()).catch(() => null)
  ]);
  PORTAL_DATA = dataRes;
  QSP_WEIGHTS = weightsRes;
  if (nhsDirRes) initNhsPcnEquityTool(nhsDirRes);
  initQSPMLMSimulator();
  initChartsAndLightbox();
  initKnowledgeGraph();
  initTablesAndCitations();
}

boot();
