---
title: "The Comprehensive Guide to Neuromorphic Computing Applications"
date: 2026-12-28
description: "A field-by-field map of 24 verticals where brain-inspired computing is being researched, piloted, and deployed, with maturity signals, architectural boundaries, and verified open-licensed references."
tags: ["taxonomy", "applications", "neuromorphic", "research"]
draft: false
author:
  - "justin-riddiough"
showTableOfContents: true
math: true
toc_depth: 2
glossary_tooltips: true
---

This living research reference maps **24 application verticals** where brain-inspired sensors, spiking processors, analog in-memory crossbars, and photonic neural hardware are being researched, piloted, or deployed, informing Open Neuromorphic's [Content Taxonomy Initiative](/blog/charting-the-path-forward/) alongside our companion [Research Landscape of Neuromorphic Science](/blog/research-landscape-neuromorphic-science/).

{{< guide-launchpad >}}

## How to Read This Guide {#how-to-read}

### Core Value Proposition

[Neuromorphic computing](/neuromorphic-computing/)'s advantages recur across nearly every vertical mapped below:

- **Energy efficiency (10–1,000x on sparse workloads):** Memory and computation are co-located, bypassing the von Neumann bottleneck, and circuits compute asynchronously only when inputs change rather than on every clock cycle.
- **Ultra-low latency (nanoseconds to milliseconds):** Event-driven processing delivers nanosecond-to-millisecond response times (and sub-nanosecond in photonic neuromorphics), compared to tens of milliseconds in frame-based, clocked pipelines.
- **Small size, weight, and power (SWaP):** Enables continuous, on-device intelligence and local adaptation inside implants, wearables, micro-drones, satellites, and deeply embedded edge sensors without cloud dependency.

### Architectural Boundaries & System-Level Caveats

Because "neuromorphic" is used loosely across industry and academia, this guide maintains three important technical distinctions:[^christensen2022][^chakrabartty2026]

| Architectural Family | Compute Mechanism | Representative Hardware | How Flagged in Guide |
|---|---|---|---|
| **Digital Spiking Processors** | Event-driven discrete spikes in digital logic; co-located memory | [Intel Loihi](/neuromorphic-computing/hardware/loihi-intel/) / [Loihi 2](/neuromorphic-computing/hardware/loihi-2-intel/), [SpiNNaker2](/neuromorphic-computing/hardware/spinnaker-2-university-of-dresden/), [IBM TrueNorth](/neuromorphic-computing/hardware/truenorth-ibm/), [BrainChip Akida](/neuromorphic-computing/hardware/akida-brainchip/), [SynSense Speck](/neuromorphic-computing/hardware/speck-synsense/) / [Xylo](/neuromorphic-computing/hardware/xylo-synsense/), [Innatera Pulsar](/neuromorphic-computing/hardware/pulsar-by-innatera/) | Core spiking baseline |
| **Mixed-Signal & Analog Spiking** | Continuous-time subthreshold transistor physics & analog neurons | [DYNAP-SE2](/neuromorphic-computing/hardware/dynap-se2-institute-of-neuroinformatics/), [BrainScaleS-2](/neuromorphic-computing/hardware/brainscales-2-universitat-heidelberg/), [ROLLS](/neuromorphic-computing/hardware/rolls-ini/), POLYN NASP, Aspinity AML100 | Core analog/mixed-signal baseline |
| **Analog In-Memory Computing (AIMC)** | Non-volatile or electrochemical crossbars (RRAM, PCM, ferroelectric, OECTs) | OxRAM/memristor crossbars, cv-OECT arrays, FeFET compute-in-memory | Flagged as *AIMC / memristive / reservoir boundary* |
| **Neuromorphic Photonics** | Optical waveguides, lasers, and nonlinear photonic reservoirs | WDM silicon photonics, MAFT-ONN, SpikeHERO optical-electrical chips | Flagged as *photonic boundary* |
| **Non-Spiking Near-Memory Chips** | Clocked or frame-based brain-inspired near-memory inference | [IBM NorthPole](/neuromorphic-computing/hardware/northpole-ibm/) | Flagged as *non-spiking brain-inspired boundary* |

{{% callout variant="caveat" title="System-Level Caveat: The Analog Front-End (AFE) & ADC Energy Floor" %}}
Reducing a digital SNN classifier's energy by 100x can yield modest total-system gains if conventional front-end amplification, analog-to-digital conversion (ADC), and wireless telemetry dominate the power budget. The largest real-world efficiency wins come from *in-sensor* or *near-sensor* co-design: event cameras, delta/Send-on-Delta encoding, and analog spiking front-ends.
{{% /callout %}}

{{% callout variant="caveat" title="Evidence Caveat: Simulated SOP Counts vs. Silicon-Measured Power" %}}
Many SNN studies report *estimated* energy based on synaptic-operation (SOP) counts rather than direct on-chip power measurements. Where energy numbers are estimated rather than measured on physical silicon, this guide flags them explicitly.
{{% /callout %}}

<!-- IMAGE PLACEHOLDER (Figure 1): End-to-End Event-Driven Co-Design vs. Clocked AFE/ADC Power Floor -->
```text
[IMAGE PLACEHOLDER — Figure 1: End-to-End Sensor-to-Actuator Power Budget]
Layout: Two-row horizontal pipeline comparison (16:9).
Top Row (Conventional Clocked Pipeline):
  [Sensor] -> [AFE + High-Rate ADC] -> [Frame Buffer / DRAM] -> [CPU/GPU/NPU] -> [Actuator / Radio]
  Highlight bar underneath showing AFE/ADC + DRAM data movement dominating total system energy.
Bottom Row (Co-Designed Neuromorphic Pipeline):
  [Event / Delta Sensor] -> [Async AER Packets] -> [In-Sensor / Spiking or AIMC Core] -> [Sparse Output]
  Annotation callout: "10-1,000x core compute savings only translate to system-wide wins when paired with sparse sensing and near-sensor encoding."
Suggested Caption: Architectural contrast showing why eliminating clock-driven framing and high-rate ADC conversion unlocks full-system energy efficiency.
Suggested Alt Text: Two-row pipeline diagram comparing a clocked frame-based sensor-ADC-DRAM-GPU stack against an asynchronous event-driven sensor-AER-neuromorphic stack.
```

### Hardware & Open-Ecosystem Landscape (Late 2026)

Compare specifications across documented commercial and academic chips in the [Neuromorphic Hardware Guide](/neuromorphic-computing/hardware/) and explore compilers, simulators, and toolchains in the [Neuromorphic Software Guide](/neuromorphic-computing/software/).

- **Commercial edge & event-vision silicon:**[^commercial2026][^christensen2022]
  - **[BrainChip Akida](/neuromorphic-computing/hardware/akida-brainchip/):** AKD1000 / AKD1500 in volume production for edge vision, audio, and anomaly workloads.
  - **[Innatera Pulsar](/neuromorphic-computing/hardware/pulsar-by-innatera/):** 28 nm hybrid SNN + CNN + RISC-V MCU (~400–600 µW), shipping off-the-shelf via DigiKey with the Talamo SDK as of late 2026.
  - **SynSense:** [Speck / Speck2f](/neuromorphic-computing/hardware/speck-synsense/), [Xylo Audio](/neuromorphic-computing/hardware/xylo-synsense/), [DYNAP-SE2](/neuromorphic-computing/hardware/dynap-se2-institute-of-neuroinformatics/), and Aeveon 1,000 fps multi-mode vision sensor.
  - **Analog edge cores & event sensors:** **POLYN Technology** (NASP / VibroSense analog cores), **Aspinity** (AML100 fully analogML chip), and **Prophesee-Sony** IMX636/IMX637 commercial event-vision sensors.
- **Research & brain-scale systems:**
  - **[Intel Loihi](/neuromorphic-computing/hardware/loihi-intel/) / [Loihi 2](/neuromorphic-computing/hardware/loihi-2-intel/)**[^davies2021] and **Intel Hala Point** (1,152 Loihi 2 chips, 1.15B neurons, 128B synapses, deployed at Sandia National Laboratories).
  - **Zhejiang University Darwin Monkey ("Wukong"):** 960 Darwin-III chips, >2B spiking neurons, unveiled Aug 2025.[^commercial2026]
  - **[SpiNNaker / SpiNNaker2](/neuromorphic-computing/hardware/spinnaker-2-university-of-dresden/) clusters:** Deployed across Sandia NERL Braunfels, Jülich, and UTSA.
  - **[BrainScaleS-2](/neuromorphic-computing/hardware/brainscales-2-universitat-heidelberg/):** Heidelberg/EBRAINS mixed-signal analog platform running at ~1,000x biological real time.
  - **[IBM TrueNorth](/neuromorphic-computing/hardware/truenorth-ibm/) / [NorthPole](/neuromorphic-computing/hardware/northpole-ibm/):** Foundational digital spiking and non-spiking near-memory inference architectures.

### Maturity Signals & Open-License Reference Policy

Maturity badges appear in both the interactive matrix and every vertical header strip:

- {{< maturity tier="deployed" >}} Commercial or clinical deployment, flight test, or hardware-validated field pilot.
- {{< maturity tier="proto" >}} Active applied research with working hardware or standardized dataset prototypes.
- {{< maturity tier="early" >}} Early-stage, simulated, or conceptual research.

Mixed ratings (such as {{< maturity tier="deployed-proto" compact="true" >}} or {{< maturity tier="proto-early" compact="true" >}}) indicate verticals that span shipping edge sub-applications alongside still-conceptual frontiers.

{{% callout variant="info" title="Verified Permissive Open-License Reference Policy" %}}
Every academic paper cited in [Selected References](#references) carries a verified permissive open license (`CC BY 4.0`, `CC0 1.0`, or `U.S. Government Work / Public Domain`) guaranteeing downstream reuse, adaptation, and redistribution rights. Closed-copyright papers, `arXiv` default non-exclusive preprints, and `NC`/`ND`-restricted works are excluded. Non-academic public records (research grants, government solicitations, and vendor disclosures) are explicitly labeled by source type.
{{% /callout %}}

## Interactive Application Matrix: All 24 Verticals at a Glance {#summary-table}

Use keyword search, maturity pills, and domain-cluster filters below to narrow all 24 verticals, compare their most mature pilots against earliest-stage frontiers, and jump straight into any section.

<!-- IMAGE PLACEHOLDER (Figure 2): 24-Vertical Neuromorphic Applications Landscape -->
```text
[IMAGE PLACEHOLDER — Figure 2: Latency x Power Envelope x Maturity Map (All 24 Verticals)]
Layout: Clean 2D quadrant scatter schematic (16:9), dark & light mode legible.
X-axis (log scale): Target Latency — Sub-ns (Photonics) | µs-ms (Control/Sensing/HEP) | Real-Time (Audio/BCI) | Accelerated / Offline (Brain-Scale & Science).
Y-axis (log scale): System Power Envelope — µW (Implants/Analog KWS) | mW (Wearables/Edge Cameras) | W (Drones/ADAS/SatCom) | kW (HPC/Connectomics).
Plot Points: 24 numbered bubbles colored by the 6 thematic clusters, with solid border = Pilot/Deployed, dashed = Prototype, dotted = Early/Conceptual.
Suggested Caption: Positioning all 24 application verticals across operational latency and power envelopes reveals why edge sensing, implants, and ultrafast physics cluster in distinct hardware niches.
Suggested Alt Text: 2D scatter map plotting 24 neuromorphic application verticals by target latency on the horizontal axis and power envelope on the vertical axis, grouped into six thematic domain clusters.
```

{{% application-explorer %}}

| # | Vertical | Cluster | Maturity | Most Mature Sub-Applications | Earliest-Stage Frontiers |
|---|---|---|---|---|---|
| 1 | **[Novel & Event Sensing](#event-based-sensing)** | Sensing & Consumer Edge | {{< maturity tier="deployed-proto" compact="true" >}} | Commercial event cameras (IMX636/637, DVXplorer, Aeveon), **SpELL** eye tracking on Speck, **Event2Audio** | Antibody-functionalized bio-olfaction |
| 2 | **[Audio, Speech & NLP](#audio-speech-nlp)** | Sensing & Consumer Edge | {{< maturity tier="deployed-proto" compact="true" >}} | Micropower KWS/VAD (Xylo, Pulsar, Akida, AML100), Loihi 2 audio denoising (N-DNS) | General spiking NLP (sentiment, reasoning, generation) |
| 3 | **[High-Speed Imaging, Hearables & HCI](#imaging-hearables-hci)** | Sensing & Consumer Edge | {{< maturity tier="deployed-proto" compact="true" >}} | Shipping Sony-Prophesee industrial/sports cameras, sub-mW hearable silicon, Loihi & SpiNNaker ASL | Commercial smart-eyewear eye tracking (Prophesee-Tobii), microexpression HCI |
| 4 | **[Consumer Electronics & IoT](#consumer-iot)** | Sensing & Consumer Edge | {{< maturity tier="deployed-proto" compact="true" >}} | Commercial wake-word/audio/edge-anomaly silicon (Pulsar, Xylo, Akida, AML100) | Always-on multi-modal personal edge agents |
| 5 | **[Neuromorphic Photonics](#neuromorphic-photonics)** | Sensing & Consumer Edge | {{< maturity tier="proto" compact="true" >}} | 10,080 km fiber nonlinearity compensation, all-optical packet-header RC, 60 ns RF-photonic processors | Commercial all-optical telecom transceivers |
| 6 | **[Medicine & Healthcare](#medicine-healthcare)** | Biomedical & Healthcare | {{< maturity tier="proto" compact="true" >}} | DYNAP-SE HFO & chirp silicon prototypes, Tiny dLIF & BioSpike-Net benchmarks, cv-OECT cardiac arrays | Implanted neuromorphic CL-DBS/seizure chips, psychiatric forecasting, drug-discovery simulation |
| 7 | **[Robotics](#robotics)** | Autonomy & Mobility | {{< maturity tier="deployed-proto" compact="true" >}} | Loihi peg-in-hole RL & wheelchair-arm online control, ROLLS DVS mobile navigation | Large-scale autonomous swarm coordination |
| 8 | **[Space & Aerospace](#space-aerospace)** | Autonomy & Mobility | {{< maturity tier="deployed-proto" compact="true" >}} | Experimental ISS event-camera flight (**Falcon Neuro**, 2022–2024), ground SSA (**EBSSA**), Loihi 2 SatCom benchmarking | Operational orbital debris constellations (**AstrAware**), deep-space rad-hard neuromorphic chips |
| 9 | **[Automotive & AV](#automotive-av)** | Autonomy & Mobility | {{< maturity tier="deployed-proto" compact="true" >}} | Event-based DMS (**Spiking-DD**), POLYN VibroSense engineering TPMS pilot (2026) | ISO 26262-certified primary autonomous driving control stacks |
| 10 | **[Maritime & Underwater](#maritime-underwater)** | Autonomy & Mobility | {{< maturity tier="proto" compact="true" >}} | Event-camera underwater optical ISAC (**U-OISAC**) | Deep-sea bio-inspired multimodal AUV autonomy |
| 11 | **[Industrial & Manufacturing](#industrial-manufacturing)** | Industrial, Grid & Environment | {{< maturity tier="deployed-proto" compact="true" >}} | Vibration predictive maintenance (DYNAP-SE, Pulsar, AML100), CNI defect inspection, spiking ICS defense | Fully autonomous closed-loop smart-factory self-tuning |
| 12 | **[Energy & Smart Grids](#energy-smart-grids)** | Industrial, Grid & Environment | {{< maturity tier="proto" compact="true" >}} | Microgrid neuromorphic semantic communication, spiking immune smart-grid cyber protection | Utility-certified field-deployed neuromorphic protection relays |
| 13 | **[Logistics & Telecom](#logistics-telecom)** | Industrial, Grid & Environment | {{< maturity tier="proto-early" compact="true" >}} | NeuHH p-hub routing, Lead Federated Neuromorphic Learning, SpikeHERO optical-electrical SNNs, event WSNs | Mainstream 6G semantic wireless infrastructure |
| 14 | **[Smart Cities](#smart-cities)** | Industrial, Grid & Environment | {{< maturity tier="proto-early" compact="true" >}} | 24/7 event-based traffic monitoring (**MEVDT**, **eTraM**) | Verified city-scale neuromorphic cognitive deployments |
| 15 | **[Geosciences, SHM & Ecology](#geosciences-ecology)** | Industrial, Grid & Environment | {{< maturity tier="proto" compact="true" >}} | Stereo DVS insect segmentation (**DVS-StereoInsect**), Loihi SHM vibration nodes, DAS seismic SNNs | Global autonomous geophysical/environmental neuromorphic arrays |
| 16 | **[Agriculture & Environment](#agriculture-environmental)** | Industrial, Grid & Environment | {{< maturity tier="proto-early" compact="true" >}} | Electronic-nose crop/food-quality assessment | Production smart-farming sensor networks (explicitly early per field reviews) |
| 17 | **[Defense & Cybersecurity](#defense-cybersecurity)** | Security, Hazard & Finance | {{< maturity tier="proto" compact="true" >}} | Lifelong-learning SNN IDS (UNSW-NB15), **EvAn** event anomaly detection, hybrid Akida video lab test | 10,000+ agent swarm warfare, Neuromorphic Cyber-Twins |
| 18 | **[Hardware Security](#hardware-security)** | Security, Hazard & Finance | {{< maturity tier="proto-early" compact="true" >}} | Diffusive-memristor TRNGs, hardware-verified DVS SNN adversarial attacks, SCANN side-channel & fault analysis | Hardened edge defenses against sponge attacks & SNN Trojans |
| 19 | **[Nuclear & Hazard Detection](#nuclear-radiation)** | Security, Hazard & Finance | {{< maturity tier="proto" compact="true" >}} | ORNL embedded radiation SNN program (**PD3Ra**), memristor LCA isotope detectors | Wide-area urban/border autonomous radiological sensor grids |
| 20 | **[Finance & BFSI](#finance-bfsi)** | Security, Hazard & Finance | {{< maturity tier="proto-early" compact="true" >}} | Benchmarked explainable SNN fraud detection (CSNPC/RHOSS on BAF) | Live HFT deployment, PoSN blockchain consensus |
| 21 | **[Neuroscience & Connectomics](#neuroscience-connectomics)** | Science, Math & Brain-Scale | {{< maturity tier="deployed-proto" compact="true" >}} | BrainScaleS-2 accelerated plasticity (1,000x), *Drosophila* **FlyWire** connectome on 12 Loihi 2 chips | Whole-mammalian functional emulation (Hala Point, Darwin Monkey) |
| 22 | **[Non-Cognitive Math & Science](#non-cognitive-science)** | Science, Math & Brain-Scale | {{< maturity tier="proto" compact="true" >}} | Loihi 2 FEM/PDE solvers (*Nat. Mach. Intell.*, 2025), QUBO & memristor/ferroelectric annealers | Multiphysics HPC replacement, learned spiking PDE foundation models |
| 23 | **[Large-Scale AI & HPC](#large-scale-ai-hpc)** | Science, Math & Brain-Scale | {{< maturity tier="proto-early" compact="true" >}} | LHC trigger benchmarks (MP-AIMC & ORNL smart-pixel SNN filters) | Neuromorphic LLM inference (Loihi 2, N-MDLM), green AI data-center integration, climate modeling |
| 24 | **[Radio Astronomy & Quantum](#radio-astronomy-quantum)** | Science, Math & Brain-Scale | {{< maturity tier="proto-early" compact="true" >}} | SNN RFI flagging on **Xylo** (100 mW), **SND** FRB pipelines, circuit-QED quantum reservoirs, 2D quantum AIMC | Cryogenic superconducting Josephson neuromorphic qubit controllers |

{{% /application-explorer %}}

---

## Part I: Sensing, Audio & Consumer Edge Platforms {#part-sensing-edge}

These five verticals represent the closest commercial entry points for neuromorphic engineering: asynchronous sensors eliminate redundant data capture at the physical transducer, while sub-milliwatt edge chips deliver always-on audio, vision, and optical processing directly on device.

<!-- IMAGE PLACEHOLDER (Figure 3): Event Vision, Micropower Cochleas & Photonic Equalization -->
```text
[IMAGE PLACEHOLDER — Figure 3: Part I — Sensing, Audio & Ultrafast Optical Signal Processing]
Layout: Three-panel technical strip (16:9).
Panel A (Event Vision / DVS): Asynchronous polarity spikes (+1/-1) tracking fast motion with >120 dB HDR and zero motion blur, feeding SpELL eye-tracking & Event2Audio laser-vibration recovery.
Panel B (Micropower Audio): Streamable Mel-to-spike encoder feeding 64K-68K parameter SNN / Xylo / Pulsar / AML100 core (<500 µW) for always-on KWS and VAD without cloud streaming.
Panel C (Neuromorphic Photonics): WDM silicon photonic waveguides performing sub-nanosecond analog optical equalization over 10,080 km fiber and 60 ns RF-photonic modulation classification.
Suggested Caption: Change-driven vision and audio transducers remove bottlenecks at the microwatt edge, while optical neuromorphics target the opposite extreme: multi-GHz, sub-nanosecond links.
Suggested Alt Text: Three-panel diagram illustrating event-based vision spikes, microwatt keyword spotting audio silicon, and silicon photonic optical fiber equalization.
```

### 1. Novel & Event-Based Sensing (Cross-Cutting Enabling Technology) {#event-based-sensing}

{{< vertical-meta maturity="deployed-proto" cluster="Sensing & Consumer Edge" drivers="Eliminates redundant frame acquisition and ADC bottlenecks at the sensor; >120 dB dynamic range and microsecond timing" substrates="DVS / DAVIS Event Vision; Silicon Cochlea; Chemosensors / EGOFET" guides="Speck|/neuromorphic-computing/hardware/speck-synsense/;Data Tools|/neuromorphic-computing/software/data-tools/" >}}

Neuromorphic *sensors* output sparse, asynchronous event streams natively, preventing the ADC/frame-acquisition bottleneck before computing even begins.[^tayarani2021]

#### 1.1 Event-Based / Neuromorphic Vision (DVS, DAVIS)

{{< maturity tier="deployed-proto" compact="true" >}}

- **Core operating principle:** Independent asynchronous pixels fire events only when log-intensity changes exceed a threshold, delivering microsecond temporal resolution, >120 dB dynamic range, no motion blur, and sparse bandwidth.[^cazzato2024][^cimarelli2025]
- **Commercial silicon:** Beyond early iniVation DVXplorer units, stacked **Prophesee-Sony IMX636/IMX637** sensors ship in mainstream industrial cameras and **SynSense Aeveon** delivers native 1,000 fps multi-mode neuromorphic imaging.[^commercial2026]
- **Optical vibration audio & speech recovery (Event2Audio):** Event cameras capturing laser-illuminated surface micro-vibrations recover intelligible multi-source audio and speech near real time without microphones, eliminating acoustic echo and enabling noisy or underwater sensing.[^cai2025event2audio]
- **Human-centered analysis & 3D reconstruction:** Dedicated open-access reviews cover event-based face, gaze, gesture, and body analysis[^adra2025] alongside Event-NeRF and Event 3D Gaussian Splatting pipelines.

#### 1.2 Integrated Wearable Eye & Pupil Tracking

{{< maturity tier="proto" compact="true" >}}

- **Fully spiking neuromorphic eye tracking (SpELL):** **SpELL** (*fully Spiking Eye-tracking at Low Latency*) pairs an event-throughput preprocessor with a hardware-compatible SNN for direct pupil-center regression. It achieves **2.83 px mean error** off-chip across the Angelopoulos, Ini-30, and 3ET+ benchmarks (<4.5 px at 128×128 resolution) and demonstrates deployment directly on the **[SynSense SPECK](/neuromorphic-computing/hardware/speck-synsense/)** neuromorphic vision processor.[^simpsi2026spell]

#### 1.3 Olfactory Sensing / "Electronic Nose"

{{< maturity tier="proto" compact="true" >}}

- **Biomimetic SNN electronic noses:** Three-layer biomimetic SNNs paired with commercial metal-oxide gas sensor arrays estimate mixed-gas concentrations rapidly with lower error and less training data than random-forest baselines.[^xue2024enose]
- **Drift-resilient olfaction:** Neuromorphic machine-olfaction frameworks address turbulent plume dynamics, temporal spike coding, and chemosensor drift across repeated exposures.[^dennler2025olfaction]
- **Biosensor & diagnostics crossover:** Organic electrochemical / EGOFET chemosensors functionalized with antibodies target point-of-care detection of clinical markers (such as procalcitonin and salivary C-reactive protein), bridging neuromorphic olfaction and medical diagnostics.

### 2. Audio, Speech & Natural Language Processing {#audio-speech-nlp}

{{< vertical-meta maturity="deployed-proto" cluster="Sensing & Consumer Edge" drivers="Sub-mW always-on wake word, local privacy-preserving voice UI, low-latency denoising" substrates="Digital SNN; AnalogML; Hybrid SNN + MCU" guides="Xylo|/neuromorphic-computing/hardware/xylo-synsense/;Pulsar|/neuromorphic-computing/hardware/pulsar-by-innatera/;Akida|/neuromorphic-computing/hardware/akida-brainchip/;Loihi 2|/neuromorphic-computing/hardware/loihi-2-intel/" >}}

*(Algorithms and benchmarks are mapped below; consumer device form factors are covered in [Section 4](#consumer-iot) and assistive hearables in [Section 3.2](#imaging-hearables-hci).)*

#### 2.1 Speech Recognition & Always-On Keyword Spotting

{{< maturity tier="deployed-proto" compact="true" >}}

- **Lightweight delay-learned spiking KWS:** Convolutional SNNs combining streamable Mel-to-Spike encoding with learnable synaptic delays achieve **94.37% (GSC-V1)**, **92.87% (GSC-V2)**, and **99.10% (Heidelberg Digits)** using only **64K–68K parameters**.[^li2026kws]
- **Sub-microwatt clock- and power-gated KWS:** Spike-driven clock- and power-gated SNN classifiers target always-on sub-microwatt IoT keyword spotting and wake-up.[^chundi2021kws]
- **Commercial edge audio silicon:** Shipping ultra-low-power chips (**[SynSense Xylo Audio 2](/neuromorphic-computing/hardware/xylo-synsense/)**, **[Innatera Pulsar](/neuromorphic-computing/hardware/pulsar-by-innatera/)** (~500 µW), **Aspinity AML100** (<20 µA), and **[BrainChip Akida](/neuromorphic-computing/hardware/akida-brainchip/)**) target always-on wake-word detection and voice activity detection (VAD) without background cloud recording.[^commercial2026]

#### 2.2 Real-Time Speech Enhancement & Noise Suppression

{{< maturity tier="proto" compact="true" >}}

- **Intel Neuromorphic DNS Challenge (N-DNS):** Benchmarked real-time, low-latency spiking audio denoisers on **[Intel Loihi 2](/neuromorphic-computing/hardware/loihi-2-intel/)** research silicon, demonstrating competitive speech enhancement at a fraction of conventional compute energy and informing next-generation hearable DSP architectures.[^timcheck2023]

#### 2.3 Music Recognition & General Sound Classification

{{< maturity tier="proto" compact="true" >}}

- Spiking models applied to acoustic scene classification, environmental sound monitoring, speaker recognition, and music classification.

#### 2.4 Natural Language Processing

{{< maturity tier="early" compact="true" >}}

- Early-stage spiking demonstrations in sentiment analysis, document classification, and sequence modeling (including 2D-memristor in-sensor reservoir computing for language learning), substantially less mature than edge audio processing and distinct from the LLM-on-neuromorphic frontier in [Section 23.1](#large-scale-ai-hpc).

### 3. Commercial High-Speed Imaging, Hearables & Assistive HCI {#imaging-hearables-hci}

{{< vertical-meta maturity="deployed-proto" cluster="Sensing & Consumer Edge" drivers="Blur-free high-speed metrology, all-day earbud power budgets, low-latency assistive HCI" substrates="Stacked Event Sensors; Sub-mW Edge Audio Silicon; Digital SNN" guides="Loihi|/neuromorphic-computing/hardware/loihi-intel/;SpiNNaker2|/neuromorphic-computing/hardware/spinnaker-2-university-of-dresden/" >}}

#### 3.1 Industrial Machine Vision, Sports Analytics & Computational Photography

{{< maturity tier="deployed-proto" compact="true" >}}

- **Commercial event cameras:** Stacked **Prophesee-Sony IMX636/IMX637** sensors ship in industrial camera lines (IDS Imaging uEye EVS, Lucid Vision Labs Triton) targeting high-speed vibration analysis, manufacturing metrology, and **sports performance motion capture** without motion blur.[^commercial2026]
- **Hybrid frame+event deblurring & 3D reconstruction:** Fusing event streams with RGB frames unlocks extreme motion deblurring, high-frame-rate interpolation, Event-NeRF, and Event 3D Gaussian Splatting.

#### 3.2 Always-On Hearables & Assistive Audio

{{< maturity tier="deployed-proto" compact="true" >}}

- Distinct from surgical cochlear implants ([Section 6.4](#medicine-healthcare)), **hearing aids, TWS earbuds, and communication headsets** apply sub-milliwatt neuromorphic processors (**[Innatera Pulsar](/neuromorphic-computing/hardware/pulsar-by-innatera/)**, **[SynSense Xylo](/neuromorphic-computing/hardware/xylo-synsense/)**, **[BrainChip Akida](/neuromorphic-computing/hardware/akida-brainchip/)**)[^commercial2026] and spiking denoising architectures ([Section 2.2](#audio-speech-nlp))[^timcheck2023] to all-day personalized speech enhancement and ambient awareness.

#### 3.3 Smart Eyewear, Affective Computing & Assistive HCI

{{< maturity tier="proto" compact="true" >}}

- **Commercial smart-glasses eye tracking:** Building on Speck neuromorphic eye-tracking prototypes (**SpELL**, [Section 1.2](#event-based-sensing)),[^simpsi2026spell] **Prophesee and Tobii** partnered (May 2025) to commercialize ultra-low-power event-based eye tracking for compact smart eyewear.[^commercial2026]
- **Facial microexpression analysis:** Event cameras capture millisecond facial microexpressions missed by 30–60 fps video.[^adra2025]
- **Static ASL recognition on Intel Loihi:** SNNs on **[Intel Loihi](/neuromorphic-computing/hardware/loihi-intel/)** achieve **99.30% (Alphabet)** and **99.03% (Digits)** accuracy at **20.64x lower power** (4.10x lower energy) than an Intel Neural Compute Stick 2.[^mohammadi2022asl]
- **Event-based ASL on SpiNNaker:** Spiking visual-attention ASL models run on **SpiNNaker** at **0.565 mW and 3 ms latency**.[^liskova2026asl]

### 4. Consumer Electronics, Wearables & IoT {#consumer-iot}

{{< vertical-meta maturity="deployed-proto" cluster="Sensing & Consumer Edge" drivers="On-device privacy, multi-day battery life, zero cloud round-trip latency" substrates="Hybrid SNN + MCU; AnalogML; Event Vision; Organic OECT" guides="Pulsar|/neuromorphic-computing/hardware/pulsar-by-innatera/;Xylo|/neuromorphic-computing/hardware/xylo-synsense/;Akida|/neuromorphic-computing/hardware/akida-brainchip/" >}}

- **Smart speakers, appliances & voice IoT:** Shipping sub-milliwatt edge silicon (**[Innatera Pulsar](/neuromorphic-computing/hardware/pulsar-by-innatera/)**, **[SynSense Xylo](/neuromorphic-computing/hardware/xylo-synsense/)**, **[BrainChip Akida](/neuromorphic-computing/hardware/akida-brainchip/)**, **Aspinity AML100**) and clock/power-gated spiking classifiers power always-on wake-word detection, VAD, and glass-break/anomaly alerts locally without continuous cloud streaming (see [Section 2](#audio-speech-nlp) for audio benchmarks and [Section 3.2](#imaging-hearables-hci) for hearables).[^chundi2021kws][^timcheck2023][^commercial2026]
- **Health wearables:** Event-driven ECG/PPG arrhythmia sensing (**BioSpike-Net**) and skin-conformable OECT patches ([Section 6.5](#medicine-healthcare)).[^ding2026][^wang2023]
- **AR/VR smart glasses:** Fully spiking event-based eye tracking on Speck (**SpELL**, [Section 1.2](#event-based-sensing))[^simpsi2026spell] and commercial Prophesee-Tobii event eye tracking ([Section 3.3](#imaging-hearables-hci)).[^commercial2026]
- **Smart home & IoT surveillance:** Always-on local event-based anomaly detection without continuous video streaming or cloud round-trips.

### 5. Neuromorphic Photonics & Ultrafast Optical Signal Processing {#neuromorphic-photonics}

{{< vertical-meta maturity="proto" cluster="Sensing & Consumer Edge" drivers="Sub-nanosecond optical latency, multi-tens-of-GHz bandwidth, avoiding O-E-O bottlenecks" substrates="Silicon Photonics; Photonic Reservoir Computing; RF-Photonic DNN" >}}

{{% callout variant="boundary" title="Architectural Boundary: Optical Neuromorphic Hardware" %}}
Photonic neuromorphic architectures use light rather than electrons to achieve **sub-nanosecond latency**, **multi-tens-of-GHz modulation bandwidth**, and ultrafast parallel linear/nonlinear operations, making them architecturally distinct from electronic spiking neural networks.[^elsrouji2022]
{{% /callout %}}

- **Long-haul optical fiber nonlinearity compensation:** CMOS-compatible wavelength-division-multiplexed silicon photonic-electronic neural networks equalize nonlinear fiber distortions over a **10,080 km** submarine transmission link in the analog optical domain.[^huang2021fiber]
- **Hybrid optical-electrical 6G fiber chips:** EU **SpikeHERO** (launched Oct 2025) extends optical-electrical SNN equalization toward real-time telecom fiber monitoring ([Section 13.2](#logistics-telecom)).[^eu2025spikehero]
- **All-optical packet networking:** Integrated photonic reservoir computers with all-optical readout demonstrate 3-bit optical packet-header recognition and high-speed nonlinear optical logic without O-E-O bottlenecks.[^ma2023photonic]
- **Wideband RF photonics:** Analog RF-photonic deep-learning processors achieve **60 ns layer latency** for wideband wireless modulation classification.[^rfphotonic2025]

---

## Part II: Biomedical & Healthcare Systems {#part-biomedical}

Biological neural, cardiac, and tactile signals are inherently sparse, temporal, noisy, and constrained by extreme thermal and battery budgets inside wearables and implants, making biomedical bioelectronics one of the richest applied frontiers for neuromorphic engineering.

<!-- IMAGE PLACEHOLDER (Figure 4): Closed-Loop Neuromorphic Bioelectronics & Sensory Restoration -->
```text
[IMAGE PLACEHOLDER — Figure 4: Part II — Closed-Loop Neuromorphic Bioelectronics & Prosthetics]
Layout: Circular closed-loop schematic centered on human biosignals (16:9).
Left (Sparse Biosensing): Scalp EEG / iEEG, STN LFP (13-35 Hz beta), ECG/PPG waveforms, multi-electrode neural spikes, and tactile/thermal e-skin receptors.
Top (Low-Power Edge Processing): Time-domain dLIF / DYNAP-SE silicon, OxRAM/LCA Sparse Sorter, AER pulse compression (200-50,000x spike-selective), and flexible cv-OECT cardiac reservoir arrays.
Right (Closed-Loop Action): Adaptive neurostimulation (epilepsy / CL-DBS), bionic prosthetic grip & artificial nociception, retinal/cochlear spike encoding.
Bottom Callout Strip: Flag clearly where systems remain in lab/preclinical silicon (amber) vs. deployed conventional non-neuromorphic implants (emerald).
Suggested Caption: Closed-loop biomedical systems exploit native spike-domain encoding to shrink inference and wireless telemetry power inside wearable and implantable envelopes.
Suggested Alt Text: Circular diagram showing EEG, LFP, ECG, neural spike, and tactile inputs flowing through neuromorphic SNN and OECT processors to closed-loop stimulation and prosthetic actuators.
```

### 6. Medicine & Healthcare {#medicine-healthcare}

{{< vertical-meta maturity="proto" cluster="Biomedical & Healthcare" drivers="Implantable thermal limits, µJ inference, massive wireless neural-telemetry compression" substrates="Mixed-Signal Analog SNN; Digital SNN; OxRAM/RRAM; Organic OECT" guides="DYNAP-SE2|/neuromorphic-computing/hardware/dynap-se2-institute-of-neuroinformatics/;Loihi 2|/neuromorphic-computing/hardware/loihi-2-intel/" >}}

Medicine is arguably the richest applied domain for neuromorphic engineering because biological neural and cardiac signals are inherently sparse, temporal, noisy, and subject to extreme implantable or wearable power and thermal budgets.

{{% callout variant="caveat" title="Clinical vs. Neuromorphic-Silicon Maturity" %}}
While *conventional* cochlear implants, retinal prostheses, and responsive neurostimulators are clinically deployed, *neuromorphic-silicon* medical systems remain largely in preclinical, lab-hardware, or retrospective-dataset validation.
{{% /callout %}}

| System / Benchmark | Signal & Task | Key Reported Metric | Platform / Substrate | Verification Scope |
|---|---|---|---|---|
| **Tiny dLIF**[^herbozo2025dlif] | Time-domain EEG/iEEG seizure detection | 81.0% & 91.0% AUROC; 75.1% cross-age; <300K params (1.5 MB) | Dendritic LIF SNN | 4 U.S. & European cohorts (adult/pediatric) |
| **Chirp SNN**[^davidhi2026] | Ictal chirp detection in human iEEG | 100% sensitivity, 1 false alarm (0.021/hr), **34 neurons** | DYNAP-SE1 (mixed-signal) | Retrospective: 1 patient (48 hr / 40 seizures) |
| **NSS + AER Telemetry**[^mohan2025][^melot2025] | Tetrode spike sorting & wireless compression | 0.25 ms sorting; **200–50,000x** spike-selective compression | Loihi 2 / AER pulse coding | 10K simulated / 384 real neural channels |
| **QB SoftHand**[^wang2025softhand] | Multimodal tactile, stretch & thermal touch | **97.14%** (37 object-pose) / **99.50%** (14 objects) | Spiking neural classifier | Physical soft anthropomorphic hand |
| **BioSpike-Net**[^ding2026] | ECG arrhythmia & PPG AFib classification | 97.6 ± 0.3% acc (MIT-BIH); 0.982 ROC-AUC; **6.4 µJ est.** | Event-driven SNN | Estimated energy (~27x below Transformer) |
| **cv-OECT Array**[^wang2023] | Real-time cardiac arrhythmia diagnosis | 156×5 reconfigurable array; 10-bit non-volatile synapses | Organic reservoir computing | Non-spiking flexible bioelectronic hardware |

#### 6.1 Epilepsy: Seizure Detection & Prediction

{{< maturity tier="proto" compact="true" >}}

One of the most extensively benchmarked biomedical SNN applications.

- **Deep spiking ConvLSTM & liquid-neuron EEG:** Deep spiking ConvLSTM architectures benchmarked across CHB-MIT, Freiburg, and EPILEPSIAE datasets demonstrate competitive sensitivity at significantly reduced synaptic operation counts.[^yang2023]
- **FPTT liquid-neuron networks:** Biologically plausible liquid-neuron networks trained with forward propagation through time (FPTT) achieve µJ-scale estimated inference energy across multi-continent scalp EEG cohorts.[^herbozo2024apl]
- **Compact time-domain dendritic SNNs (Tiny dLIF):** Dendritic leaky integrate-and-fire SNNs operating directly on time-domain EEG/iEEG without STFT preprocessing (<300K parameters, 1.5 MB footprint) generalize across four U.S. and European adult and pediatric cohorts (81.0% and 91.0% AUROC; 75.1% cross-age adult-to-child generalization), targeting implantable and wearable edge electroceuticals.[^herbozo2025dlif]
- **High-frequency oscillation (HFO) detection:** Real-time epileptic HFO detection implemented directly on mixed-signal **DYNAP-SE** hardware validated on human intracranial EEG as an epileptogenic-zone biomarker.[^sharifshazileh2021]
- **Chirp-pattern detection:** Real-time detection of ictal "chirp" signatures in human iEEG using only 34 spiking neurons on **DYNAP-SE1**, achieving 100% sensitivity with 1 false alarm (0.021/hr). *Caveat:* validated retrospectively on 48 hours / 40 seizures from a single patient.[^davidhi2026]
- **Long-term risk forecasting & short-term onset warning:** Germany's DFG-funded **NESPreS** (*Neuromorphic Epileptic Seizure Prediction System*, BrainLinks-BrainTools / University Medical Center Freiburg) co-develops mixed-signal brain-on-chip hardware and SNN software for continuous wearable/implantable seizure-risk forecasting and onset alerting, targeting clinical validation.[^dfg537857806]
- **Clinical rationale:** Epilepsy affects ~1% of the global population, with 30–40% of cases refractory to pharmacotherapy, motivating ultra-low-power closed-loop neurostimulation outside hospital settings.

#### 6.2 Parkinson's Disease & Movement Disorders: Closed-Loop Deep Brain Stimulation

{{< maturity tier="proto" compact="true" >}}

- **Closed-loop DBS (CL-DBS):** Replaces continuous open-loop stimulation with adaptive stimulation modulated in real time by local field potential (LFP) biomarkers, particularly beta-band (13–35 Hz) oscillations in the subthalamic nucleus (STN), where conventional DSP/AI compute exceeds implantable power budgets.[^levi2018][^pawlak2025]
- **In-vivo organic neuromorphic biointerfaces:** Bio-compatible organic electrochemical transistor (OECT) arrays demonstrate real-time *in-vivo* mapping of evoked striatal dopamine release.[^xie2020oect]
- **Aptamer-mediated OECT artificial synapses:** Explore local neuromorphic modulation of biochemical signaling for closed-loop bioelectronics.[^ding2025oect]
- **Broader neurological/psychiatric DBS:** Conventional DBS is FDA-approved for essential tremor, Parkinson's disease, dystonia, and epilepsy, and investigated for depression, Tourette syndrome, addiction, and OCD; neuromorphic controllers are researched as the ultra-low-power adaptive control layer for next-generation devices.

#### 6.3 Brain-Machine Interfaces (BMI/BCI) & Neural Signal Processing

{{< maturity tier="proto" compact="true" >}}

- **OxRAM/RRAM in-memory spike sorting:** Real-time unsupervised spike sorting using spiking neural networks with oxide-based resistive RAM (OxRAM) synapses enables low-latency, ultra-low-power multi-electrode processing directly inside implantable BCIs.[^werner2016]
- **Online sparse-coding spike sorting (NSS):** The **Neuromorphic Sparse Sorter (NSS)** applies two-layer Locally Competitive Algorithm (LCA) sparse coding to sort noisy, drifting tetrode waveforms online in **0.25 ms per inference** using multi-bit spikes suited to [Loihi 2](/neuromorphic-computing/hardware/loihi-2-intel/).[^melot2025]
- **Compressive neuromorphic telemetry:** At the wireless telemetry bottleneck, AER-inspired ON/OFF pulse compression achieves **15–265x general compression** and **200–50,000x spike-selective compression** per channel (>90% spike-detection accuracy up to 10K simulated / 384 real channels),[^mohan2025] complemented by event-based SerDes telemetry networks for distributed implants.[^russo2026]
- **Closed-loop motor decoding & bidirectional BMIs:** Multiscale fusion spiking neural networks (**MFSNN**) decode continuous invasive BCI neural signals under cross-day distribution shifts,[^song2025mfsnn] alongside bidirectional neuromorphic BMIs coupling biological neural spikes directly to silicon spiking hardware.[^boi2016]

#### 6.4 Neuroprosthetics & Sensory Restoration

##### Motor & Limb Prosthetics

{{< maturity tier="proto" compact="true" >}}

- Closed-loop neural/EMG decoding and biomimetic robotic prosthetic control.[^levi2018]

##### Tactile Sensing, Artificial Pain & Proprioception

{{< maturity tier="proto" compact="true" >}}

- **Hardware tactile afferent spiking networks:** Digital FPGA implementations of spiking networks modeling SA-I and FA-I primary tactile afferents interfaced with force sensors target real-time robotic and prosthetic touch encoding.[^saliminezhad2019]
- **Memristive artificial nociceptors & afferent nerves:** Diffusive-memristor artificial nociceptors capturing threshold, relaxation, allodynia, and hyperalgesia,[^yoon2018] and Mott-memristor artificial spiking afferent nerves for neurorobotics.[^zhang2020]
- **Multimodal tactile & proprioceptive soft hands:** Integrating dorsal finger stretch sensors (encoded via a biological muscle-spindle model) with 3D force and thermal receptors on a soft anthropomorphic hand (**QB SoftHand**) enables SNN classifiers to reach **97.14% accuracy** across 37 object-and-pose classes (99.50% on 14-class object recognition) and differentiate materials via dynamic thermal spiking neurons.[^wang2025softhand]
- **Burn & e-skin biomarker extensions:** Multimodal e-skins and implantable neuromorphic algorithms target continuous pulse, skin conductance, temperature, and biochemical monitoring under strict thermal and biocompatibility constraints.[^pawlak2025]

##### Cochlear Implants (Hearing Restoration)

{{< maturity tier="proto" compact="true" >}}

- Neuromorphic binaural auditory sensors and micropower spike-based CMOS/FPGA silicon cochleas encode sound directly via pulse-frequency modulation and interaural timing cues rather than conventional clocked FFT/DSP filter banks.[^fnins2022cochlea]

##### Retinal Implants (Vision Restoration)

{{< maturity tier="proto" compact="true" >}}

- **Biomimetic retinal spike encoding:** Retinal prostheses incorporate neural computation models to translate visual scenes into artificial spike trains aimed at restoring functional visual perception.[^fncel2022retina]
- Optoelectronic 2D/memristive in-sensor devices combining photoreception, memory, and spiking computation aim to improve visual-percept fidelity, complementing biological therapies (gene therapy, optogenetics).

#### 6.5 Cardiac Monitoring (ECG/PPG)

{{< maturity tier="proto" compact="true" >}}

- **BioSpike-Net (ECG + PPG event-driven SNN):** Combines a mechanoreceptor-inspired Sensory-Adaptive Spike Encoder (SASE), adaptive-threshold LIF neurons, lateral-inhibition spiking convolutions, and novelty-gated temporal attention. Achieved **97.6 ± 0.3% accuracy (95.8 ± 0.4% macro-F1)** on MIT-BIH 5-class arrhythmia classification and **0.982 ROC-AUC** on PPG atrial-fibrillation detection, requiring an **estimated 6.4 µJ per inference** (~27x below a Transformer baseline, mean activation density <0.10 spikes/neuron/step).[^ding2026]
- **Multimodal cv-OECT cardiac reservoir computing *(non-spiking organic reservoir-computing boundary)*:** Reconfigurable crystalline-amorphous vertical organic electrochemical transistors (**cv-OECTs**) operate either as volatile physiological receptors or as 10-bit non-volatile synapses; a calibrated **156x5 cv-OECT reservoir computing array** demonstrated real-time cardiac arrhythmia diagnosis in flexible, bio-compatible hardware.[^wang2023]
- **Stretchable OECT wearables:** Skin-conformable OECT arrays detect cardiac activation wavefronts for arrhythmia/fibrillation ablation guidance.[^fu2026]
- **Drift & AFE/ADC caveats:** Wearable cardiac SNN reviews highlight accuracy degradation on MIT-BIH under resistive-memory drift and the AFE/ADC power floor.[^mdpi2026cardiac][^mdpi2026biomed]

#### 6.6 Medical Imaging, Neuroimaging & Cancer Diagnosis

{{< maturity tier="proto" compact="true" >}}

- **Multimodal neuroimaging (MRI, fMRI, EEG, PET):** Spiking neural network frameworks, notably the brain-inspired **NeuCube** spatio-temporal architecture, fuse longitudinal MRI, fMRI, EEG, and PET streams for cognitive-state decoding and personalized dementia progression modeling.[^mdpi2025neuroimaging]
- **Medical-imaging cancer detection & point-of-care diagnostics:** Neuromorphic implant and biosensing reviews cover spike-domain real-time processing for diagnostics and closed-loop medical interfaces.[^pawlak2025] Multi-scale saliency-fusion SNNs converted from YOLO detectors have been evaluated for automated medical-image breast-cancer localization and classification.[^fu2022cancer] *(For living insect olfactory biosensors explored for breath cancer biomarkers, see the [Biohybrid / Wetware Sidebar](#biohybrid-sidebar) below.)*

#### 6.7 Mental Health & Psychiatric Applications

{{< maturity tier="early-proto" compact="true" >}}

- **Closed-loop symptom forecasting:** Early proposals target real-time prediction of mood fluctuations and anxiety states to guide adaptive neurostimulation or digital therapeutics.

{{% callout variant="taxonomy" title="Literature Audit Warning: 'Neuromorphic' in Psychiatry" %}}
Literature searches in psychiatry frequently return false positives where *"neuromorphic"* refers to **neuroanatomical brain morphology** (e.g., structural MRI cortical-thickness continua in Major Depressive Disorder) rather than neuromorphic computing hardware. Separate these strictly when building citation corpora.
{{% /callout %}}

#### 6.8 Drug Development & Disease Modeling

{{< maturity tier="early" compact="true" >}}

- Simulating aberrant network synchronization (e.g., ictal epileptiform oscillations or neurodegenerative synaptic loss) on brain-scale neuromorphic hardware as a rapid *in silico* assay for target discovery and therapeutic perturbation testing (overlapping with [Section 21](#neuroscience-connectomics) and the [Biohybrid / Wetware Sidebar](#biohybrid-sidebar)).

#### 6.9 Emerging & Frontier Medical Applications

{{< maturity tier="early" compact="true" >}}

- Adaptive respiratory pacing, flexible gut/enteric sensing, skin-to-skin haptic communication, telepresence surgical haptics, and speculative long-horizon topics (cognitive enhancement, brain-to-brain interfaces) explicitly categorized as conceptual/future work in biomedical reviews.

---

## Part III: Embodied Autonomy, Mobility & Extreme Environments {#part-autonomy-mobility}

Mobile robots, drones, spacecraft, vehicles, and underwater systems demand millisecond sensorimotor reaction loops under tight battery, thermal, radiation, or bandwidth envelopes where cloud offloading is impossible.

<!-- IMAGE PLACEHOLDER (Figure 5): Millisecond Sensorimotor Loops Under Extreme SWaP -->
```text
[IMAGE PLACEHOLDER — Figure 5: Part III — Embodied Autonomy & Extreme Environments]
Layout: Four-quadrant system diagram (16:9).
Q1 (Robotics): Force-torque peg-in-hole RL & adaptive wheelchair arm on Loihi + ROLLS DVS navigation.
Q2 (Space & Aerospace): ISS Falcon Neuro (DAVIS 240C), ground SSA (EBSSA), and Loihi 2 SatCom payload interference detection.
Q3 (Automotive & AV): Event-based DMS (Spiking-DD), spiking FMCW radar (KI-ASIC/SpiNNaker2), and POLYN VibroSense TPMS with an explicit ISO 26262 / SOTIF certification boundary callout.
Q4 (Maritime / Subsea): Underwater optical ISAC (U-OISAC) combining modulated LED links with event-camera turbidity sensing.
Suggested Caption: Extreme SWaP, harsh lighting, and GPS- or downlink-denied conditions drive neuromorphic pilots across robotic, orbital, automotive, and subsea autonomy.
Suggested Alt Text: Four-quadrant diagram depicting neuromorphic robotics, orbital spacecraft event tracking, automotive radar and DMS with safety certification boundary, and underwater optical sensing.
```

### 7. Robotics {#robotics}

{{< vertical-meta maturity="deployed-proto" cluster="Autonomy & Mobility" drivers="Millisecond sensorimotor loops, tight onboard payload/battery SWaP, online inertia adaptation" substrates="Digital SNN; Mixed-Signal Analog (ROLLS); Event Vision (DVS)" guides="Loihi|/neuromorphic-computing/hardware/loihi-intel/;ROLLS|/neuromorphic-computing/hardware/rolls-ini/;Nengo|/neuromorphic-computing/software/snn-frameworks/nengo/" >}}

Embodied intelligence is a natural home for neuromorphic hardware because biological sensorimotor loops demand millisecond reaction times under tight onboard weight and battery budgets.[^bartolozzi2022]

#### 7.1 Manipulation & Industrial Robotic Arms

{{< maturity tier="deployed-proto" compact="true" >}}

- **Force/torque insertion & domain-randomized RL on Loihi:** Spiking reinforcement-learning controllers trained with domain randomization solve force-torque-feedback robotic peg-in-hole insertion tasks with **[Intel Loihi](/neuromorphic-computing/hardware/loihi-intel/)** hardware in the loop, demonstrating robustness to real-world parameter uncertainty.[^amaya2023peg]
- **Online-learning assistive robotic arms:** Neuromorphic adaptive controllers deployed on **Intel Loihi** drive physical wheelchair-mounted robotic arms for activities of daily living while compensating online for unexpected payload inertia.[^ehrlich2022arm]
- **Multi-DOF inverse dynamics:** [Nengo](/neuromorphic-computing/software/snn-frameworks/nengo/)-based and REACH-inspired spiking inverse-dynamics controllers operate multi-DOF manipulators.[^dewolf2020][^dewolf2023loihi]

#### 7.2 Mobile Robot Locomotion, Localization & Bio-Inspired Robots

{{< maturity tier="proto" compact="true" >}}

- **Closed-loop analog navigation (ROLLS + DVS):** Mixed-signal analog/digital neuromorphic processors (**[ROLLS](/neuromorphic-computing/hardware/rolls-ini/)**) interfaced directly with a DVS camera execute real-time obstacle avoidance and target acquisition on autonomous mobile robots despite analog device mismatch.[^milde2017]
- **Spiking CPG locomotion:** Central pattern generators (CPGs) deployed on **SpiNNaker** and **Intel Loihi** boards control simulated lamprey swimming locomotion.[^angelidis2021]
- **Neuromorphic signal filtering:** Spike-domain filters process low-latency robot sensor streams.[^garciasebastian2022]

#### 7.3 Drones & UAVs: Vision and Flight Control

{{< maturity tier="proto" compact="true" >}}

One of the most active end-to-end robotics frontiers.

- **Event-based UAV perception & control:** Systematic reviews of event-camera UAV systems highlight microsecond visual odometry, agile obstacle avoidance, high-dynamic-range flight, and onboard spiking perception-to-control pipelines.[^akanbi2026uav]
- **Spiking optical flow:** Stateless convolutional SNNs estimate dense optical flow directly from event-camera streams using lightweight architectures (~1.2M parameters).[^cuadrado2023of]
- **Airborne beacon tracking & drone detection:** Event-based spiking optical-flow pipelines enable simultaneous optical beacon identification and tracking on simulated inspection drones,[^vonarnim2024uav] while magnocellular-inspired SNNs extract motion cues for low-latency drone detection.[^zheng2025drone]

#### 7.4 Underwater & Maritime Robotics

{{< maturity tier="proto" compact="true" >}}

- **Underwater optical ISAC (U-OISAC):** Experimental systems pair modulated LED transmitters with an event-camera receiver on underwater vehicles, recovering high-speed optical wireless data while exploiting negative-event counts to sense water turbidity without dedicated turbidity probes.[^fang2026uoisac]
- **Bio-inspired multimodal AUV sensing:** Event-driven sensor fusion (combining visual, acoustic, flow, and magnetic cues) targets long-endurance deep-sea exploration and subsea cable/pipeline inspection in turbid, GPS-denied environments.

#### 7.5 Legged, Multi-Tasking & Swarm Robotics

{{< maturity tier="proto-early" compact="true" >}}

- Decentralized reward-modulated SNNs for self-organizing drone-swarm collision avoidance and multi-tasking embodied platforms with continual on-device learning.[^bartolozzi2022]

#### 7.6 Olfactory Robotics

{{< maturity tier="proto" compact="true" >}}

- Mobile robots using neuromorphic electronic noses for real-time chemical plume tracking and gas-source localization (see [Section 1.3](#event-based-sensing)).

### 8. Space & Aerospace {#space-aerospace}

{{< vertical-meta maturity="deployed-proto" cluster="Autonomy & Mobility" drivers="Extreme SWaP, limited downlink bandwidth, HDR orbital optics, radiation environments" substrates="Space-Modified DAVIS Cameras; Digital SNN; RRAM (research)" guides="Loihi 2|/neuromorphic-computing/hardware/loihi-2-intel/" >}}

Space systems combine extreme SWaP limits, tight downlink bandwidth, high-dynamic-range optical scenes, and harsh radiation environments, creating unique drivers for neuromorphic adoption.

#### 8.1 Onboard Spacecraft Processing & Radiation Tolerance

{{< maturity tier="proto" compact="true" >}}

- **AFRL spaceflight programs:** The U.S. Air Force Research Laboratory's **Neuromorphic Computing Intelligence Systems+ (NICS+)** 6.2 program targets on-system learning in space and airborne platforms, alongside the **FalconSAT-X AI Neuromorphic-computing Technology Experiment (ANTE)**.[^afrl2024space]
- **Radiation resilience & RRAM bottlenecks:** Neuromorphic architectures are actively investigated for inherent fault tolerance via sparse, distributed representations, redundant spike-based error correction, and hybrid rad-hard watchdog designs. Memristive/RRAM in-memory payloads are studied for hyperspectral processing and autonomous deep-space navigation, though flight qualification remains constrained by thermal sensitivity and non-idealities.

#### 8.2 Satellite Communications & Earth-Observation Edge Compute

{{< maturity tier="proto" compact="true" >}}

- **ESA Neuro SatCom:** Benchmarking under ESA's neuromorphic SatCom studies compared SNNs on **[Intel Loihi 2](/neuromorphic-computing/hardware/loihi-2-intel/)** against CNNs on a Xilinx VCK5000 Versal accelerator across three payload workloads: flexible radio resource allocation, onboard RF interference detection/classification, and dynamic digital beamforming. Results show substantial onboard energy-efficiency opportunities for power-constrained spacecraft.[^lagunas2024satcom][^esa2022neurosatcom]
- **Onboard Earth-observation event & hyperspectral filtering:** Dedicated neuromorphic onboard computer concepts (e.g., LEO greenhouse-gas/methane plume detection payloads) aim to classify spectral anomalies directly in orbit to avoid downlinking raw hyperspectral imagery to Earth.

#### 8.3 Spacecraft Attitude Estimation & Rendezvous Control

{{< maturity tier="early-proto" compact="true" >}}

- SNN-based filters (e.g., sliding innovation filters paired with spiking LQR controllers) explored for autonomous satellite rendezvous and docking.

#### 8.4 Space Situational Awareness (SSA) & Orbital Event Cameras

{{< maturity tier="deployed-proto" compact="true" >}}

- **Neuromorphic cameras in orbit (Project Falcon Neuro):** Operated jointly by the U.S. Air Force Academy (USAFA) and Western Sydney University's ICNS, **Falcon Neuro** flew two space-modified **DAVIS 240C** neuromorphic cameras aboard the International Space Station (ISS) from **January 2022 to January 2024**, collecting >200 orbital recordings of lightning, sprites, and Earth/orbital scenes.[^mcharg2022][^usafa2024]
- **Ground-based SSA observatories & open datasets:** Western Sydney University's ICNS demonstrated real-time event-based unsupervised feature consolidation and tracking of resident space objects with microsecond temporal resolution and sparse event-driven data rates,[^ralph2022ssa] releasing the public **EBSSA** benchmark of multi-sensor day/night recordings and 572 labeled space objects.[^afshar2019]
- **Operational orbital debris R&D:** The EU EIC Pathfinder **AstrAware** consortium (Politecnico di Milano, Arcsec) is advancing *operational* onboard orbital debris detection and event-only lunar descent SLAM, which has not yet entered orbital service.[^eu2025astraware]

#### 8.5 Aviation

{{< maturity tier="early" compact="true" >}}

- Aircraft fault detection, autonomous navigation, and cockpit assistance remain early-stage conceptual areas with limited public engineering validation.

### 9. Automotive & Autonomous Vehicles {#automotive-av}

{{< vertical-meta maturity="deployed-proto" cluster="Autonomy & Mobility" drivers="Blur-free cabin/road perception, FMCW radar efficiency, in-tire edge sensing" substrates="Event Vision; Digital SNN; Analog Neuromorphic Cores (NASP)" guides="Akida|/neuromorphic-computing/hardware/akida-brainchip/;SpiNNaker2|/neuromorphic-computing/hardware/spinnaker-2-university-of-dresden/" >}}

#### 9.1 Driver Monitoring Systems (DMS)

{{< maturity tier="deployed-proto" compact="true" >}}

- **Event-based driver distraction & drowsiness monitoring:** SNN pipelines (**Spiking-DD**) analyzing event-camera facial dynamics detect driver distraction efficiently at the edge,[^shariff2024] building on event-based facial and eye/mouth motion drowsiness datasets reviewed across human-centered event-vision surveys.[^adra2025]
- **On-device personalization & cabin monitoring:** Commercial neuromorphic processors (**[BrainChip Akida](/neuromorphic-computing/hardware/akida-brainchip/)**) target in-cabin DMS (drowsiness, yawn, distraction, seatbelt monitoring) and engine-off hands-free voice control.[^commercial2026]

#### 9.2 Automotive Radar & Perception Processing

{{< maturity tier="proto" compact="true" >}}

- **Spiking automotive radar (BMBF KI-ASIC):** Germany's **KI-ASIC** consortium demonstrated replacing stages of the FMCW automotive radar pipeline, including the **Fourier transform**, with spiking neural networks.[^lopezrandulfe2021] Follow-on work progressed to **[SpiNNaker2](/neuromorphic-computing/hardware/spinnaker-2-university-of-dresden/)** evaluations for radar CA-CFAR, tracking, and object classification on a test vehicle, alongside analog Resonate-and-Fire neuron radar front-ends.
- **Event-based automotive perception:** End-to-end event-based object detection surveys benchmark dense, spiking, and graph-based perception pipelines across GEN1, 1MP, and static traffic datasets,[^smagulova2025ad] alongside application-driven neuromorphic vision reviews covering edge automotive workloads.[^cazzato2024][^cimarelli2025]

#### 9.3 ADAS & Tire-Road Friction Estimation

{{< maturity tier="deployed-proto" compact="true" >}}

- **In-tire analog neuromorphic sensing (POLYN VibroSense TMS, engineering-sample pilot):** Embedding analog neuromorphic silicon directly inside a Tire Pressure Monitoring System (TPMS) node estimates real-time peak tire-road friction from physical tire vibrations. POLYN announced tapeout of its engineering test chip with GlobalFoundries (April 2026), delivered engineering TPMS nodes for customer evaluation (Sept 2026), tested the system at the Applus IDIADA proving ground, and separately reported an unnamed third-party test showing a **12% shorter stopping distance** from 40 km/h on wet basalt (55.5 m vs. 63.2 m; *vendor-reported rather than a published study, and not yet series-production deployed*).[^commercial2026]
- **Visible light communication & localization (E-VLC):** Event cameras decode high-frequency modulated LEDs and perform motion-compensated localization across indoor and outdoor scenes with lower motion-blur sensitivity than frame-based AR markers.[^shiba2025evlc]

#### 9.4 Sensor-Edge Integration & Certification Bottlenecks

{{< maturity tier="proto" compact="true" >}}

{{% callout variant="caveat" title="Functional-Safety Bottleneck: ISO 26262 & SOTIF" %}}
Co-locating neuromorphic cores inside camera, radar, or tire modules minimizes data transport and thermal overhead. However, ISO 26262 / SOTIF functional-safety certification frameworks for asynchronous spiking hardware remain immature, confining near-term automotive adoption to advisory DMS, comfort, and auxiliary ADAS perception rather than primary safety-of-life actuation.
{{% /callout %}}

### 10. Maritime & Underwater {#maritime-underwater}

{{< vertical-meta maturity="proto" cluster="Autonomy & Mobility" drivers="Severe battery limits, optical scattering, acoustic clutter, GPS-denied subsea links" substrates="Event Vision; Multimodal Spiking Fusion" >}}

Subsea and littoral environments impose severe battery, acoustic-clutter, and optical-scattering constraints on autonomous platforms (cross-referencing [Sections 7.4](#robotics) and [17.3](#defense-cybersecurity)):

- **Underwater optical ISAC (U-OISAC):** Modulated-LED + event-camera receivers enable simultaneous high-speed underwater optical wireless links and real-time turbidity estimation for AUVs.[^fang2026uoisac]
- **Naval & subsea autonomy:** Audio-visual clutter rejection, hydrophone/sonar spiking event processing, subsea cable and pipeline inspection, and bio-inspired multimodal fusion (hydrodynamic flow and magnetoreception) for long-endurance GPS-denied operation.

---

## Part IV: Industrial, Infrastructure & Environmental Operations {#part-industrial-infrastructure}

Continuous monitoring across factories, power grids, telecom networks, urban corridors, bridges, seismic fibers, and ecosystems generates relentless time-series streams that are overwhelmingly idle between rare anomalies.

<!-- IMAGE PLACEHOLDER (Figure 6): Distributed Infrastructure Sensing & Hardware Security -->
```text
[IMAGE PLACEHOLDER — Figure 6: Parts IV & V — Always-On Infrastructure & Hardware Security]
Layout: Two-tier horizontal schematic (16:9).
Top Tier (Part IV — Always-On Physical Infrastructure):
  Battery-powered sensor nodes running continuous idle-safe anomaly detection: Factory vibration (DYNAP-SE/Pulsar/AML100), microgrid talkative-power semantic SNNs, DAS seismic fiber monitoring, Loihi bridge SHM, and DVS-StereoInsect biodiversity traps.
Bottom Tier (Part V — Neuromorphic Hardware Security & Threats):
  Left: Intrinsic physical randomness -> Memristive/RRAM PUFs & diffusive-memristor TRNGs.
  Right: Threat surface -> Hardware-verified DVS adversarial perturbations, voltage fault injection, and SCANN analog side-channel IP extraction.
Suggested Caption: Distributed infrastructure relies on event-driven nodes that sleep through routine signals and wake on anomalies, creating a new edge security surface requiring dedicated countermeasures.
Suggested Alt Text: Two-tier diagram showing factory, grid, seismic, bridge, and ecological sensor nodes on top, and neuromorphic PUF/TRNG roots of trust versus adversarial and side-channel threats on the bottom.
```

### 11. Industrial & Manufacturing (Industry 4.0) {#industrial-manufacturing}

{{< vertical-meta maturity="deployed-proto" cluster="Industrial, Grid & Environment" drivers="Battery-powered rotating-asset monitoring, high-speed defect inspection, ICS resilience" substrates="Mixed-Signal Analog SNN; AnalogML; Hybrid SNN + MCU; Event Vision (CNI)" guides="DYNAP-SE2|/neuromorphic-computing/hardware/dynap-se2-institute-of-neuroinformatics/;Pulsar|/neuromorphic-computing/hardware/pulsar-by-innatera/" >}}

#### 11.1 Predictive Maintenance

{{< maturity tier="deployed-proto" compact="true" >}}

- **Online vibration anomaly detection on DYNAP-SE:** Balanced excitatory-inhibitory SNNs paired with a cochlea-inspired front-end detect rotating-machinery anomalies online on mixed-signal **DYNAP-SE** silicon for rail, wind-turbine, and factory assets.[^dennler2021]
- **Always-on analog & MCU edge maintenance:** Commercial analogML (**Aspinity AML100**, <20 µA) and hybrid neuromorphic MCUs (**[Innatera Pulsar](/neuromorphic-computing/hardware/pulsar-by-innatera/)**, ~500 µW) specifically target continuous acoustic and vibration anomaly wake-up on battery-powered industrial sensors.[^commercial2026]

#### 11.2 Factory Safety & Distributed In-Memory Sensing

{{< maturity tier="proto" compact="true" >}}

- Pushing lightweight unsupervised neuromorphic anomaly detectors directly into distributed floor-level sensor nodes reduces network bandwidth and supports localized safety interlocks.

#### 11.3 Quality Inspection & Computational Neuromorphic Imaging (CNI)

{{< maturity tier="proto" compact="true" >}}

- **Dynamic defect inspection:** Event-based cameras paired with modulated illumination (**Computational Neuromorphic Imaging, CNI**) inspect ultrafast production lines and micron-scale defects under shifting lighting without motion blur,[^zhu2025cni] backed by optical linear-systems frameworks linking event sensing and computational imaging.[^kruger2026cni]

#### 11.4 Critical Industrial Control Systems (ICS)

{{< maturity tier="proto" compact="true" >}}

- **Spiking cyber-physical anomaly & infrastructure defense:** Ensemble transfer-learning Izhikevich spiking neural models inspired by artificial immune systems detect cyber intrusions and abnormal telemetry across heterogeneous critical energy and industrial control infrastructures,[^demertzis2022grid] complemented by ongoing research into continual-learning SNN monitors for sequentially commissioned plant subsystems.

### 12. Energy Systems & Smart Grids {#energy-smart-grids}

{{< vertical-meta maturity="proto" cluster="Industrial, Grid & Environment" drivers="Decentralized converter coordination without vulnerable external comms, volatile renewable dispatch" substrates="Online-Trained SNN; Event-Driven Semantic Comms" >}}

#### 12.1 Decentralized Microgrid Control & Semantic Communication

{{< maturity tier="proto" compact="true" >}}

- **Neuromorphic event-driven semantic communication in microgrids:** Implanting online-trained spiking neural networks directly at distributed power-electronic converter nodes enables intrinsic coordination through power exchanges alone, eliminating vulnerable external communication channels while selectively sampling sparse event-driven voltage and current derivatives.[^diao2024microgrid]
- **Real-time renewable power markets & prosumer balancing:** Neuromorphic energy-economics frameworks apply event-driven SNNs to adapt microgrid pricing and battery-storage dispatch under volatile renewable generation.[^ye2025grid]

#### 12.2 Grid Cyber-Physical Defense

{{< maturity tier="proto" compact="true" >}}

- **Adaptive spiking immune protection:** Ensemble transfer-learning Izhikevich spiking neural models detect cyberattacks and anomalous grid states across heterogeneous smart-grid infrastructures without continuous human intervention.[^demertzis2022grid]

### 13. Logistics, Supply Chain & Telecommunications {#logistics-telecom}

{{< vertical-meta maturity="proto-early" cluster="Industrial, Grid & Environment" drivers="Combinatorial routing, privacy-preserving edge federated learning, ultra-low-latency 6G fiber backhaul" substrates="Hyper-Heuristic SNN; Async Wireless Sensor Nets; Optical-Electrical SNN" >}}

#### 13.1 Logistics & Supply Chain

{{< maturity tier="early-proto" compact="true" >}}

- **Hub location & routing optimization (NeuHH):** A neuromorphic-inspired hyper-heuristic framework (**NeuHH**) targets the Capacitated Single-Allocation $p$-Hub Location Routing Problem (CSAp-HLRP) across **strategic supply-chain design, telecommunications backbones, and airline logistics**.[^mdpi2025neuhh]
- **Warehouse robotics & resilience modeling:** Warehouse picking and navigation overlap directly with [Section 7](#robotics), while agent-based supply-chain disruption simulation and EV-fleet routing remain largely conceptual.

#### 13.2 Telecommunications (5G/6G & Optical Networks)

{{< maturity tier="early-proto" compact="true" >}}

- **Federated neuromorphic learning for wireless edge AI:** **Lead Federated Neuromorphic Learning (LFNL)** trains decentralized spiking neural networks across wireless edge devices, cutting wireless data traffic by **>3.5x**, computational latency by **>2.0x**, and energy consumption by **>4.5x** compared to standard federated learning while preserving privacy.[^yang2022wfl]
- **Asynchronous event-driven wireless sensor networks:** Hardware-validated asynchronous wireless architectures capture event-driven spike data from large populations of autonomous sensors without global clock synchronization.[^lee2024wsn]
- **Optical-electrical SNNs for 6G fiber backhaul (EU Project SpikeHERO):** Launched October 2025 under Fraunhofer IIS leadership, **SpikeHERO** develops hybrid optical-electrical SNN chips to monitor fiber channels and suppress signal distortion in real time, targeting a **3x bandwidth expansion (10 GHz to 30 GHz)** and cutting latency from **10 µs to <6 ns** while drastically slashing DSP power.[^eu2025spikehero]

### 14. Smart Cities & Infrastructure {#smart-cities}

{{< vertical-meta maturity="proto-early" cluster="Industrial, Grid & Environment" drivers="24/7 glare- and rain-resilient traffic perception, municipal power/cooling constraints" substrates="Event Vision (DAVIS/HD); Edge AI Clusters" >}}

- **24/7 event-based urban traffic monitoring:** Multimodal synchronized event-plus-frame traffic datasets (**MEVDT**: 63 DAVIS 240C traffic sequences, 5M events, 10k labeled vehicle/tracking trajectories)[^elshair2025mevdt] and static HD event-camera traffic benchmarks (such as **eTraM**, reviewed in end-to-end event-perception surveys)[^smagulova2025ad] demonstrate continuous vehicle, cyclist, and pedestrian monitoring under nighttime darkness, headlight glare, and rain.
- **Thermal & power-delivery infrastructure:** Scaling neuromorphic clusters into data centers or municipal edge hubs introduces non-trivial burst-power delivery and direct-to-chip liquid cooling considerations as rack densities grow.

{{% callout variant="caveat" title="Evidence Caveat: City-Scale Mega-Developments" %}}
Commercial market forecasts and edge-AI partner disclosures frequently highlight smart-city initiatives such as Saudi Arabia's **NEOM** and UAE urban infrastructure as projected demand catalysts for neuromorphic vision sensors and edge AI.[^market2026] However, independent smart-city reviews emphasize that publicly verifiable, peer-reviewed city-level outcome data remain fragmented and sparse.
{{% /callout %}}

### 15. Geosciences, Civil Infrastructure & Ecological Conservation {#geosciences-ecology}

{{< vertical-meta maturity="proto" cluster="Industrial, Grid & Environment" drivers="Remote battery longevity, reduced continuous waveform/video streaming" substrates="Digital SNN; Stereo Event Vision" guides="Loihi|/neuromorphic-computing/hardware/loihi-intel/" >}}

#### 15.1 Seismology & Geophysical Monitoring

{{< maturity tier="proto" compact="true" >}}

- **Microseismic DAS detection & seismic denoising:** Directly trained SNNs classify microseismic events on Distributed Acoustic Sensing (DAS) fiber-optic streams at minimal edge power, while CNN-to-SNN conversion frameworks denoise field seismic waveforms for low-power induced-seismicity monitoring.

#### 15.2 Civil Structural Health Monitoring (SHM)

{{< maturity tier="proto" compact="true" >}}

- **Wireless bridge & building vibration nodes:** Battery-powered SHM sensor nodes running SNNs on [Intel Loihi](/neuromorphic-computing/hardware/loihi-intel/) extract neural cepstral coefficients directly from operational vibrations to flag stiffness degradation without continuous waveform radio streaming.[^pmcshm2022][^fi2021shm]

#### 15.3 Ecological & Biodiversity Monitoring

{{< maturity tier="proto" compact="true" >}}

- **Event-camera insect monitoring traps:** Field-deployed stereo event-camera setups (**DVS-StereoInsect**) capture fast-moving insects without motion blur for foreground-background segmentation and biodiversity tracking at drastically lower data rates than high-frame-rate video traps.[^gebler2026insect]
- *(See also [Section 8.2](#space-aerospace) for orbital greenhouse-gas plume monitoring.)*

### 16. Agriculture & Environmental Monitoring {#agriculture-environmental}

{{< vertical-meta maturity="proto-early" cluster="Industrial, Grid & Environment" drivers="Solar-powered field nodes, non-destructive crop/ripeness sensing" substrates="Electronic Nose; Visual-Olfactory Bimodal Devices" >}}

#### 16.1 Smart / Precision Agriculture

{{< maturity tier="early" compact="true" >}}

- **Five-sense agricultural neuromorphic framework:** Open-access review literature frames agricultural neuromorphic computing by analogy to the five human senses (visual, tactile, olfactory, gustatory, and auditory) to process crop stress, microclimate, pest, and soil parameters,[^lu2024] complemented by neuromorphic vision analyses for Agriculture 5.0.[^mdpi2026ag5]
- **Maturity assessment:** The field's own reviews explicitly emphasize that neuromorphic smart agriculture remains nascent and largely unmatured for production farming, though solar-powered field vision nodes and bio-inspired robotics are active roadmap items.

#### 16.2 Crop, Food Quality & Environmental Monitoring

{{< maturity tier="proto" compact="true" >}}

- **Electronic-nose fruit ripeness & food safety:** Neuromorphic olfactory models and compact visual-olfactory bimodal devices target non-destructive fruit ripeness estimation, food adulteration screening, and continuous ambient air-quality monitoring (see [Section 1.3](#event-based-sensing)).

---

## Part V: Security, Defense, Hazard & Financial Systems {#part-security-finance}

High-stakes threat detection, physical-layer cryptography, radiological monitoring, and streaming fraud detection share a common constraint: spotting rare, adversarial anomalies in real time under strict power, privacy, or explainability budgets.

### 17. Defense, Military, Security & Cybersecurity {#defense-cybersecurity}

{{< vertical-meta maturity="proto" cluster="Security, Hazard & Finance" drivers="Flat scaling on deep-packet inspection, duty-cycled edge wake-up, wideband RF latency" substrates="Digital SNN; Event Vision; RF-Photonic DNN (boundary)" guides="Akida|/neuromorphic-computing/hardware/akida-brainchip/;Lava|/neuromorphic-computing/software/snn-frameworks/lava/" >}}

#### 17.1 Network Intrusion & Edge Anomaly Detection

{{< maturity tier="proto" compact="true" >}}

- **Sandia "Neuromorphic Cyber Microscope":** Co-developed by Sandia National Laboratories and Lewis Rhodes Labs, this sub-60 W neuromorphic pattern-matching processor targets compact deep-packet inspection with flat scaling under escalating attack-pattern complexity.
- **Lifelong-learning neuromorphic intrusion detection:** A two-stage static-plus-dynamic SNN architecture using Grow-When-Required structural plasticity and Adaptive STDP incrementally learns new cyberattack classes on **UNSW-NB15** without catastrophic forgetting, achieving **85.3% overall accuracy** with high operational sparsity simulated in [Intel Lava](/neuromorphic-computing/software/snn-frameworks/lava/).[^mia2025cyber]
- **Event-camera visual anomaly detection (EvAn):** Uses sparse submanifold convolutional networks and a deep-learning event memory surface to detect video surveillance anomalies directly in event-camera streams at drastically reduced computational complexity.[^annamalai2021evan]
- **Hybrid wake-up pipeline lab test *(single-workload caveat)*:** A San Antonio lab evaluation (The AI Cowboys, collaborating at UTSA) reported cutting continuous video-anomaly power from **120 W** (NVIDIA Jetson alone) to **9 W** using a hybrid Jetson + [BrainChip Akida](/neuromorphic-computing/hardware/akida-brainchip/) wake-up pipeline. This is explicitly caveated as a single-workload, duty-cycle-dependent lab test rather than a general vendor benchmark.[^aicowboys2026]

#### 17.2 Electronic Warfare (EW), Signal Intelligence & RF Photonics

{{< maturity tier="proto" compact="true" >}}

- **Naval Multispectral ISAC / ESM (MINSC):** U.S. Navy SBIR `DON27BZ02-NV009` (Nov 2026) explicitly solicits **Multispectral Integrated Neuromorphic Sensing and Communications (MINSC)** targeting AEGIS modernization and SEWIP Electronic Support Measures (ESM).[^navysbir2026]
- **Ultrafast RF-photonic signal processors *(non-spiking analog photonic DNN boundary)*:** Fully analog RF-photonic deep-learning processors (**MAFT-ONN**) demonstrate **60 ns** time-of-flight latency per layer and **85.0% single-shot (95% 5-shot)** wireless modulation classification with Shannon-limited data movement, addressing wideband RF spectrum workloads too fast for conventional digital DSP.[^rfphotonic2025]

#### 17.3 Digital Twins, Maritime Defense & Swarm Autonomy

{{< maturity tier="proto-early" compact="true" >}}

- **Maritime situational awareness:** Collaborative programs (e.g., Western Sydney University ICNS with Australian defense partners) investigate neuromorphic audio-visual perception for autonomous surface and underwater vessels in noisy littoral environments.
- **Large-scale swarm coordination & cyber-twins:** Neuromorphic processors are proposed in defense analyses to overcome the SWaP/energy wall of coordinating thousands of autonomous ISR or counter-swarm agents, alongside conceptual "Neuromorphic Cyber-Twin" defense architectures.

### 18. Hardware Security, Cryptography & Adversarial Edge Threats {#hardware-security}

{{< vertical-meta maturity="proto-early" cluster="Security, Hazard & Finance" drivers="Physical randomness for cryptographic roots of trust; defending edge SNN silicon" substrates="RRAM / Diffusive Memristors; Photonic PUFs; Analog/Digital SNN" >}}

#### 18.1 Neuromorphic Physical Unclonable Functions (PUFs) & TRNGs

{{< maturity tier="proto" compact="true" >}}

- **Memristive / RRAM PUFs & TRNGs:** Intrinsic nanoscale conductance variability in RRAM crossbars and stochastic diffusive memristors (**true random number generators**)[^jiang2017] convert analog fabrication stochasticity into low-power cryptographic roots of trust.
- **Integrated photonic neuromorphic PUFs *(photonic boundary)*:** Silicon photonic neural accelerators exploit unavoidable waveguide process variation to act simultaneously as optical accelerators and physical-layer authentication PUFs.

#### 18.2 Neuromorphic-Specific Adversarial, Fault-Injection & Side-Channel Threats

{{< maturity tier="early-proto" compact="true" >}}

As neuromorphic silicon enters edge and safety-critical deployment, dedicated hardware-level threat modeling has emerged:

- **Hardware-verified adversarial attacks on event vision:** White-box adversarial attacks tailored to sparse, continuous-time DVS spike streams induce misclassifications with minimal event perturbations, verified directly on physical neuromorphic hardware alongside adversarial-training defenses.[^buchel2022adv]
- **Voltage fault-injection attacks:** Fault injection can disrupt spiking execution flow and ferroelectric/memristive synaptic states.[^nagarajan2022fi]
- **Side-channel IP extraction (SCANN):** Demonstrates how power and timing side-channel traces from analog spiking neurons can reverse-engineer proprietary synaptic weights and membrane thresholds unless protected by masking or balanced circuit countermeasures.[^nagarajan2023scann]

### 19. Nuclear, Radiation & Hazard Detection {#nuclear-radiation}

{{< vertical-meta maturity="proto" cluster="Security, Hazard & Finance" drivers="Idling between sparse photon events, portable battery-powered border/port detectors" substrates="Memristor Crossbars (AIMC); Embedded Digital SNN" >}}

#### 19.1 Radioisotope Identification & Gamma-Ray Anomaly Detection

{{< maturity tier="proto" compact="true" >}}

- **Memristor crossbars + Locally Competitive Algorithm (LCA) *(AIMC/memristive boundary)*:** Comparative architectural evaluations identify memristor cross-point arrays running sparse-coding LCA models as a leading hardware candidate for low-power portable radionuclide identification at ports, airports, and borders.[^pmcrad2024]
- **ORNL embedded neuromorphic radiation detectors:** Oak Ridge National Laboratory's DOE-funded neuromorphic radiation detector program (**PD3Ra**) developed ultra-low-power, compact spiking neural networks for real-time gamma-ray anomaly detection on embedded edge hardware while idling between photon events.[^nicholson2024osti]

#### 19.2 Critical Infrastructure & Nuclear Physics Crossovers

{{< maturity tier="proto" compact="true" >}}

- See [Section 11.4](#industrial-manufacturing) for spiking critical-infrastructure ICS defense and [Section 22.1](#non-cognitive-science) for neuromorphic PDE solvers on Intel Loihi 2.

### 20. Finance, Banking & Insurance (BFSI) {#finance-bfsi}

{{< vertical-meta maturity="proto-early" cluster="Security, Hazard & Finance" drivers="Explainable low-FPR anomaly detection, streaming order-book latency, green ML ops" substrates="Population-Coded SNN; Governance Wrappers; Simulated Consensus" guides="Nengo|/neuromorphic-computing/software/snn-frameworks/nengo/" >}}

{{% callout variant="caveat" title="Evidence Note: Public BFSI Benchmarks vs. Live Deployment" %}}
Commercial deployments in BFSI remain largely proposed or proprietary; however, peer-reviewed and open-access preprint activity in financial fraud detection has accelerated during 2025–2026.
{{% /callout %}}

#### 20.1 Financial Fraud Detection

{{< maturity tier="proto" compact="true" >}}

- **Explainable SNN fraud detection (CSNPC + RHOSS):** A Cortical Spiking Network with Population Coding paired with a Reinforcement-Guided Hyper-Heuristic Optimizer and spike-saliency XAI achieved **90.8% recall at a strict 5% false-positive rate** on the Bank Account Fraud (BAF) benchmark suite.[^nasif2025]
- **Governance-aware neuromorphic fraud architectures:** Emerging open-access frameworks (**AMK-HACE NeuroGov**) separate spiking inference layers from human-AI auditability and temporal governance controls *(non-peer-reviewed preprint)*,[^dauda2026] alongside exploratory neuromorphic graph-analytics engines for synthetic-identity fraud.

#### 20.2 Algorithmic Trading, Risk Assessment & Blockchain Consensus

{{< maturity tier="early" compact="true" >}}

- **High-frequency trading & risk modeling:** Proposed for sub-millisecond streaming order-book pattern recognition and lower-carbon ML inference in banking/insurance operations, though rigorous public hardware benchmarks remain scarce.
- **Neuromorphic blockchain consensus (PoSN):** Conceptual **Proof-of-Spiking-Neurons (PoSN)** mechanisms (simulated in [Nengo](/neuromorphic-computing/software/snn-frameworks/nengo/)/PyNN at ~320 TPS) propose replacing energy-intensive Proof-of-Work mining with spiking neural dynamics for sustainable decentralized ledgers.[^posn2025]

---

## Part VI: Scientific, Mathematical & Brain-Scale Computing {#part-science-brain-scale}

A major post-2022 shift expanded neuromorphic engineering far beyond sensory perception into whole-connectome neuroscience, sparse PDE solving, combinatorial optimization, collider triggers, radio astronomy, and quantum/cryogenic control.

<!-- IMAGE PLACEHOLDER (Figure 7): Non-Cognitive Science, Collider Triggers & Brain-Scale Systems -->
```text
[IMAGE PLACEHOLDER — Figure 7: Part VI — Scientific, Mathematical & Brain-Scale Computing]
Layout: Three-panel scientific visualization (16:9).
Panel A (PDEs & Optimization): Sparse Finite Element Method (FEM) mesh mapped onto cortical-inspired Loihi 2 spiking populations solving the Poisson PDE, paired with physical QUBO/Ising annealing.
Panel B (Extreme-Rate Physics): CERN HL-LHC trigger filtering reducing 40 MHz raw rate to <75 kHz (MP-AIMC + smart-pixel SNNs) alongside Xylo 100 mW radio-telescope RFI flagging.
Panel C (Whole-Brain Simulation): Drosophila FlyWire connectome (140K neurons, 50M synapses) running >100x faster on 12 Loihi 2 chips, beside BrainScaleS-2 operating at 1,000x biological real time.
Suggested Caption: Post-2022 neuromorphic milestones demonstrate utility on classical numerical PDEs, extreme-rate physics triggers, and accelerated whole-connectome simulations.
Suggested Alt Text: Three-panel scientific schematic showing a spiking finite-element PDE mesh, LHC 40 MHz to 75 kHz trigger filtering, and Drosophila connectome mapping with accelerated analog plasticity.
```

### 21. Computational Neuroscience, Connectomics & Brain Simulation {#neuroscience-connectomics}

{{< vertical-meta maturity="deployed-proto" cluster="Science, Math & Brain-Scale" drivers="Real-time & accelerated multi-area plasticity, whole-connectome emulation" substrates="Digital Spiking Clusters; Accelerated Mixed-Signal Analog" guides="Loihi 2|/neuromorphic-computing/hardware/loihi-2-intel/;BrainScaleS-2|/neuromorphic-computing/hardware/brainscales-2-universitat-heidelberg/;SpiNNaker2|/neuromorphic-computing/hardware/spinnaker-2-university-of-dresden/;Brian 2|/neuromorphic-computing/software/snn-frameworks/brian/" >}}

*(The founding scientific mission of large-scale neuromorphic engineering.)*

| Platform | Scale / Architecture | Key Benchmark or Speed | Institution / Deployment |
|---|---|---|---|
| **12 × Intel Loihi 2** | ~140K neurons, 50M synapses (*Drosophila* **FlyWire**) | **>100x speedup** vs. [Brian 2](/neuromorphic-computing/software/snn-frameworks/brian/) on sparse activity[^wang2025flywire] | Sandia National Laboratories |
| **Intel Hala Point** | 1,152 Loihi 2 chips, **1.15B neurons**, 128B synapses | Multi-area cortical & large-scale research | Sandia National Laboratories |
| **Darwin Monkey ("Wukong")** | 960 Darwin-III chips, **>2B neurons**, ~100B synapses | Unveiled August 2025[^commercial2026] | Zhejiang University |
| **SpiNNaker2 Clusters** | Multi-board many-core ARM neuromorphic fabric | Large-scale spiking & dendritic modeling | Sandia NERL Braunfels, Jülich, UTSA |
| **[BrainScaleS-2](/neuromorphic-computing/hardware/brainscales-2-universitat-heidelberg/)** | Mixed-signal analog multi-compartment neurons + STDP | **~1,000x biological real time** | Heidelberg University / EBRAINS |

#### 21.1 Whole-Connectome & Brain-Scale Simulation

{{< maturity tier="proto" compact="true" >}}

- **Whole-brain connectome mapping on Loihi 2:** Sandia researchers mapped the complete adult *Drosophila* (**FlyWire**) connectome (~140,000 neurons and 50 million synapses) onto **12 [Intel Loihi 2](/neuromorphic-computing/hardware/loihi-2-intel/) chips**, achieving **>100x speedup** over conventional [Brian 2](/neuromorphic-computing/software/snn-frameworks/brian/) simulations during sparse network activity.[^wang2025flywire]
- **Billion-neuron research machines:** **Intel Hala Point** (1.15B neurons at Sandia), **Zhejiang University's Darwin Monkey / "Wukong"** (>2B neurons, ~100B synapses across 960 Darwin-III chips, Aug 2025),[^commercial2026] and multi-board **[SpiNNaker2](/neuromorphic-computing/hardware/spinnaker-2-university-of-dresden/) clusters** (Sandia NERL Braunfels, Jülich, UTSA) enable multi-area cortical, hippocampal, and active-dendrite modeling at unprecedented speed and scale.

#### 21.2 Accelerated Biological Plasticity Studies

{{< maturity tier="deployed-proto" compact="true" >}}

- **BrainScaleS-2 (Heidelberg / EBRAINS):** Mixed-signal analog wafer/chip architecture emulating multi-compartment biological neurons and STDP at **~1,000x biological real time**, compressing days of biological learning, sleep consolidation, and structural plasticity into seconds.

### 22. Non-Cognitive Mathematical & Scientific Computing {#non-cognitive-science}

{{< vertical-meta maturity="proto" cluster="Science, Math & Brain-Scale" drivers="Native sparse graph messaging, fine-grained parallelism, energy-efficient optimization" substrates="Digital Spiking (Loihi 2 / SpiNNaker2); Memristor & FeFET Annealers" guides="Loihi 2|/neuromorphic-computing/hardware/loihi-2-intel/;SpiNNaker2|/neuromorphic-computing/hardware/spinnaker-2-university-of-dresden/" >}}

*(A major post-2022 expansion proving neuromorphic hardware solves classical numerical and optimization problems, not just neural perception.)*[^aimone2022]

#### 22.1 Partial Differential Equations (PDEs) & Physics Simulation

{{< maturity tier="proto" compact="true" >}}

- **Sparse Finite Element Method (FEM) on Intel Loihi 2:** Sandia researchers Bradley Theilman and James Aimone mapped sparse finite-element mesh interactions onto cortical-inspired spiking populations on **[Intel Loihi 2](/neuromorphic-computing/hardware/loihi-2-intel/)**, solving the Poisson PDE with comparable numerical accuracy and near-ideal parallel scaling.[^theilman2025] This opens a pathway toward compositional spiking PDE operators and fault-tolerant physics solvers.

#### 22.2 Combinatorial Optimization, QUBO & Physical Ising Annealers

{{< maturity tier="proto" compact="true" >}}

- **Digital spiking QUBO solvers:** Quadratic Unconstrained Binary Optimization (**QUBO**) on Intel Loihi 2 yields feasible solutions in **~1 ms**, up to **37x energy efficiency** vs. CPU baselines.[^pierro2024]
- **Constraint satisfaction & MAXCUT:** Explored on SpiNNaker[^fonsecaguerra2017] and stochastic neuromorphic MAXCUT circuits.
- **Thermodynamic & device-intrinsic annealers *(non-spiking analog/CIM boundary)*:** Weight annealing in memristive Hopfield networks,[^fahimi2021] quantum-inspired parallel annealing in analog memristor crossbars,[^jiang2023mem] and ferroelectric compute-in-memory annealers[^yin2024fe] execute stochastic combinatorial optimization directly in physical device dynamics.
- **Neuromorphic Quadratic Programming for MPC:** Solving convex quadratic programs on neuromorphic hardware for fast, low-power Model Predictive Control (MPC) in robotics.[^mangalore2024]

#### 22.3 Graph Analytics & Random Walks

{{< maturity tier="proto" compact="true" >}}

- Native sparse graph topologies on Loihi 2 and SpiNNaker2 clusters accelerate random walks, shortest-path search, and Monte Carlo sampling primitives.

### 23. Large-Scale AI, Data Centers & Scientific Computing {#large-scale-ai-hpc}

{{< vertical-meta maturity="proto-early" cluster="Science, Math & Brain-Scale" drivers="AI electricity/water footprint, MatMul-free sparsity, 40 MHz collider trigger rates" substrates="Digital SNN; Mixed-Precision AIMC (boundary); Heterogeneous HPC" guides="Loihi 2|/neuromorphic-computing/hardware/loihi-2-intel/" >}}

#### 23.1 Energy-Efficient LLM Inference

{{< maturity tier="early-proto" compact="true" >}}

- **Spiking / sparse LLMs on Intel Loihi 2:** Active research adapts MatMul-free ternary-weight language models (370M parameters) to [Loihi 2](/neuromorphic-computing/hardware/loihi-2-intel/) using activation sparsity and event-driven updates (preliminary benchmarks reporting up to 3x throughput and 2x lower energy vs. edge GPUs).[^abreu2025]
- **Neuromorphic Masked Diffusion Language Models (N-MDLM):** Combines spike-induced sparsity with block/masked diffusion denoising rather than sequential autoregressive decoding to attack both compute and memory-bandwidth bottlenecks.[^nmdlm2026]

#### 23.2 Sustainable AI Data Centers & Heterogeneous Orchestration

{{< maturity tier="early" compact="true" >}}

- Community roadmaps and research consortia (e.g., BMBF / ScaDS.AI) investigate integrating neuromorphic accelerators alongside GPUs in green data centers to curb AI electricity, cooling-water, and embodied-carbon footprints.[^christensen2022]
- Early enterprise workload-orchestration prototypes explore unified scheduling across heterogeneous QPU, neuromorphic, GPU, and CPU pools.

#### 23.3 High-Performance Computing (HPC), DOE Roadmaps & High-Energy Physics

{{< maturity tier="proto-early" compact="true" >}}

- **U.S. DOE ASCR Science Roadmap:** The *2024 DOE Neuromorphic Computing for Science Workshop Report* (Sept 2024)[^doe2024ascr] and the May 2026 DOE review on neuromorphic ionic computing[^doe2026ionic] outline a national strategy targeting beyond-exascale scientific simulation and intelligent laboratory agents.
- **High-Energy Physics: MP-AIMC trigger benchmark *(AIMC boundary)*:** Mixed-precision **Analog In-Memory Computing (MP-AIMC)** running anomaly-detection ANNs reduced the simulated LHC trigger rate from **40 MHz down to <75 kHz** at up to 10x lower latency and 1,000x lower energy than conventional CPU/GPU baselines.[^aplml2023]
- **High-Energy Physics: True spiking collider filters:** Evolutionary spiking neural networks designed for HL-LHC smart-pixel on-sensor filtering achieve **~91% signal efficiency with roughly half the parameters** of a comparable deep neural network for transverse-momentum particle track rejection,[^kulkarni2023hep] complemented by sub-microsecond FPGA readout implementations.
- **Climate & weather modeling:** Early SNN research explores low-energy fractal/climate-pattern emulation and Sandia neuromorphic-inspired climate-simulation kernels. *(Note: breakthrough operational AI weather models such as Google NeuralGCM and Microsoft Aurora are standard deep-learning models, not neuromorphic.)*

### 24. Fundamental Physics Beyond Colliders: Radio Astronomy & Quantum Systems {#radio-astronomy-quantum}

{{< vertical-meta maturity="proto-early" cluster="Science, Math & Brain-Scale" drivers="Real-time RFI/transient streams, picosecond/attojoule cryogenic readout" substrates="Digital SNN (Xylo); Circuit-QED Quantum Reservoirs; SFQ / Josephson Junctions" guides="Xylo|/neuromorphic-computing/hardware/xylo-synsense/" >}}

#### 24.1 Radio Astronomy

{{< maturity tier="proto" compact="true" >}}

- **Fast Radio Burst (FRB) detection:** *Spiking Neural Dedispersion (SND)* maps real-time millisecond radio-transient dedispersion pipelines onto neuromorphic hardware (estimated 68 mW/beam integer mode or 1.2 mW binary mode on synthetic Northern Cross FRB data).[^radioastro2026snd]
- **Radio Frequency Interference (RFI) mitigation:** Compact SNNs match large ANN baselines for real-time radio-telescope RFI flagging,[^radioastro2025rfi] with physical deployment on **[SynSense Xylo](/neuromorphic-computing/hardware/xylo-synsense/)** silicon demonstrated at **~100 mW** measured power.[^pritchard2026xylo]

#### 24.2 Quantum Physics, Quantum Neuromorphics & Cryogenic Control

{{< maturity tier="early-proto" compact="true" >}}

- **Quantum many-body physics *(AIMC boundary)*:** Analog in-memory computing architectures benchmarked for evaluating 2D quantum many-body ground states via neural-network wavefunctions.[^aplml2023]
- **Quantum neuromorphic & reservoir computing:** Coherently coupled quantum oscillators,[^dudas2023qrc] experimental circuit-QED transmon-resonator quantum reservoirs,[^carles2026qrc] and hybrid memory-augmented quantum reservoir architectures[^burgess2025qrc][^ercim2026] harness quantum Hilbert-space dynamics for temporal signal processing.
- **Cryogenic & superconducting spiking hardware:** Josephson-junction Single Flux Quantum (SFQ) synaptic weighting circuits[^schneider2020sfq] and bio-inspired superconducting spiking neurons operating at picosecond, attojoule energy scales[^schegolev2023jj] are researched for ultra-low-dissipation control and readout directly inside cryogenic dilution refrigerators.

---

## Boundary Sidebar: Synthetic Biological Intelligence (SBI) / Biohybrid Wetware {#biohybrid-sidebar}

{{% callout variant="boundary" title="Adjacent Paradigm Outside the 24 Engineered Verticals: Living Biohybrid Wetware" %}}
Commercial platforms interfacing **living neuronal cultures** (not 3D brain organoids) with silicon microelectrode arrays, such as **Cortical Labs' CL1** (launched March 2025, ~800,000 cultured neurons, evolving from *DishBrain*) and **FinalSpark's Neuroplatform**, as well as living insect olfactory biosensors (e.g., honeybee antennal-lobe gas sensors explored for breath cancer biomarkers) represent an adjacent **biohybrid / wetware** paradigm explored for pharmaceutical screening, neurotoxicity assays, biosensing, and closed-loop learning.[^commercial2026]

While frequently grouped with neuromorphics in popular media, biohybrid wetware relies on living biological cells rather than engineered silicon, memristive, organic, or photonic substrates, and is intentionally tracked outside the core 24 engineered neuromorphic verticals above.
{{% /callout %}}

## Explore Open Neuromorphic Resources {#explore-resources}

Use this applications map alongside our companion landscape article and community guides to explore the full stack:

{{< card-grid cols="2" >}}
{{< link-card href="/blog/research-landscape-neuromorphic-science/" title="Research Landscape of Neuromorphic Science" >}}Companion taxonomy map covering foundational disciplines, computational paradigms, and physical substrates.{{< /link-card >}}
{{< link-card href="/neuromorphic-computing/" title="Neuromorphic Computing Guide" >}}Canonical overview comparing von Neumann, GPU, and neuromorphic architectures across the full stack.{{< /link-card >}}
{{< link-card href="/neuromorphic-computing/hardware/" title="Neuromorphic Hardware Guide" >}}Compare specifications, publications, and availability across commercial and academic neuromorphic chips.{{< /link-card >}}
{{< link-card href="/neuromorphic-computing/software/" title="Neuromorphic Software Guide" >}}Browse open-source SNN frameworks, simulators, compilers, event-based data tools, and standardized benchmarking suites.{{< /link-card >}}
{{< link-card href="/neuromorphic-computing/initiatives/" title="Open Neuromorphic Initiatives" >}}Explore active working groups, shared benchmarks, educational series, and community-led open research infrastructure.{{< /link-card >}}
{{< link-card href="/neuromorphic-computing/research/" title="Open Neuromorphic Research (ONR)" >}}Peer-reviewed open research tracks, working groups, and collaborative technical challenges.{{< /link-card >}}
{{< /card-grid >}}

## Community Contributions & Taxonomy Maintenance

{{% callout variant="takeaway" title="Help Keep This Living Guide Accurate" %}}
This guide is maintained under the Open Neuromorphic Content Taxonomy Initiative, with ongoing domain-expert review and citation updates. Suggest new hardware-validated pilots, verified open-licensed primary DOIs, or vertical refinements in **#taxonomy-dev** on Discord.
{{% /callout %}}

{{< cta-button text="Join #taxonomy-dev on Discord" link="site-link:discord_invite" >}}

## Selected References {#references}

*Every academic publication listed below carries a verified permissive open license (`CC BY 4.0`, `CC0 1.0`, or `U.S. Government Work / Public Domain`) permitting reuse, adaptation, and redistribution with attribution. Note that open-access licenses do not automatically cover third-party figures or excerpts within an article; verify figure-level credit lines before reusing individual illustrations.*

[^christensen2022]: Christensen, D. V. et al. "2022 roadmap on neuromorphic computing and engineering." *Neuromorphic Computing and Engineering* 2(2), 022501 (2022). [doi:10.1088/2634-4386/ac4a83](https://doi.org/10.1088/2634-4386/ac4a83) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^chakrabartty2026]: Chakrabartty, S., Thakur, C. S. & Andreou, A. G. "What is neuromorphic about neuromorphic computing?" *Frontiers in Neuroscience* 20, 1980751 (Oct 14, 2026). [doi:10.3389/fnins.2026.1980751](https://doi.org/10.3389/fnins.2026.1980751) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^davies2021]: Davies, M., Wild, A., Orchard, G., Sandamirskaya, Y., Fonseca Guerra, G. A., Joshi, P., Plank, P. & Risbud, S. R. "Advancing Neuromorphic Computing With Loihi: A Survey of Results and Outlook." *Proceedings of the IEEE* 109(5), 911–934 (2021). [doi:10.1109/JPROC.2021.3067593](https://doi.org/10.1109/JPROC.2021.3067593) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^yang2023]: Yang, Y., Eshraghian, J. K., Truong, N. D., Nikpour, A. & Kavehei, O. "Neuromorphic deep spiking neural networks for seizure detection." *Neuromorphic Computing and Engineering* 3(1) (2023). [doi:10.1088/2634-4386/acbab8](https://doi.org/10.1088/2634-4386/acbab8) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^herbozo2024apl]: Herbozo Contreras, L. F., Huang, Z., Yu, L., Nikpour, A. & Kavehei, O. "Biological plausible algorithm for seizure detection: Toward AI-enabled electroceuticals at the edge." *APL Machine Learning* 2(2), 026114 (2024). [doi:10.1063/5.0192875](https://doi.org/10.1063/5.0192875) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^herbozo2025dlif]: Herbozo Contreras, L. F., Yu, L., Huang, Z., Zhang, Z., Nikpour, A. & Kavehei, O. "Tiny dLIF: a dendritic spiking neural network enabling a time-domain energy-efficient seizure detection system." *Neuromorphic Computing and Engineering* 5(1), 014015 (2025). [doi:10.1088/2634-4386/adc0b9](https://doi.org/10.1088/2634-4386/adc0b9) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^sharifshazileh2021]: Sharifshazileh, M., Burelo, K., Sarnthein, J. & Indiveri, G. "An electronic neuromorphic system for real-time detection of high frequency oscillations (HFO) in intracranial EEG." *Nature Communications* 12, 3095 (2021). [doi:10.1038/s41467-021-23342-2](https://doi.org/10.1038/s41467-021-23342-2) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^davidhi2026]: Davidhi, F., Costa, F., Kiseleva, A., Ledergerber, D., Imbach, L., Indiveri, G. & Sarnthein, J. "Real-time chirp-based seizure detection in human iEEG with neuromorphic hardware." *Neuromorphic Computing and Engineering* 6(3), 034008 (2026). [doi:10.1088/2634-4386/ae8d4f](https://doi.org/10.1088/2634-4386/ae8d4f) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^dfg537857806]: DFG GEPRIS Project #537857806: *NESPreS: Neuromorphic Epileptic Seizure Prediction System* (University Medical Center Freiburg / BrainLinks-BrainTools, PI Prof. Dr. Andreas Schulze-Bonhage & PD Dr.-Ing. Matthias Dümpelmann). | Source Type: Research Grant Record.

[^levi2018]: Levi, T., Bonifazi, P., Massobrio, P. & Chiappalone, M. "Closed-Loop Systems for Next-Generation Neuroprostheses." *Frontiers in Neuroscience* (2018). [doi:10.3389/fnins.2018.00026](https://doi.org/10.3389/fnins.2018.00026) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^pawlak2025]: Pawlak, W. A. & Howard, N. "Neuromorphic Algorithms for Brain Implants: A Review." *Frontiers in Neuroscience* 19, 1570104 (2025). [doi:10.3389/fnins.2025.1570104](https://doi.org/10.3389/fnins.2025.1570104) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^xie2020oect]: Xie, K., Wang, N., Lin, X. et al. "Organic electrochemical transistor arrays for real-time mapping of evoked neurotransmitter release in vivo." *eLife* 9, e50345 (2020). [doi:10.7554/eLife.50345](https://doi.org/10.7554/eLife.50345) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^ding2025oect]: Ding, Y. et al. "Aptamer-Mediated Artificial Synapses for Neuromorphic Modulation of Inflammatory Signaling via Organic Electrochemical Transistor." *Advanced Science* 12(40) (2025). [doi:10.1002/advs.202509545](https://doi.org/10.1002/advs.202509545) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^werner2016]: Werner, T., Vianello, E., Bichler, O., Garbin, D., Cattaert, D., Yvert, B., De Salvo, B. & Perniola, L. "Spiking Neural Networks Based on OxRAM Synapses for Real-Time Unsupervised Spike Sorting." *Frontiers in Neuroscience* 10, 474 (2016; PMC5093145). [doi:10.3389/fnins.2016.00474](https://doi.org/10.3389/fnins.2016.00474) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^melot2025]: Mélot, A., Wood, S. U. N., Coffinier, Y., Yger, P. & Alibart, F. "Unsupervised sparse coding-based spiking neural network for real-time spike sorting." *Neuromorphic Computing and Engineering* 5(3), 034015 (2025). [doi:10.1088/2634-4386/ae006b](https://doi.org/10.1088/2634-4386/ae006b) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^mohan2025]: Mohan, V., Tay, W. P. & Basu, A. "Towards neuromorphic compression based neural sensing for next-generation wireless implantable brain-machine interface." *Neuromorphic Computing and Engineering* 5(1), 014004 (2025). [doi:10.1088/2634-4386/adad10](https://doi.org/10.1088/2634-4386/adad10) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^russo2026]: Russo, P., He, Y., Romme, J., Traferro, S., van Schaik, G.-J., Liaw, H.-P., Ren, Z., Gao, Z., Dolmans, G. & Liu, Y.-H. "Event-based SerDes telemetry network for distributed brain computer interfaces." *Neuromorphic Computing and Engineering* 6(1), 014001 (2026; published Dec 31, 2025). [doi:10.1088/2634-4386/ae2cc2](https://doi.org/10.1088/2634-4386/ae2cc2) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^song2025mfsnn]: Song, Y., Han, L., Zhang, T. & Xu, B. "Multiscale fusion enhanced spiking neural network for invasive BCI neural signal decoding." *Frontiers in Neuroscience* 19, 1551656 (2025). [doi:10.3389/fnins.2025.1551656](https://doi.org/10.3389/fnins.2025.1551656) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^boi2016]: Boi, F., Moraitis, T., De Feo, V., Diotalevi, F., Bartolozzi, C., Indiveri, G. & Vato, A. "A bidirectional brain-machine interface featuring a neuromorphic hardware decoder." *Frontiers in Neuroscience* 10, 563 (2016). [doi:10.3389/fnins.2016.00563](https://doi.org/10.3389/fnins.2016.00563) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^saliminezhad2019]: Salimi-Nezhad, N., Ilbeigi, E., Amiri, M., Falotico, E. & Laschi, C. "A Digital Hardware System for Spiking Network of Tactile Afferents." *Frontiers in Neuroscience* (2019). [doi:10.3389/fnins.2019.01330](https://doi.org/10.3389/fnins.2019.01330) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^yoon2018]: Yoon, J. H., Wang, Z., Kim, K. M. et al. "An artificial nociceptor based on a diffusive memristor." *Nature Communications* 9(1), 417 (2018). [doi:10.1038/s41467-017-02572-3](https://doi.org/10.1038/s41467-017-02572-3) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^zhang2020]: Zhang, X., Zhuo, Y., Luo, Q. et al. "An artificial spiking afferent nerve based on Mott memristors for neurorobotics." *Nature Communications* 11(1), 51 (2020). [doi:10.1038/s41467-019-13827-6](https://doi.org/10.1038/s41467-019-13827-6) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^wang2025softhand]: Wang, F., Fu, X., Thakor, N. & Cheng, G. "Human-Inspired Soft Anthropomorphic Hand System for Neuromorphic Object and Pose Recognition Using Multimodal Signals." *arXiv:2509.02275* (Sept 2025). [arXiv:2509.02275](https://arxiv.org/abs/2509.02275) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^fnins2022cochlea]: Binaural auditory processing with cochlear implants. *Frontiers in Neuroscience* 16, 1021541 (2022). [doi:10.3389/fnins.2022.1021541](https://doi.org/10.3389/fnins.2022.1021541) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^fncel2022retina]: "Artificial Visual Information Produced by Retinal Prostheses." *Frontiers in Cellular Neuroscience* (2022). [doi:10.3389/fncel.2022.911754](https://doi.org/10.3389/fncel.2022.911754) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^ding2026]: Ding, C. & Tian, J. "Neuromorphic Cardiac Sensing: A Bio-Inspired Spiking Neural Network with Sensory-Adaptive Encoding for Energy-Efficient Arrhythmia Detection from ECG and PPG Signals" (BioSpike-Net). *Biomimetics* 11(8), 543 (Aug 2026; PMC13509974). [doi:10.3390/biomimetics11080543](https://doi.org/10.3390/biomimetics11080543) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^wang2023]: Wang, S., Chen, X., Zhao, C., Kong, Y., Lin, B., Wu, Y., Bi, Z., Xuan, Z., Li, T., Li, Y., Zhang, W., Ma, E., Wang, Z. & Ma, W. "An organic electrochemical transistor for multi-modal sensing, memory and processing" (156x5 cv-OECT). *Nature Electronics* 6(4), 281–291 (2023). [doi:10.1038/s41928-023-00950-y](https://doi.org/10.1038/s41928-023-00950-y) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^fu2026]: Fu, T., Yang, R., Weires, M., Yin, J., Liao, Y. & Guo, Y. "Stretchable neuromorphic electronics for future human-integrated intelligence." *International Journal of Extreme Manufacturing* 8(4), 042001 (2026). [doi:10.1088/2631-7990/ae5004](https://doi.org/10.1088/2631-7990/ae5004) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^mdpi2026cardiac]: Alinsaif, S. "Neuromorphic Computing for Long-Term Cardiac Health: A Review of Spiking Neural Networks in Low-Power Wearable Electronics." *Electronics* 15(6), 1179 (Mar 12, 2026). [doi:10.3390/electronics15061179](https://doi.org/10.3390/electronics15061179) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^mdpi2026biomed]: Kanna, R. K., Balraj, B., Bharathi, M. & Ayyasamy, R. K. "Nanoscale Switching Materials for Biomedical Neuromorphic Computing: Mechanisms, Evidence Boundaries and Cross-Layer Benchmarks." *Micro* 7(1), 6 (published Dec 28, 2026). [MDPI](https://www.mdpi.com/2673-8023/7/1/6) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^mdpi2025neuroimaging]: Garcia-Palencia, O., Fernandez, J., Shim, V., Kasabov, N. K. et al. "Spiking Neural Networks for Multimodal Neuroimaging: A Comprehensive Review of Current Trends and the NeuCube Brain-Inspired Architecture." *Bioengineering* 12(6), 628 (June 9, 2025). [doi:10.3390/bioengineering12060628](https://doi.org/10.3390/bioengineering12060628) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^fu2022cancer]: Fu, Q. & Dong, H. "Spiking Neural Network Based on Multi-Scale Saliency Fusion for Breast Cancer Detection." *Entropy* 24(11), 1543 (2022). [doi:10.3390/e24111543](https://doi.org/10.3390/e24111543) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^bartolozzi2022]: Bartolozzi, C., Indiveri, G. & Donati, E. "Embodied neuromorphic intelligence." *Nature Communications* 13, 1024 (2022). [doi:10.1038/s41467-022-28487-2](https://doi.org/10.1038/s41467-022-28487-2) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^amaya2023peg]: Amaya, C. & von Arnim, A. "Neurorobotic reinforcement learning for domains with parametrical uncertainty." *Frontiers in Neurorobotics* 17, 1239581 (Oct 24, 2023). [doi:10.3389/fnbot.2023.1239581](https://doi.org/10.3389/fnbot.2023.1239581) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^ehrlich2022arm]: Ehrlich, M., Zaidel, Y. et al. "Adaptive control of a wheelchair mounted robotic arm with neuromorphically integrated velocity readings and online-learning." *Frontiers in Neuroscience* 16, 1007736 (Sept 29, 2022). [doi:10.3389/fnins.2022.1007736](https://doi.org/10.3389/fnins.2022.1007736) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^dewolf2020]: DeWolf, T., Jaworski, P. & Eliasmith, C. "Nengo and low-power AI hardware for robust, embedded neurorobotics." *Frontiers in Neurorobotics* 14, 568359 (2020). [doi:10.3389/fnbot.2020.568359](https://doi.org/10.3389/fnbot.2020.568359) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^dewolf2023loihi]: DeWolf, T. et al. "Neuromorphic control of a simulated 7-DOF arm using Loihi." *Neuromorphic Computing and Engineering* 3(1) (Feb 2023). [doi:10.1088/2634-4386/acb286](https://doi.org/10.1088/2634-4386/acb286) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^milde2017]: Milde, M. B., Blum, H., Dietmüller, A., Sumislawska, D., Conradt, J., Indiveri, G. & Sandamirskaya, Y. "Obstacle Avoidance and Target Acquisition for Robot Navigation Using a Mixed Signal Analog/Digital Neuromorphic Processing System." *Frontiers in Neurorobotics* 11, 28 (2017). [doi:10.3389/fnbot.2017.00028](https://doi.org/10.3389/fnbot.2017.00028) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^angelidis2021]: Angelidis, E., Buchholz, E., Arreguit, J., Rougé, A., Stewart, T., von Arnim, A., Knoll, A. & Ijspeert, A. "A spiking central pattern generator for the control of a simulated lamprey robot running on SpiNNaker and Loihi neuromorphic boards." *Neuromorphic Computing and Engineering* 1(1), 014005 (2021). [doi:10.1088/2634-4386/ac1b76](https://doi.org/10.1088/2634-4386/ac1b76) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^garciasebastian2022]: García-Sebastián, L. M., Ponce-Ponce, V. H., Sossa, H., Rubio-Espino, E. & Martínez-Navarro, J. A. "Neuromorphic Signal Filter for Robot Sensoring." *Frontiers in Neurorobotics* 16, 905313 (2022). [doi:10.3389/fnbot.2022.905313](https://doi.org/10.3389/fnbot.2022.905313) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^akanbi2026uav]: Akanbi, I. & Ayomoh, M. "Event-Based Vision Application on Autonomous Unmanned Aerial Vehicle: A Systematic Review of Prospects and Challenges." *Sensors* 26(1), 81 (Dec 22, 2025 / Jan 2026). [doi:10.3390/s26010081](https://doi.org/10.3390/s26010081) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^cuadrado2023of]: Cuadrado, J., Rançon, U., Cottereau, B. R., Barranco, F. & Masquelier, T. "Optical flow estimation from event-based cameras and spiking neural networks." *Frontiers in Neuroscience* 17, 1160034 (2023). [doi:10.3389/fnins.2023.1160034](https://doi.org/10.3389/fnins.2023.1160034) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^vonarnim2024uav]: von Arnim, A., Lecomte, J., Elosegui Borras, N., Woźniak, S. & Pantazi, A. "Dynamic event-based optical identification and communication." *Frontiers in Neurorobotics* 18, 1290965 (Feb 12, 2024). [doi:10.3389/fnbot.2024.1290965](https://doi.org/10.3389/fnbot.2024.1290965) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^zheng2025drone]: Zheng, J. et al. "Motion feature extraction using magnocellular-inspired spiking neural networks for drone detection." *Frontiers in Computational Neuroscience* 19, 1452203 (Jan 2025). [doi:10.3389/fncom.2025.1452203](https://doi.org/10.3389/fncom.2025.1452203) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^fang2026uoisac]: Fang, C., Xie, Y., Huang, D., Li, S. & Wang, K. "An event-based camera-enabled underwater optical integrated sensing and communication system." *Frontiers in Marine Science* (Sept 9, 2026). [doi:10.3389/fmars.2026.1938813](https://doi.org/10.3389/fmars.2026.1938813) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^afrl2024space]: U.S. Air Force Research Laboratory (AFRL), *Neuromorphic Computing for Space* technical factsheet (NICS+ 6.2 / FalconSAT-X ANTE). | License: U.S. Government Work / Public Domain.

[^lagunas2024satcom]: Lagunas, E., Ortiz, F. G., Eappen, G., Daoud, S., Martins, W. A., Querol, J., Chatzinotas, S., Skatchkovsky, N., Rajendran, B. & Simeone, O. "Performance Evaluation of Neuromorphic Hardware for Onboard Satellite Communication Applications." *IEEE Wireless Communications* 31(6), 78–84 (2024); [arXiv:2401.06911](https://arxiv.org/abs/2401.06911) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^esa2022neurosatcom]: European Space Agency (ESA) RNC Program: *Neuro SatCom* (Ortiz et al., ICSSC 2022). | Source Type: Funded Program Record.

[^mcharg2022]: McHarg, M. G., Balthazor, R. L., McReynolds, B. J., Howe, D. H., Maloney, C. J., O'Keefe, D., Bam, R., Wilson, G., Karki, P., Marcireau, A. & Cohen, G. "Falcon Neuro: an event-based sensor on the International Space Station." *Optical Engineering* 61(8), 085105 (2022). [doi:10.1117/1.OE.61.8.085105](https://doi.org/10.1117/1.OE.61.8.085105) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^usafa2024]: McHarg, M. G., Jones, I. R., Wilcox, Z., Balthazor, R. L., Marcireau, A. & Cohen, G. "Falcon Neuro space-based observations of lightning using event-based sensors." *Frontiers in Remote Sensing* 5, 1436898 (Sept 13, 2024). [doi:10.3389/frsen.2024.1436898](https://doi.org/10.3389/frsen.2024.1436898) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^ralph2022ssa]: Ralph, N., Joubert, D., Jolley, A., Afshar, S., Tothill, N., van Schaik, A. & Cohen, G. "Real-Time Event-Based Unsupervised Feature Consolidation and Tracking for Space Situational Awareness." *Frontiers in Neuroscience* 16, 821157 (2022). [doi:10.3389/fnins.2022.821157](https://doi.org/10.3389/fnins.2022.821157) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^afshar2019]: Afshar, S., Nicholson, A. P., van Schaik, A. & Cohen, G. "Event-Based Object Detection and Tracking for Space Situational Awareness." *IEEE Sensors Journal* 20(24), 15117–15132 (Dec 2020). [doi:10.1109/JSEN.2020.3009687](https://doi.org/10.1109/JSEN.2020.3009687) ([arXiv:1911.08730](https://arxiv.org/abs/1911.08730)) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^eu2025astraware]: European Innovation Council (EIC) Pathfinder Grant 101221404: *AstrAware* (Politecnico di Milano / Arcsec). | Source Type: Funded Program / Grant Record.

[^shariff2024]: Shariff, W., Kielty, P., Lemley, J. & Corcoran, P. "Spiking-DD: Neuromorphic Event Camera based Driver Distraction Detection with Spiking Neural Network." *arXiv:2407.20633* (2024). [arXiv:2407.20633](https://arxiv.org/abs/2407.20633) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^adra2025]: Adra, M., Melcarne, S., Mirabet-Herranz, N. & Dugelay, J.-L. "Event-based solutions for human-centered applications: a comprehensive review." *Frontiers in Signal Processing* 5, 1585242 (2025). [doi:10.3389/frsip.2025.1585242](https://doi.org/10.3389/frsip.2025.1585242) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^lopezrandulfe2021]: López-Randulfe, J., Duswald, T., Bing, Z. & Knoll, A. "Spiking Neural Network for Fourier Transform and Object Detection for Automotive Radar." *Frontiers in Neurorobotics* 15, 688344 (2021). [doi:10.3389/fnbot.2021.688344](https://doi.org/10.3389/fnbot.2021.688344) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^smagulova2025ad]: Smagulova, K., Elsheikh, A., Silva, D. A., Fouda, M. E. & Eltawil, A. M. "End-to-end event-based object detection in autonomous driving." *Frontiers in Robotics and AI* 12, 1674421 (2025). [doi:10.3389/frobt.2025.1674421](https://doi.org/10.3389/frobt.2025.1674421) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^cazzato2024]: Cazzato, D. & Bono, F. "An Application-Driven Survey on Event-Based Neuromorphic Computer Vision." *Information* 15(8), 472 (2024). [doi:10.3390/info15080472](https://doi.org/10.3390/info15080472) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^cimarelli2025]: Cimarelli, C., Millan-Romera, J. A., Voos, H. & Sanchez-Lopez, J. L. "Hardware, Algorithms, and Applications of the Neuromorphic Vision Sensor: A Review." *Sensors* 25(19), 6208 (2025). [doi:10.3390/s25196208](https://doi.org/10.3390/s25196208) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^shiba2025evlc]: Shiba, S., Kong, Q. & Kobori, N. "E-VLC: A Real-World Dataset for Event-based Visible Light Communication And Localization." *IEEE/CVF CVPR Workshops* (2025); [arXiv:2504.18521](https://arxiv.org/abs/2504.18521) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^mia2025cyber]: Mia, M. Z. A., Bal, M., Lu, S., Nishibuchi, G. M., Chelian, S., Vasan, S. & Sengupta, A. "Neuromorphic Cybersecurity with Semi-supervised Lifelong Learning." *ACM ICONS* (2025); [arXiv:2508.04610](https://arxiv.org/abs/2508.04610) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^annamalai2021evan]: Annamalai, L., Chakraborty, A. & Thakur, C. S. "EvAn: Neuromorphic Event-Based Sparse Anomaly Detection." *Frontiers in Neuroscience* 15, 699003 (2021). [doi:10.3389/fnins.2021.699003](https://doi.org/10.3389/fnins.2021.699003) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^aicowboys2026]: The AI Cowboys (San Antonio, TX): *"Offline and Edge AI Statistics 2026"* (Dec 6, 2026; single-workload hybrid Jetson + Akida 9 W vs. 120 W lab report), [theaicowboys.com](https://www.theaicowboys.com) | Source Type: Independent Lab Disclosure (non-peer-reviewed).

[^navysbir2026]: U.S. Navy SBIR `DON27BZ02-NV009` (Nov 2026): *MINSC* (Multispectral Integrated Neuromorphic Sensing and Communications). | Source Type: Government Solicitation.

[^rfphotonic2025]: Davis III, R., Chen, Z., Hamerly, R. & Englund, D. "RF-photonic deep learning processor with Shannon-limited data movement." *Science Advances* 11(24), eadt3558 (June 11, 2025; PMC12153973). [doi:10.1126/sciadv.adt3558](https://doi.org/10.1126/sciadv.adt3558) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^dennler2021]: Dennler, N., Haessig, G., Cartiglia, M. & Indiveri, G. "Online Detection of Vibration Anomalies Using Balanced Spiking Neural Networks." *IEEE AICAS* (2021); [arXiv:2106.00687](https://arxiv.org/abs/2106.00687) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^zhu2025cni]: Zhu, S., Yin, Q., Wang, C., Huang, J. & Lam, E. Y. "Ultrafast Dynamic Defect Inspection With Computational Neuromorphic Imaging." *Advanced Science* 12(44), e10338 (Nov 2025). [doi:10.1002/advs.202510338](https://doi.org/10.1002/advs.202510338) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^kruger2026cni]: Kruger, N., Ralph, N. O., Cohen, G. & Hurley, P. "Optical linear systems framework for event sensing and computational neuromorphic imaging." *Frontiers in Neuroscience* 20, 1831543 (May 2026). [doi:10.3389/fnins.2026.1831543](https://doi.org/10.3389/fnins.2026.1831543) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^demertzis2022grid]: Demertzis, K., Taketzis, D. & Skianis, C. "An Ensemble Transfer Learning Spiking Immune System for Adaptive Smart Grid Protection." *Energies* 15(12), 4398 (2022). [doi:10.3390/en15124398](https://doi.org/10.3390/en15124398) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^lu2024]: Lu, S. & Xiao, X. "Neuromorphic Computing for Smart Agriculture." *Agriculture* 14(11), 1977 (Nov 2024). [doi:10.3390/agriculture14111977](https://doi.org/10.3390/agriculture14111977) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^mdpi2026ag5]: Taha, M. F., Wang, Y., Zhang, Z. & Mao, H. "Agriculture 5.0: A Comprehensive Review of Enabling Technologies." *Agronomy* 16(23), 2481 (Dec 7, 2026). [doi:10.3390/agronomy16232481](https://doi.org/10.3390/agronomy16232481) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^tayarani2021]: Tayarani-Najaran, M.-H. & Schmuker, M. "Event-based sensing and signal processing in the visual, auditory, and olfactory domain: A review." *Frontiers in Neural Circuits* 15, 610446 (2021). [doi:10.3389/fncir.2021.610446](https://doi.org/10.3389/fncir.2021.610446) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^cai2025event2audio]: Cai, M., Galor, D., Kohli, A. P. S., Yates, J. L. & Waller, L. "Event2Audio: Event-Based Optical Vibration Sensing." *IEEE ICCP* (2025); [arXiv:2507.03273](https://arxiv.org/abs/2507.03273) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^simpsi2026spell]: Simpsi, A., Lenz, G., Sheik, S. et al. "SpELL: a fully spiking event-based eye-tracking network for neuromorphic hardware." *Neuromorphic Computing and Engineering* 6(4) (Nov 2026). [doi:10.1088/2634-4386/aeb8b9](https://doi.org/10.1088/2634-4386/aeb8b9) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^xue2024enose]: Xue, Y., Mou, S., Chen, C., Yu, W., Wan, H., Zhuang, L. & Wang, P. "A Novel Electronic Nose Using Biomimetic Spiking Neural Network for Mixed Gas Recognition." *Chemosensors* 12(7), 139 (2024). [doi:10.3390/chemosensors12070139](https://doi.org/10.3390/chemosensors12070139) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^dennler2025olfaction]: Dennler, N., True, A., van Schaik, A. & Schmuker, M. "Neuromorphic principles for machine olfaction." *Neuromorphic Computing and Engineering* 5, 023001 (2025). [doi:10.1088/2634-4386/add0dc](https://doi.org/10.1088/2634-4386/add0dc) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^pmcrad2024]: Canales-Verdial, J. I., Wagner, J. R., Schmucker, L. A., Wetzel, M., Proctor, P., Carson, M., Meng, J., Harris, C. T., Teuscher, C., Osiński, M. & Zarkesh-Ha, P. "Energy-Efficient Neuromorphic Architectures for Nuclear Radiation Detection Applications." *Sensors* 24(7), 2144 (March 2024; PMC11014144). [doi:10.3390/s24072144](https://doi.org/10.3390/s24072144) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^nicholson2024osti]: Nicholson, A. D., Witherspoon, B., Swinney, M., Young, A., Patel, K., Schuman, C. D., Ghawaly, J. & Prins, N. "OR22-Neuromorphic Rad Detector-PD3Ra (Final Report)." Oak Ridge National Laboratory / U.S. DOE OSTI (Aug 2024). [doi:10.2172/2434364](https://doi.org/10.2172/2434364) | License: U.S. Government / DOE OSTI Open Report.

[^li2026kws]: Li, X., Liu, Y. & Zheng, L. "Towards Lightweight Spiking Neural Networks with Learnable Synaptic Delays for Streamable Keyword Spotting." *Sensors* 26(14), 4514 (July 2026). [doi:10.3390/s26144514](https://doi.org/10.3390/s26144514) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^chundi2021kws]: Chundi, P. K., Wang, D., Kim, S. J., Yang, M., Cerqueira, J. P., Kang, J., Jung, S., Kim, S. & Seok, M. "Always-On Sub-Microwatt Spiking Neural Network Based on Spike-Driven Clock- and Power-Gating for an Ultra-Low-Power Intelligent Device." *Frontiers in Neuroscience* 15, 684113 (2021). [doi:10.3389/fnins.2021.684113](https://doi.org/10.3389/fnins.2021.684113) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^timcheck2023]: Timcheck, J., Shrestha, S. B., Ben Dayan Rubin, D., Kupryjanow, A., Orchard, G., Pindor, L., Shea, T. & Davies, M. "The Intel Neuromorphic DNS Challenge." *Neuromorphic Computing and Engineering* 3(3), 034005 (2023). [doi:10.1088/2634-4386/ace737](https://doi.org/10.1088/2634-4386/ace737) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^abreu2025]: Abreu, S., Shrestha, S. B., Zhu, R.-J. & Eshraghian, J. "Neuromorphic Principles for Efficient Large Language Models on Intel Loihi 2." *ICLR 2025 SCOPE Workshop*; [arXiv:2503.18002](https://arxiv.org/abs/2503.18002) (Mar 25, 2025) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^nmdlm2026]: Wu, D., Ruah, C., Chen, J., Rajendran, B. & Simeone, O. "Neuromorphic Diffusion Language Models: Addressing Compute and Memory Bottlenecks via Sparsity and Block Denoising." *IEEE SiPS* (2026); [arXiv:2607.24841](https://arxiv.org/abs/2607.24841) (July 24, 2026) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^doe2024ascr]: U.S. Department of Energy (DOE) ASCR, *2024 Neuromorphic Computing for Science Workshop Report* (Sept 2024; Adam, Kenyon, Potok, Pino). | License: U.S. Government Work / Public Domain.

[^doe2026ionic]: U.S. Department of Energy (DOE) review on neuromorphic ionic computing (May 2026; Aluru, Darling, Elam). | License: U.S. Government Work / Public Domain.

[^aplml2023]: Kösters, D. J., Kortman, B. A., Boybat, I., Ferro, E., Dolas, S., Ruiz de Austri, R., Kwisthout, J., Hilgenkamp, H., Rasing, T., Riel, H., Sebastian, A., Caron, S. & Mentink, J. H. "Benchmarking energy consumption and latency for neuromorphic computing in condensed matter and particle physics." *APL Machine Learning* 1, 016101 (2023). [doi:10.1063/5.0116699](https://doi.org/10.1063/5.0116699) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^kulkarni2023hep]: Kulkarni, S. R., Young, A., Date, P., Miniskar, N. R., Vetter, J. S., Fahim, F., Parpillon, B., Dickinson, J., Tran, N., Yoo, J., Mills, C., Swartz, M., Maksimovic, P., Schuman, C. D. & Bean, A. "On-Sensor Data Filtering using Neuromorphic Computing for High Energy Physics Experiments." *ACM ICONS* (2023); [arXiv:2307.11242](https://arxiv.org/abs/2307.11242) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^nasif2025]: Nasif, S. M., Jahin, M. A. & Mridha, M. F. "Reinforcement-Guided Hyper-Heuristic Hyperparameter Optimization for Fair and Explainable Spiking Neural Network-Based Financial Fraud Detection." *Knowledge-Based Systems* 341, 115814 (2026); [arXiv:2508.16915](https://arxiv.org/abs/2508.16915) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^dauda2026]: Dauda, M. "Governance-Aware Neuromorphic AI for Financial Fraud Detection Using AMK–HACE NeuroGov." *Preprints.org* (Dec 9, 2026; non-peer-reviewed preprint). [doi:10.20944/preprints202612.0983.v1](https://doi.org/10.20944/preprints202612.0983.v1) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^posn2025]: Haider, M. Z., Ghouri, M. U., Noreen, T. & Salman, M. "Proof-of-Spiking-Neurons (PoSN): Neuromorphic Consensus for Next-Generation Blockchains." *IEEE COMCOMAP* (2025); [arXiv:2511.02868](https://arxiv.org/abs/2511.02868) (Nov 3, 2025) | License: [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).

[^mdpi2025neuhh]: Danach, K., Harb, H., Amine, S. & Belhor, M. "NeuHH: A Neuromorphic-Inspired Hyper-Heuristic Framework for Solving the Capacitated Single-Allocation p-Hub Location Routing Problem." *Vehicles* 7(2), 61 (June 17, 2025). [doi:10.3390/vehicles7020061](https://doi.org/10.3390/vehicles7020061) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^yang2022wfl]: Yang, H., Lam, K.-Y., Xiao, L., Xiong, Z., Hu, H., Niyato, D. & Poor, H. V. "Lead federated neuromorphic learning for wireless edge artificial intelligence." *Nature Communications* 13(1), 4269 (2022). [doi:10.1038/s41467-022-32020-w](https://doi.org/10.1038/s41467-022-32020-w) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^lee2024wsn]: Lee, J., Lee, A. H., Leung, V., Laiwalla, F., Lopez-Gordo, F. J., Larson, L. & Nurmikko, A. "An asynchronous wireless network for capturing event-driven data from large populations of autonomous sensors." *Nature Electronics* 7, 313–324 (2024; PMC11078753). [doi:10.1038/s41928-024-01134-y](https://doi.org/10.1038/s41928-024-01134-y) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^eu2025spikehero]: EU Horizon / Fraunhofer IIS Project *SpikeHERO* (launched Oct 1, 2025). | Source Type: Funded Program / Grant Record.

[^elshair2025mevdt]: El Shair, Z. A. & Rawashdeh, S. A. "MEVDT: Multi-Modal Event-Based Vehicle Detection and Tracking Dataset." *Data in Brief* 58, 111205 (2025). [doi:10.1016/j.dib.2024.111205](https://doi.org/10.1016/j.dib.2024.111205) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^aimone2022]: Aimone, J. B. et al. "A review of non-cognitive applications for neuromorphic computing." *Neuromorphic Computing and Engineering* 2(3), 032003 (2022). [doi:10.1088/2634-4386/ac889c](https://doi.org/10.1088/2634-4386/ac889c) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^theilman2025]: Theilman, B. H. & Aimone, J. B. "Solving sparse finite element problems on neuromorphic hardware." *Nature Machine Intelligence* 7(11), 1845–1857 (Nov 2025). [doi:10.1038/s42256-025-01143-2](https://doi.org/10.1038/s42256-025-01143-2) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^pierro2024]: Pierro, A., Stratmann, P., Fonseca Guerra, G. A., Risbud, S., Shea, T., Mangalore, A. R. & Wild, A. "Solving QUBO on the Loihi 2 Neuromorphic Processor." *arXiv:2408.03076* (Aug 6, 2024). [arXiv:2408.03076](https://arxiv.org/abs/2408.03076) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^fonsecaguerra2017]: Fonseca Guerra, G. A. & Furber, S. B. "Using stochastic spiking neural networks on SpiNNaker to solve constraint satisfaction problems." *Frontiers in Neuroscience* 11, 714 (2017). [doi:10.3389/fnins.2017.00714](https://doi.org/10.3389/fnins.2017.00714) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^fahimi2021]: Fahimi, Z., Mahmoodi, M. R., Nili, H., Polishchuk, V. & Strukov, D. B. "Combinatorial optimization by weight annealing in memristive Hopfield networks." *Scientific Reports* 11, 16383 (2021). [doi:10.1038/s41598-020-78944-5](https://doi.org/10.1038/s41598-020-78944-5) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^jiang2023mem]: Jiang, M., Shan, K., He, C. & Li, C. "Efficient combinatorial optimization by quantum-inspired parallel annealing in analogue memristor crossbar." *Nature Communications* 14, 5927 (2023). [doi:10.1038/s41467-023-41647-2](https://doi.org/10.1038/s41467-023-41647-2) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^yin2024fe]: Yin, X., Qian, Y., Vardar, A., Günther, M., Müller, F. et al. "Ferroelectric compute-in-memory annealer for combinatorial optimization problems." *Nature Communications* 15(1), 2419 (2024). [doi:10.1038/s41467-024-46640-x](https://doi.org/10.1038/s41467-024-46640-x) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^mangalore2024]: Mangalore, A. R., Fonseca Guerra, G. A., Risbud, S. R., Stratmann, P. & Wild, A. "Neuromorphic Quadratic Programming for Efficient and Scalable Model Predictive Control: Towards Advancing Speed and Energy Efficiency in Robotic Control." *IEEE Robotics & Automation Magazine* 32(2), 69–79 (2024/2025). [doi:10.1109/MRA.2024.3415005](https://doi.org/10.1109/MRA.2024.3415005) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^wang2025flywire]: Wang, F., Theilman, B. H., Rothganger, F., Severa, W., Vineyard, C. M. & Aimone, J. B. "Neuromorphic Simulation of Drosophila Melanogaster Brain Connectome on Loihi 2." *arXiv:2508.16792* (Aug 22, 2025). [arXiv:2508.16792](https://arxiv.org/abs/2508.16792) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^diao2024microgrid]: Diao, X., Song, Y., Sahoo, S. & Li, Y. "Neuromorphic Event-Driven Semantic Communication in Microgrids." *IEEE Transactions on Smart Grid* (2024); [arXiv:2402.18390](https://arxiv.org/abs/2402.18390) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^ye2025grid]: Ye, A., Xu, D., Li, Y., Du, J., Wu, Z. & Tang, J. "Neuromorphic energy economics: toward biologically inspired and sustainable power market design." *Frontiers in Computational Neuroscience* 19, 1597038 (2025). [doi:10.3389/fncom.2025.1597038](https://doi.org/10.3389/fncom.2025.1597038) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^jiang2017]: Jiang, H., Belkin, D., Savel'ev, S. E. et al. "A novel true random number generator based on a stochastic diffusive memristor." *Nature Communications* 8(1), 882 (2017). [doi:10.1038/s41467-017-00869-x](https://doi.org/10.1038/s41467-017-00869-x) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^buchel2022adv]: Büchel, J., Lenz, G., Hu, Y., Sheik, S. & Sorbaro, M. "Adversarial attacks on spiking convolutional neural networks for event-based vision." *Frontiers in Neuroscience* 16, 1068193 (2022). [doi:10.3389/fnins.2022.1068193](https://doi.org/10.3389/fnins.2022.1068193) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^nagarajan2022fi]: Nagarajan, K., Li, J., Ensan, S. S., Kannan, S. & Ghosh, S. "Fault Injection Attacks in Spiking Neural Networks and Countermeasures." *Frontiers in Nanotechnology* 3, 801999 (2022). [doi:10.3389/fnano.2021.801999](https://doi.org/10.3389/fnano.2021.801999) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^nagarajan2023scann]: Nagarajan, K., Roy, R., Topaloglu, R. O., Kannan, S. & Ghosh, S. "SCANN: Side Channel Analysis of Spiking Neural Networks." *Cryptography* 7(2), 17 (2023). [doi:10.3390/cryptography7020017](https://doi.org/10.3390/cryptography7020017) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^elsrouji2022]: El Srouji, L., Krishnan, A., Ravichandran, R., Lee, Y., On, M., Xiao, X. & Yoo, S. J. B. "Photonic and optoelectronic neuromorphic computing." *APL Photonics* 7(5), 051101 (2022). [doi:10.1063/5.0072090](https://doi.org/10.1063/5.0072090) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^huang2021fiber]: Huang, C., Fujisawa, S., Ferreira de Lima, T., Tait, A. N., Blow, E. C., Tian, Y., Bilodeau, S., Jha, A., Yaman, F., Peng, H.-T., Batshon, H. G., Shastri, B. J., Inada, Y., Wang, T. & Prucnal, P. R. "Silicon photonic-electronic neural network for fibre nonlinearity compensation." *Nature Electronics* 4(11), 837–844 (2021); [arXiv:2110.12833](https://arxiv.org/abs/2110.12833) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^ma2023photonic]: Ma, C., Van Kerrebrouck, J., Deng, H., Sackesyn, S., Gooskens, E., Bai, B., Dambre, J. & Bienstman, P. "Integrated Photonic Reservoir Computing with All-optical Readout." *arXiv:2306.15845* (June 2023). [arXiv:2306.15845](https://arxiv.org/abs/2306.15845) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^pmcshm2022]: Vathakkattil Joseph, G. & Pakrashi, V. "Spiking Neural Networks for Structural Health Monitoring." *Sensors* 22(23), 9245 (Nov 28, 2022; PMC9740015). [doi:10.3390/s22239245](https://doi.org/10.3390/s22239245) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^fi2021shm]: Near-sensor SNN structural health monitoring. *Future Internet* (2021). [doi:10.3390/fi13080219](https://doi.org/10.3390/fi13080219) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^gebler2026insect]: Gebler, C. et al. "DVS-StereoInsect: experimental evaluation of an event-based stereo dataset for foreground-background insect segmentation." *Pattern Analysis and Applications* 29(3) (June 2026). [doi:10.1007/s10044-026-01708-w](https://doi.org/10.1007/s10044-026-01708-w) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^radioastro2026snd]: Magro, A. "Neuromorphic Dedispersion for Fast Radio Burst Detection" (v1: "Spiking Neural Dedispersion: A Neuromorphic Fast Radio Burst Detection Pipeline"). *arXiv:2606.15361* (June 13, 2026; v2 Nov 30, 2026). [arXiv:2606.15361](https://arxiv.org/abs/2606.15361) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^radioastro2025rfi]: Pritchard, N. J., Wicenec, A., Bennamoun, M. & Dodson, R. "Spiking Neural Networks for Radio Frequency Interference Detection in Radio Astronomy." *Communications Physics* 8(1), 517 (2025). [doi:10.1038/s42005-025-02420-7](https://doi.org/10.1038/s42005-025-02420-7) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^pritchard2026xylo]: Pritchard, N. J., Wicenec, A., Dodson, R., Bennamoun, M. & Muir, D. R. "Neuromorphic astronomy: an end-to-end SNN pipeline for RFI detection on hardware." *Neuromorphic Computing and Engineering* 6(2), 024019 (2026). [doi:10.1088/2634-4386/ae6d30](https://doi.org/10.1088/2634-4386/ae6d30) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^dudas2023qrc]: Dudas, J., Carles, B., Plouet, E., Mizrahi, F. A., Grollier, J. & Marković, D. "Quantum reservoir computing implementation on coherently coupled quantum oscillators." *npj Quantum Information* 9, 64 (2023). [doi:10.1038/s41534-023-00734-4](https://doi.org/10.1038/s41534-023-00734-4) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^carles2026qrc]: Carles, B., Dudas, J., Balembois, L., Grollier, J. & Marković, D. "Experimental quantum reservoir computing with a single superconducting transmon coupled to a microwave resonator." *Physical Review Applied* 25, 054005 (2026). [doi:10.1103/fmm7-3qm9](https://doi.org/10.1103/fmm7-3qm9) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^burgess2025qrc]: Burgess, A. & Florescu, M. "Quantum neuromorphic computing with noisy quantum systems." *arXiv:2211.08567v2* (Sept 2025). [arXiv:2211.08567](https://arxiv.org/abs/2211.08567) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^ercim2026]: Settino, J., Vinci, A. & Mastroianni, C. "Quantum Neuromorphic Computing." *ERCIM News* No. 146, pp. 13–14 (Sept 24, 2026; summarizing *Phys. Rev. Applied* 24, 024019, 2025, [doi:10.1103/wzwv-7rk2](https://doi.org/10.1103/wzwv-7rk2)). [ERCIM News](https://ercim-news.ercim.eu/) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^schneider2020sfq]: Schneider, M. L., Donnelly, C. A., Haygood, I. W. et al. "Synaptic weighting in single flux quantum neuromorphic computing." *Scientific Reports* 10, 934 (2020). [doi:10.1038/s41598-020-57892-0](https://doi.org/10.1038/s41598-020-57892-0) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^schegolev2023jj]: Schegolev, A. E., Klenov, N. V., Gubochkin, G. I., Kupriyanov, M. Y. & Soloviev, I. I. "Bio-Inspired Design of Superconducting Spiking Neuron and Synapse." *Nanomaterials* 13(14), 2101 (2023; PMC10383304). [doi:10.3390/nano13142101](https://doi.org/10.3390/nano13142101) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^mohammadi2022asl]: Mohammadi, M., Chandarana, P., Seekings, J., Hendrix, S. & Zand, R. "Static hand gesture recognition for American sign language using neuromorphic hardware." *Neuromorphic Computing and Engineering* 2(4), 044005 (2022). [doi:10.1088/2634-4386/ac94f3](https://doi.org/10.1088/2634-4386/ac94f3) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^liskova2026asl]: Lísková, Š., Vedmedenko, O., Fatahi, M., Hoffmann, M., Furlong, P. M. & D'Angelo, G. "Neuromorphic visual attention for Sign-language recognition on SpiNNaker." *IEEE IJCNN* (2026); [arXiv:2605.06005](https://arxiv.org/abs/2605.06005) (May 7, 2026) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^commercial2026]: Commercial hardware & platform disclosures (2025–2026): POLYN Technology *VibroSense TMS* (GlobalFoundries engineering tapeout Apr 29, 2026; TPMS engineering samples Sept 28, 2026; [polyn.ai](https://polyn.ai)); Innatera *Pulsar* (DigiKey Developer Program Nov 5, 2026; [innatera.com](https://www.innatera.com)); BrainChip *Akida AKD1500* (PCIe Sept 17, 2026; SPI Oct 22, 2026; [brainchip.com](https://brainchip.com)); Prophesee-Sony IMX636/IMX637 & Tobii smart-eyewear partnership (May 20, 2025; [prophesee.ai](https://www.prophesee.ai)); SynSense *Aeveon* (June 24, 2026; [synsense.ai](https://www.synsense.ai)); Zhejiang University *Darwin Monkey* (Aug 2, 2025; [zju.edu.cn](https://www.zju.edu.cn)); Cortical Labs *CL1* (Mar 2, 2025; [corticallabs.com](https://corticallabs.com)). | Source Type: Vendor / Institutional Disclosure.

[^market2026]: Secondary market commentary: *Neuromorphic Computing & Sensing Market Report 2026–2036* & DataIntelo *Neuromorphic Vision Sensor Market Report 2025–2034*. | Source Type: Market / Secondary Commentary (corroborate with primary peer-reviewed sources).
