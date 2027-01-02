---
title: "Neuromorphic Computing Applications Guide"
meta_title: "Neuromorphic Computing Applications: 24 Use Cases, Pilots & Verticals"
date: 2026-12-28
lastmod: 2027-01-02
description: "Explore 24 real-world neuromorphic computing applications and use cases across biomedical implants, event vision, edge audio and IoT, robotics, space, brain simulation, scientific computing, and cybersecurity, with maturity signals and 139 verified open-licensed and public sources."
type: "neuromorphic-applications"
cascade:
  type: "neuromorphic-applications"
aliases:
  - "/neuromorphic-computing/applications-guide/"
  - "/blog/neuromorphic-computing-applications/"
tags: ["taxonomy", "applications", "neuromorphic", "research"]
draft: false
author:
  - "justin-riddiough"
maintainers:
  - "justin-riddiough"
executive_summary: "This living reference maps 24 real-world application verticals across 6 domain clusters, from biomedical bioelectronics, event sensors, and micropower edge devices to robotics, space, brain-scale science, industrial infrastructure, and cybersecurity. Backed by 139 verified open-reuse and public sources, it tags event-driven spiking silicon, beyond-CMOS physical substrates (memristive/AIMC, organic bioelectronics, and photonics), and adjacent non-spiking boundaries."
showTableOfContents: false
hide_header_description: true
math: false
glossary_tooltips: true
---

## Interactive Application Matrix: All 24 Verticals at a Glance {#summary-table}

Use keyword search, maturity pills, and domain-cluster filters below to narrow all 24 verticals, compare their most mature pilots against earliest-stage frontiers, and jump straight into any section.

*Note: Several horizontal modality verticals (#2, #3) share shipping event cameras and edge silicon (Sony-Prophesee, Akida, Pulsar, Xylo, AML100) with downstream industry verticals (#4, #5, #15), so the 7 Fielded Silicon & Pilots entries reflect cross-cutting hardware reuse rather than 7 separate mature consumer markets. Separately, optical photonics (#6, rated Prototypes) overlaps telecom (#17) and defense (#21).*

<!-- FIGURE BRIEF (Figure 2 - 24-Vertical Neuromorphic Applications Landscape):
[FIGURE BRIEF — Figure 2: Latency x Power Envelope x Maturity Map (All 24 Verticals)]
Layout: Clean 2D quadrant scatter schematic (16:9), dark & light mode legible.
X-axis (log scale): Target Latency — Sub-ns (Photonics) | µs-ms (Control/Sensing/HEP) | Real-Time (Audio/BCI) | Accelerated / Offline (Brain-Scale & Science).
Y-axis (log scale): System Power Envelope — µW (Implants/Analog KWS) | mW (Wearables/Edge Cameras) | W (Drones/ADAS/SatCom) | kW (HPC/Connectomics).
Plot Points: 24 numbered bubbles colored by the 6 thematic clusters, with solid border = Pilot/Deployed, dashed = Prototype, dotted = Early/Conceptual.
Suggested Caption: Positioning all 24 application verticals across operational latency and power envelopes reveals why edge sensing, implants, and ultrafast physics cluster in distinct hardware niches.
Suggested Alt Text: 2D scatter map plotting 24 neuromorphic application verticals by target latency on the horizontal axis and power envelope on the vertical axis, grouped into six thematic domain clusters.
-->

{{% application-explorer %}}

| # | Vertical | Cluster | Maturity | Most Mature Sub-Applications | Earliest-Stage Frontiers |
|---|---|---|---|---|---|
| 1 | **[Medicine & Healthcare](#medicine-healthcare)** | Biomedical & Healthcare | {{< maturity tier="proto" compact="true" >}} | DYNAP-SE HFO & 7-patient chirp silicon prototypes, Loihi 2 NSS spike sorting, Tiny dLIF & BioSpike-Net benchmarks, cv-OECT cardiac arrays | Implanted neuromorphic CL-DBS/seizure chips, psychiatric forecasting, drug-discovery simulation |
| 2 | **[Novel & Event Sensing](#event-based-sensing)** | Sensing, Edge & Photonics | {{< maturity tier="deployed-proto" compact="true" >}} | Commercial event cameras (IMX636/637, DVXplorer; Aeveon 1,000 fps multi-mode sensor sampling), SpELL eye tracking on Speck, Event2Audio | Antibody-functionalized bio-olfaction |
| 3 | **[Audio, Speech & NLP](#audio-speech-nlp)** | Sensing, Edge & Photonics | {{< maturity tier="deployed-proto" compact="true" >}} | Micropower KWS/VAD silicon (Xylo, Pulsar, Akida; AML100 *analog non-spiking*), N-DNS speech enhancement benchmarks, SATRN audio tagging | General spiking NLP (sentiment, reasoning, generation) |
| 4 | **[High-Speed Imaging, Hearables & HCI](#imaging-hearables-hci)** | Sensing, Edge & Photonics | {{< maturity tier="deployed-proto" compact="true" >}} | Shipping Sony-Prophesee industrial cameras (uEye EVS, Triton2 EVS), Loihi & SpiNNaker ASL | Sub-mW hearable end-products, commercial smart-eyewear eye tracking (Prophesee-Tobii), microexpression HCI |
| 5 | **[Consumer Electronics & IoT](#consumer-iot)** | Sensing, Edge & Photonics | {{< maturity tier="deployed-proto" compact="true" >}} | Shipping edge audio/radar/anomaly silicon (Pulsar, Xylo, Akida, and *analog non-spiking* AML100 via DigiKey; OEM consumer end-products largely undisclosed) | Always-on multi-modal personal edge agents |
| 6 | **[Ultrafast Optical Signal Processing](#neuromorphic-photonics)** | Sensing, Edge & Photonics | {{< maturity tier="proto" compact="true" >}} | 10,080 km fiber nonlinearity compensation, all-optical packet-header RC, 60 ns/layer RF-photonic processors (1 ms readout) | Commercial all-optical telecom transceivers |
| 7 | **[Robotics](#robotics)** | Autonomy & Mobility | {{< maturity tier="proto" compact="true" >}} | Loihi peg-in-hole RL & wheelchair-arm online control, ROLLS DVS mobile navigation | Large-scale autonomous swarm coordination |
| 8 | **[Space & Aerospace](#space-aerospace)** | Autonomy & Mobility | {{< maturity tier="deployed-proto" compact="true" >}} | Experimental ISS event-camera flight (Falcon Neuro, 2022–2024), ground SSA (EBSSA), Loihi 2 SatCom benchmarking | Operational orbital debris & proximity-navigation payloads (AstrAware), deep-space rad-hard neuromorphic chips |
| 9 | **[Automotive & AV](#automotive-av)** | Autonomy & Mobility | {{< maturity tier="proto" compact="true" >}} | Event-based DMS (Spiking-DD), spiking FMCW radar (KI-ASIC), POLYN VibroSense TMS engineering TPMS samples (2026, *analog non-spiking*) | ISO 26262-certified primary autonomous driving control stacks |
| 10 | **[Maritime & Underwater](#maritime-underwater)** | Autonomy & Mobility | {{< maturity tier="proto" compact="true" >}} | Event-camera underwater optical ISAC (U-OISAC) | Deep-sea bio-inspired multimodal AUV autonomy |
| 11 | **[Neuroscience & Connectomics](#neuroscience-connectomics)** | Science, Math & Brain-Scale | {{< maturity tier="deployed-proto" compact="true" >}} | BrainScaleS-2 accelerated plasticity (1,000x), *Drosophila* FlyWire connectome on 12 Loihi 2 chips | Whole-mammalian-scale functional emulation (a long-term target for billion-neuron systems such as Hala Point and Darwin Monkey) |
| 12 | **[Non-Cognitive Math & Science](#non-cognitive-science)** | Science, Math & Brain-Scale | {{< maturity tier="proto" compact="true" >}} | Loihi 2 FEM/PDE solvers (*Nat. Mach. Intell.*, 2025), QUBO & memristor/ferroelectric annealers | Multiphysics HPC replacement, learned spiking PDE foundation models |
| 13 | **[Large-Scale AI & HPC](#large-scale-ai-hpc)** | Science, Math & Brain-Scale | {{< maturity tier="proto-early" compact="true" >}} | LHC trigger benchmarks (MP-AIMC & ORNL smart-pixel SNN filters) | Neuromorphic LLM inference (Loihi 2, N-MDLM), green AI data-center integration, climate modeling |
| 14 | **[Radio Astronomy & Quantum](#radio-astronomy-quantum)** | Science, Math & Brain-Scale | {{< maturity tier="proto-early" compact="true" >}} | SNN RFI flagging on Xylo 2 (100 mW instrument-scaled), SND FRB pipelines, circuit-QED quantum reservoirs, 2D quantum AIMC | Cryogenic superconducting Josephson neuromorphic qubit controllers |
| 15 | **[Industrial & Manufacturing](#industrial-manufacturing)** | Industrial, Grid & Environment | {{< maturity tier="deployed-proto" compact="true" >}} | Shipping industrial event cameras (uEye EVS, Triton2 EVS), CNI defect inspection, vibration predictive maintenance (DYNAP-SE prototype; Pulsar & *analog non-spiking* AML100 edge silicon) | Fully autonomous closed-loop smart-factory self-tuning |
| 16 | **[Energy & Smart Grids](#energy-smart-grids)** | Industrial, Grid & Environment | {{< maturity tier="proto" compact="true" >}} | Microgrid neuromorphic semantic communication, spiking immune smart-grid cyber protection | Utility-certified field-deployed neuromorphic protection relays |
| 17 | **[Logistics & Telecom](#logistics-telecom)** | Industrial, Grid & Environment | {{< maturity tier="proto-early" compact="true" >}} | NeuHH *p*-hub routing, Lead Federated Neuromorphic Learning, SpikeHERO optical-electrical SNNs (EU research project), event WSNs | Mainstream 6G semantic wireless infrastructure |
| 18 | **[Smart Cities](#smart-cities)** | Industrial, Grid & Environment | {{< maturity tier="proto-early" compact="true" >}} | Event-based urban traffic benchmarks (MEVDT daylight multi-modal; eTraM day/night static HD) | Verified city-scale neuromorphic cognitive deployments |
| 19 | **[Geosciences, SHM & Ecology](#geosciences-ecology)** | Industrial, Grid & Environment | {{< maturity tier="proto" compact="true" >}} | Loihi 2 distributed seismic FWI encoding, Loihi & edge SHM vibration nodes, stereo DVS insect segmentation (DVS-StereoInsect) | Global autonomous geophysical/environmental neuromorphic arrays |
| 20 | **[Agriculture & Environment](#agriculture-environmental)** | Industrial, Grid & Environment | {{< maturity tier="proto-early" compact="true" >}} | Electronic-nose crop/food-quality assessment | Production smart-farming sensor networks (explicitly early per field reviews) |
| 21 | **[Defense & Cybersecurity](#defense-cybersecurity)** | Security, Hazard & Finance | {{< maturity tier="proto" compact="true" >}} | Lifelong-learning SNN IDS (UNSW-NB15), EvAn event anomaly detection, 60 ns/layer RF-photonic EW (1 ms readout) | 10,000+ agent swarm warfare, Neuromorphic Cyber-Twins |
| 22 | **[Hardware Security](#hardware-security)** | Security, Hazard & Finance | {{< maturity tier="proto-early" compact="true" >}} | Diffusive-memristor TRNGs, photosensing SnTe memristor PUFs, hardware-verified DVS adversarial attacks, SCANN side-channel & fault analysis | Hardened edge defenses against sponge attacks & SNN Trojans |
| 23 | **[Nuclear & Hazard Detection](#nuclear-radiation)** | Security, Hazard & Finance | {{< maturity tier="proto" compact="true" >}} | ORNL embedded radiation SNN program (PD3Ra), memristor LCA isotope detectors | Wide-area urban/border autonomous radiological sensor grids |
| 24 | **[Finance & BFSI](#finance-bfsi)** | Security, Hazard & Finance | {{< maturity tier="proto-early" compact="true" >}} | Benchmarked explainable SNN fraud detection (CSNPC/RHOSS on BAF) | Live HFT deployment, spiking graph analytics & neuromorphic consensus concepts |

{{% /application-explorer %}}

## How to Read This Guide: Advantages, Substrates & Hardware Landscape {#how-to-read}

This reference informs Open Neuromorphic's [Content Taxonomy Initiative](/blog/charting-the-path-forward/) alongside our companion [Research Landscape of Neuromorphic Science](/blog/research-landscape-neuromorphic-science/).

### Core Value Proposition

[Neuromorphic computing](/neuromorphic-computing/)'s advantages recur across nearly every vertical mapped below:[^davies2021][^christensen2022]

- **Energy efficiency (workload-dependent, often ~2–10x on complete edge nodes and up to ~10–100x+ at the core level on sparse temporal workloads):** Memory and computation are co-located, bypassing the von Neumann bottleneck, and circuits compute asynchronously only when inputs change rather than on every clock cycle (higher 100–1,000x projections typically reflect core-only or modeled non-spiking AIMC estimates rather than full sensor-to-readout silicon).[^davies2021][^christensen2022]
- **Ultra-low latency (µs–ms electronic; sub-ns photonic):** Event-driven electronic pipelines deliver microsecond-to-millisecond response times (and sub-nanosecond propagation in photonic neuromorphics), compared to tens of milliseconds in frame-based, clocked pipelines.[^christensen2022][^elsrouji2022]
- **Small size, weight, and power (SWaP):** Enables continuous, on-device intelligence and local adaptation inside implants, wearables, micro-drones, satellites, and deeply embedded edge sensors without cloud dependency.[^christensen2022]

### Architectural Families, Substrates & Boundaries

Following the Three Dimensions (*Computational Principle*, *Physical Substrate*, and *Biological Relationship*) in our [Research Landscape of Neuromorphic Science](/blog/research-landscape-neuromorphic-science/), "neuromorphic" spans multiple physical substrates and computational principles.[^christensen2022][^chakrabartty2026] To keep energy, latency, and maturity comparisons apples-to-apples, this guide tags six hardware and sensor families across three tiers:

| Architectural Family | Compute Mechanism | Representative Hardware | Tier & Guide Tag |
|---|---|---|---|
| **Digital Spiking & Event-Driven Processors** | Event-driven discrete spikes (or sparse event-based activations) in digital logic; co-located memory | [Intel Loihi](/neuromorphic-computing/hardware/loihi-intel/) / [Loihi 2](/neuromorphic-computing/hardware/loihi-2-intel/), [SpiNNaker2](/neuromorphic-computing/hardware/spinnaker-2-university-of-dresden/), [IBM TrueNorth](/neuromorphic-computing/hardware/truenorth-ibm/), [BrainChip Akida](/neuromorphic-computing/hardware/akida-brainchip/) *(also runs quantized event-based CNNs)*, [SynSense Speck](/neuromorphic-computing/hardware/speck-synsense/) / [Xylo](/neuromorphic-computing/hardware/xylo-synsense/), [Innatera Pulsar](/neuromorphic-computing/hardware/pulsar-by-innatera/); open-RTL/FPGA designs ([YANA](/neuromorphic-computing/hardware/yana-fzi/), [ReckOn](/neuromorphic-computing/hardware/reckon-frenkel/), [SNE](/neuromorphic-computing/hardware/sne-pulp/), [TENNLab FPGA](/neuromorphic-computing/hardware/tennlab-fpga/)) | **Tier 1:** Spiking & event-driven silicon |
| **Mixed-Signal & Analog Spiking** | Continuous-time subthreshold transistor physics & analog spiking neurons | [DYNAP-SE / DYNAP-SE2](/neuromorphic-computing/hardware/dynap-se2-institute-of-neuroinformatics/), [BrainScaleS-2](/neuromorphic-computing/hardware/brainscales-2-universitat-heidelberg/), [ROLLS](/neuromorphic-computing/hardware/rolls-ini/) | **Tier 1:** Analog/mixed-signal spiking silicon |
| **Asynchronous Event Sensors (Vision, Audio, Tactile & Olfactory)** | Pixel-, frequency-, or threshold-driven transducers emitting sparse events (`(x, y, t, p)` or spike trains) only on signal change | DVS / DAVIS, Prophesee-Sony IMX636/IMX637, silicon cochleas, tactile skins, EGOFET olfactory arrays *(plus multi-mode adaptive sensors such as SynSense Aeveon)* | **Tier 1:** Event-driven sensory transducers |
| **In-Memory, Memristive & Organic Substrates (AIMC / OECT)** | Non-volatile or electrochemical crossbars and reservoirs (RRAM, PCM, FeFET, OECTs) | OxRAM/memristor crossbars, cv-OECT arrays, FeFET compute-in-memory | **Tier 2:** Beyond-CMOS physical substrate *(flagged as AIMC ANN boundary when executing standard dense non-spiking ANNs)* |
| **Neuromorphic Photonics** | Optical waveguides, lasers, and nonlinear photonic reservoirs | WDM silicon photonics, MAFT-ONN, SpikeHERO optical-electrical chips | **Tier 2:** Beyond-CMOS optical substrate *(flagged where executing non-spiking analog optical DNNs)* |
| **Non-Spiking Signal-Domain & Near-Memory Boundaries** | Continuous-time analog feature extraction without discrete spikes, alongside clocked brain-inspired near-memory inference | POLYN NASP / VibroSense TMS, Aspinity AML100 *(analog non-spiking)*; [IBM NorthPole](/neuromorphic-computing/hardware/northpole-ibm/) *(clocked near-memory comparison boundary)* | **Tier 3:** *Non-spiking architectural boundary* |

{{% callout variant="taxonomy" title="From Research Landscape to Field Pilots: The Deployment Funnel" %}}
Our companion [Research Landscape of Neuromorphic Science](/blog/research-landscape-neuromorphic-science/) maps seven foundational disciplines across theoretical paradigms (including predictive coding, active inference, vector symbolic architectures / HDC, oscillatory networks, and neural cellular automata) and emerging materials (spintronics, nanowire meshes, and mechanical metamaterials). Because this guide tracks concrete vertical benchmarks, hardware prototypes, and field pilots, coverage concentrates where physical systems have crossed into domain testing today: event-driven spiking CMOS, asynchronous event sensors, memristive and organic bioelectronic substrates, and photonics. Upstream cognitive algorithms and early material platforms remain active research frontiers primarily evaluated on foundational tasks rather than vertical deployments.
{{% /callout %}}

{{% callout variant="caveat" title="System-Level Caveat: The Analog Front-End (AFE) & ADC Energy Floor" %}}
Reducing a digital SNN classifier's energy by 100x can yield modest total-system gains if conventional front-end amplification, analog-to-digital conversion (ADC), and wireless telemetry dominate the power budget. The largest real-world efficiency wins come from *in-sensor* or *near-sensor* co-design: event cameras, delta/Send-on-Delta encoding, and analog spiking front-ends.
{{% /callout %}}

{{% callout variant="caveat" title="Evidence Caveat: Simulated SOP Counts vs. Silicon-Measured Power" %}}
Many SNN studies report *estimated* energy based on synaptic-operation (SOP) counts or scaled projections rather than direct on-chip power measurements. Where energy numbers are estimated, modeled, or extrapolated rather than measured directly on physical silicon, this guide flags them explicitly. For hardware-normalized evaluation protocols, see our [standardized neuromorphic benchmarks](/neuromorphic-computing/software/benchmarks/) directory (including [NeuroBench](/neuromorphic-computing/software/benchmarks/neurobench/)).
{{% /callout %}}

{{% callout variant="caveat" title="When Not to Choose Neuromorphic Silicon" %}}
- **Dense, high-throughput frame or batch workloads:** Conventional GPUs and dense NPUs outperform spiking cores when inputs are dense and batched.
- **Commodity edge tasks already met by low-cost MCUs/tinyML:** If a $1 microcontroller or off-the-shelf tinyML NPU already hits your battery and latency target, proprietary SDK or FPGA bring-up overhead rarely pays off.
- **Safety-certified primary actuation today:** Asynchronous spiking hardware lacks mature ISO 26262 / SOTIF automotive or FDA Class III active-implant certification pathways.
{{% /callout %}}

<!-- FIGURE BRIEF (Figure 1 - End-to-End Event-Driven Co-Design vs. Clocked AFE/ADC Power Floor):
[FIGURE BRIEF — Figure 1: End-to-End Sensor-to-Actuator Power Budget]
Layout: Two-row horizontal pipeline comparison (16:9).
Top Row (Conventional Clocked Pipeline):
  [Sensor] -> [AFE + High-Rate ADC] -> [Frame Buffer / DRAM] -> [CPU/GPU/NPU] -> [Actuator / Radio]
  Highlight bar underneath showing AFE/ADC + DRAM data movement dominating total system energy.
Bottom Row (Co-Designed Neuromorphic Pipeline):
  [Event / Delta Sensor] -> [Async AER Packets] -> [In-Sensor / Spiking or AIMC Core] -> [Sparse Output]
  Annotation callout: "10-1,000x core compute savings only translate to system-wide wins when paired with sparse sensing and near-sensor encoding."
Suggested Caption: Architectural contrast showing why eliminating clock-driven framing and high-rate ADC conversion unlocks full-system energy efficiency.
Suggested Alt Text: Two-row pipeline diagram comparing a clocked frame-based sensor-ADC-DRAM-GPU stack against an asynchronous event-driven sensor-AER-neuromorphic stack.
-->

### Hardware & Open-Ecosystem Landscape (as of January 2027)

Compare specifications across documented commercial and academic chips in the [Neuromorphic Hardware Guide](/neuromorphic-computing/hardware/) and explore [SNN frameworks](/neuromorphic-computing/software/snn-frameworks/), [simulators](/neuromorphic-computing/software/simulators/), and [compilers and intermediate representations](/neuromorphic-computing/software/compilers/) in the [Neuromorphic Software Guide](/neuromorphic-computing/software/).

- **Commercial edge & event-vision silicon:**[^edgechips2026][^visionvendors2026][^christensen2022]
  - **[BrainChip Akida](/neuromorphic-computing/hardware/akida-brainchip/):** AKD1000 / AKD1500 commercially available (AKD1500 initial commercial production shipments announced June 2026; M.2, PCIe, and SPI variants shipping via BrainChip Shop and DigiKey by Oct 2026) for edge vision, audio, and anomaly workloads, supporting SNNs alongside quantized event-based CNNs.
  - **[Innatera Pulsar](/neuromorphic-computing/hardware/pulsar-by-innatera/):** TSMC 28 nm hybrid SNN + CNN + RISC-V MCU (0.5 mW typical, 10 mW max; vendor-reported 400 µW audio scene classification and 600 µW radar-based presence detection), shipping evaluation hardware via DigiKey (EU initial rollout, Nov 2026) with the Talamo/Spine SDK.
  - **SynSense:** [Speck / Speck2f](/neuromorphic-computing/hardware/speck-synsense/), [Xylo Audio](/neuromorphic-computing/hardware/xylo-synsense/), [DYNAP-SE2](/neuromorphic-computing/hardware/dynap-se2-institute-of-neuroinformatics/), and Aeveon 1,000 fps multi-mode vision sensor *(sampling to customers as of late 2026)*.
  - **Analog non-spiking edge cores & event sensors:** POLYN Technology (NASP / VibroSense analog cores) and Aspinity (AML100 analogML chip, <20 µA always-on) *(analog non-spiking boundary)*, alongside Prophesee-Sony IMX636/IMX637 commercial event-vision sensors.
- **Research & brain-scale systems:**[^intel2024hala][^sparxity2026][^zju2025darwin][^davies2021]
  - **[Intel Loihi](/neuromorphic-computing/hardware/loihi-intel/) / [Loihi 2](/neuromorphic-computing/hardware/loihi-2-intel/)** and **Intel Hala Point** (1,152 Loihi 2 chips, 1.15B neurons, 128B synapses, deployed at Sandia National Laboratories). *(Note: Intel archived its open-source [Lava](/neuromorphic-computing/software/snn-frameworks/lava/) repositories on May 13, 2026 while developing a next-generation Loihi architecture and physical AI SDK built on open-standard AI frameworks; active open-source workflows remain covered in our [Software Guide](/neuromorphic-computing/software/).)*
  - **Zhejiang University Darwin Monkey ("Wukong"):** 960 Darwin-III chips, >2B spiking neurons, >100B synapses (~2,000 W typical), unveiled Aug 2025.
  - **[SpiNNaker / SpiNNaker2](/neuromorphic-computing/hardware/spinnaker-2-university-of-dresden/) clusters:** Commercialized by Sparxity (formerly SpiNNcloud), with multi-board systems deployed at Sandia National Laboratories (NERL Braunfels, ~175M neurons), UTSA (THOR, >393M neurons), and Jülich Supercomputing Centre (JUBIS / ESAB, 656,640 cores, Oct 2026).
  - **[BrainScaleS-2](/neuromorphic-computing/hardware/brainscales-2-universitat-heidelberg/):** Heidelberg/EBRAINS mixed-signal analog platform running at ~1,000x biological real time.
  - **[IBM TrueNorth](/neuromorphic-computing/hardware/truenorth-ibm/) / [NorthPole](/neuromorphic-computing/hardware/northpole-ibm/):** Foundational digital spiking and non-spiking near-memory inference architectures.
- **Open software, benchmarks & NDA-free hardware:** Most researchers reproduce vertical benchmarks first via open SNN stacks and datasets in our [Software Guide](/neuromorphic-computing/software/) and [NeuroBench](/neuromorphic-computing/software/benchmarks/neurobench/), turning to open RTL and FPGA platforms when evaluating hardware co-design without NDAs.[^christensen2022] Full SPDX license breakdowns and educational/classroom PCBs are tracked in the [Hardware Guide](/neuromorphic-computing/hardware/).

#### Researcher Prototyping Pathways (NDA-Free & Reproducible Stacks) {#open-prototyping-pathways}

| Researcher Goal | Best-Fit Open Stack or Hardware | Practical Friction & Honest Limits |
|---|---|---|
| **Reproduce vertical benchmarks in software** | [snnTorch](/neuromorphic-computing/software/snn-frameworks/snntorch/), [Norse](/neuromorphic-computing/software/snn-frameworks/norse/), [Sinabs](/neuromorphic-computing/software/snn-frameworks/sinabs/), [Rockpool](/neuromorphic-computing/software/snn-frameworks/rockpool/), [Brian 2](/neuromorphic-computing/software/snn-frameworks/brian/), [NEST](/neuromorphic-computing/software/snn-frameworks/nest/), [GeNN](/neuromorphic-computing/software/snn-frameworks/genn/), [Tonic](/neuromorphic-computing/software/data-tools/tonic/), [NIR](/neuromorphic-computing/software/data-tools/neuromorphic-intermediate-representation/), [NeuroBench](/neuromorphic-computing/software/benchmarks/neurobench/) | Fastest starting point for almost all 24 verticals; energy figures are simulated/proxy estimates rather than measured silicon power. |
| **Deploy a PyTorch/NIR SNN to an off-the-shelf FPGA without an NDA** | **[YANA](/neuromorphic-computing/hardware/yana-fzi/)** (event-driven, Dockerized Verilator, `Norse`/`NIR`, up to 1,024 neurons & 131k synapses/core on Kria KR260/KV260); **[ModNEF](/neuromorphic-computing/hardware/modnef/)** (clock-driven VHDL, `snnTorch`, Arty-Z7); **[TENNLab FPGA](/neuromorphic-computing/hardware/tennlab-fpga/)** (static RISP bitstreams, Basys3/Cyclone V) | **Open RTL, proprietary FPGA EDA:** all require AMD Vivado or Intel Quartus for bitstreams (not Yosys/nextpnr). Offline training only; FPGA static power exceeds custom ASICs. `ModNEF` is clock-driven with strong copyleft and paper-version drift; `TENNLab FPGA` requires resynthesis per topology and uses `TENNLab Framework` rather than PyTorch. |
| **Inspect or modify on-chip learning RTL (STDP / `e-prop`)** | **[NeuroCoreX](/neuromorphic-computing/hardware/neurocorex-ornl/)** (Artix-7 STDP emulator via UART/`SuperNeuroMAT`); **[ODIN](/neuromorphic-computing/hardware/odin-frenkel/)** (SDSP) & **[ReckOn](/neuromorphic-computing/hardware/reckon-frenkel/)** (`e-prop`) raw Verilog | **Circuit/algorithm scale, not large benchmarks:** `NeuroCoreX` caps at 100 LIF neurons (~305 mW est.); `ODIN`/`ReckOn` (and inference-only [tinyODIN](/neuromorphic-computing/hardware/tinyodin-frenkel/)) are 256-neuron single-core ASIC RTL without a NoC, requiring custom FPGA BRAM/IO wrapping and weight-mapping flows. |
| **Study open ASIC event-vision or Sky130 tape-out IP** | PULP **[SNE](/neuromorphic-computing/hardware/sne-pulp/)** (22 nm sparse event-conv RTL); **[OpenSpike](/neuromorphic-computing/hardware/openspike-ucsc/)** (SkyWater 130 nm OpenLane/OpenRAM) + [ReRAM/Caravel Hacking Hours](/neuromorphic-computing/software/hacking-hours/architecting-neuromorphic-soc-reram-open-source-tools/) | **Reference tape-outs, not dev kits:** no chips sold. `SNE`'s default regression flow requires commercial Siemens ModelSim (repo inactive since Nov 2022); `OpenSpike` (2023, `GPL-3.0`) carries EDA flow version drift against current OpenLane releases. |

{{% callout variant="info" title="Lab Access Note: Open RTL vs. Proprietary EDA" %}}
NDA queues, allocation limits, and vendor toolchain deprecations (such as Intel's May 2026 archival of `Lava`) make open software stacks and NDA-free RTL practical insurance for academic labs. Be clear-eyed about the boundary: **open RTL does not automatically mean an open-source bitstream or simulation flow**, since current FPGA targets still depend on proprietary vendor suites (`Vivado`/`Quartus`) and some academic RTL repositories rely on commercial simulators (`ModelSim`).
{{% /callout %}}

### Maturity Signals & Open-License Reference Policy

Maturity badges appear in both the interactive matrix and every vertical header strip:

- {{< maturity tier="deployed" >}} Commercial or clinical deployment, flight test, operational shared research infrastructure, or hardware-validated field pilot.
- {{< maturity tier="proto" >}} Active applied research with working hardware or standardized dataset prototypes.
- {{< maturity tier="early" >}} Early-stage, simulated, or conceptual research.

Mixed ratings (such as {{< maturity tier="deployed-proto" compact="true" >}} or {{< maturity tier="proto-early" compact="true" >}}) indicate verticals that span shipping silicon or flight-tested subsystems alongside still-conceptual frontiers. *Note: For consumer and edge verticals, **Fielded Silicon & Pilots** (compact badge: **Silicon & Pilots**) reflects commercially shipping neuromorphic silicon or evaluation hardware, industrial event cameras, orbital flight tests, or operational shared research facilities targeting the use case; named OEM consumer end-products are noted explicitly where public.*

{{% callout variant="info" title="Verified Open-Reuse Reference Policy & Coverage Scope" %}}
Every academic paper cited in [Selected References](#references) carries a verified open-reuse license (permissive `CC BY` or `CC0`, or share-alike `CC BY-SA`). Across all 139 sources, this edition compiles 104 peer-reviewed `CC BY 4.0` papers, 18 `CC BY 4.0` arXiv preprints, and 1 `CC BY 4.0` science-news summary (123 open-licensed citations), alongside 11 government, grant, and institutional records and 5 explicitly labeled vendor/commercial disclosures. To ensure anyone worldwide can inspect, verify, and build on every cited result without paywalls or institutional gatekeeping, this guide excludes closed-copyright papers, `arXiv` default non-exclusive preprints, and `NC`/`ND`-restricted works. Readers should note that some widely cited paywalled articles (for example in closed IEEE, Nature, or Science issues) and default-license `arXiv` preprints are intentionally omitted under this open-access standard; vendor announcements and hardware disclosures are tracked separately as explicitly typed commercial-availability records rather than peer-reviewed evidence. Where a journal Version of Record is paywalled, the explicitly licensed `CC BY 4.0` arXiv preprint is linked and labeled accordingly. Federal agency works, DOE OSTI technical reports (public-release contractor/government-sponsored records), research grants, government solicitations, and open-licensed science news (`ERCIM News`) are explicitly typed and linked to verifiable public records.
{{% /callout %}}

{{< applications-wayfinder >}}

## Part I: Biomedical & Healthcare Systems {#part-biomedical}

Biological neural, cardiac, and tactile signals are inherently sparse, temporal, noisy, and constrained by extreme thermal and battery budgets inside wearables and implants, making bioelectronics a particularly well-matched applied frontier for neuromorphic engineering.

<!-- FIGURE BRIEF (Figure 4 - Closed-Loop Neuromorphic Bioelectronics & Sensory Restoration):
[FIGURE BRIEF — Figure 4: Part I — Closed-Loop Neuromorphic Bioelectronics & Prosthetics]
Layout: Circular closed-loop schematic centered on human biosignals (16:9).
Left (Sparse Biosensing): Scalp EEG / iEEG, STN LFP (13-35 Hz beta), ECG/PPG waveforms, multi-electrode neural spikes, and tactile/thermal e-skin receptors.
Top (Low-Power Edge Processing): Time-domain dLIF / DYNAP-SE silicon, Loihi 2 NSS & OxRAM spike sorters, AER pulse compression (200-50,000x spike-selective), and flexible cv-OECT cardiac reservoir arrays.
Right (Closed-Loop Action): Adaptive neurostimulation (epilepsy / CL-DBS), bionic prosthetic grip & artificial nociception, retinal/cochlear spike encoding.
Bottom Callout Strip: Flag clearly where systems remain in lab/preclinical silicon (amber) vs. deployed conventional non-neuromorphic implants (emerald).
Suggested Caption: Closed-loop biomedical systems exploit native spike-domain encoding to shrink inference and wireless telemetry power inside wearable and implantable envelopes.
Suggested Alt Text: Circular diagram showing EEG, LFP, ECG, neural spike, and tactile inputs flowing through neuromorphic SNN and OECT processors to closed-loop stimulation and prosthetic actuators.
-->

### 1. Medicine & Healthcare {#medicine-healthcare}

{{< vertical-meta maturity="proto" cluster="Biomedical & Healthcare" drivers="Implantable thermal limits, µJ inference, massive wireless neural-telemetry compression" substrates="Mixed-Signal Analog SNN; Digital SNN; OxRAM/RRAM; Organic OECT" guides="DYNAP-SE / SE2|/neuromorphic-computing/hardware/dynap-se2-institute-of-neuroinformatics/;Loihi 2|/neuromorphic-computing/hardware/loihi-2-intel/" >}}

Biomedical engineering spans the deepest catalog of applied neuromorphic prototypes—from intracranial seizure biomarkers to wearable cardiac monitoring and bionic touch.

{{% callout variant="caveat" title="Clinical vs. Neuromorphic-Silicon Maturity" %}}
While *conventional* cochlear implants, retinal prostheses, and responsive neurostimulators are clinically deployed, *neuromorphic-silicon* medical systems remain largely in preclinical, lab-hardware, or retrospective-dataset validation.
{{% /callout %}}

| System / Benchmark | Signal & Task | Key Reported Metric | Platform / Substrate | Verification Scope |
|---|---|---|---|---|
| **Tiny dLIF**[^herbozo2025dlif] | Time-domain EEG/iEEG seizure detection | 81.0% & 91.0% AUROC; 75.1% cross-age; <300K params (1.5 MB) | Dendritic LIF SNN | 4 U.S. & European cohorts (adult/pediatric) |
| **Chirp SNN**[^davidhi2026] | Ictal chirp detection in human iEEG | 90% sensitivity (75%–100%), <1.3 FA/day (5/7 pts; >10/day in 2/7), 66 neurons, <65 µW est. (SNN core; offline filter/ADM) | DYNAP-SE1 (mixed-signal) | Retrospective: 7 patients (492 hr / 62 seizures; Python front-end) |
| **NSS**[^melot2025] | Online unsupervised spike sorting | 77% F1-score (drifting), 8.6 mW (measured Loihi 2), 0.25 ms/inference | Intel Loihi 2 (2-bit graded spikes) | Simulated & real 4-channel tetrode recordings |
| **AER Neural Telemetry**[^mohan2025] | Wireless implantable neural compression | 15–265x general; 200–50,000x spike-selective (>90% det.) | AER ON/OFF pulse coding | 10K simulated / 384 real neural channels |
| **QB SoftHand**[^wang2025softhand] | Multimodal tactile, stretch & thermal touch | 97.14% (37 object-pose) / 99.50% (14 objects) | Spiking neural classifier | Physical soft anthropomorphic hand |
| **BioSpike-Net**[^ding2026] | ECG arrhythmia & PPG AFib classification | 97.6 ± 0.3% acc (MIT-BIH); 0.982 ROC-AUC; 6.4 µJ est. | Event-driven SNN | Estimated energy (~27x below Transformer) |
| **cv-OECT Array**[^wang2023] | Real-time cardiac arrhythmia diagnosis | 156×5 reconfigurable array; 10-bit non-volatile synapses | Organic reservoir computing | Non-spiking flexible bioelectronic hardware |

#### 1.1 Epilepsy: Seizure Detection & Prediction {#epilepsy-seizure-detection}

{{< maturity tier="proto" compact="true" >}}

One of the most extensively benchmarked biomedical SNN applications.

- **Deep spiking ConvLSTM & liquid-neuron EEG:** Deep spiking ConvLSTM architectures benchmarked across CHB-MIT, Freiburg, and EPILEPSIAE datasets demonstrate competitive sensitivity at significantly reduced synaptic operation counts.[^yang2023]
- **FPTT liquid-neuron networks:** Biologically plausible liquid-neuron networks trained with forward propagation through time (FPTT) achieve µJ-scale estimated inference energy across multi-continent scalp EEG cohorts.[^herbozo2024apl]
- **Compact time-domain dendritic SNNs (Tiny dLIF):** Dendritic leaky integrate-and-fire SNNs operating directly on time-domain EEG/iEEG without STFT preprocessing (<300K parameters, 1.5 MB footprint) generalize across four U.S. and European adult and pediatric cohorts (81.0% and 91.0% AUROC; 75.1% cross-age adult-to-child generalization), targeting implantable and wearable edge electroceuticals.[^herbozo2025dlif]
- **High-frequency oscillation (HFO) detection:** Real-time epileptic HFO detection implemented directly on mixed-signal DYNAP-SE hardware validated on human intracranial EEG as an epileptogenic-zone biomarker.[^sharifshazileh2021]
- **Chirp-pattern detection:** Real-time detection of ictal "chirp" signatures in human iEEG runs a 66-neuron SNN across 3 cores on mixed-signal DYNAP-SE1 silicon (predecessor to [DYNAP-SE2](/neuromorphic-computing/hardware/dynap-se2-institute-of-neuroinformatics/), 75 tunable bias voltages), achieving 90% overall sensitivity (75%–100% per patient) across 7 focal-epilepsy patients (492 hours, 62 seizures) with <1.3 false alarms/day in five patients (and >10/day in two) plus cross-board device-mismatch testing. On-chip SNN power is estimated at <65 µW, with 6-band frequency filtering and ADM spike encoding performed offline in Python and detection lagging clinical onset annotation by tens of seconds.[^davidhi2026]
- **Long-term risk forecasting & short-term onset warning:** Germany's DFG-funded NESPreS (*Neuromorphic Epileptic Seizure Prediction System*, BrainLinks-BrainTools / University Medical Center Freiburg) co-develops mixed-signal brain-on-chip hardware and SNN software for continuous wearable/implantable seizure-risk forecasting and onset alerting, targeting clinical validation.[^dfg537857806]
- **Clinical rationale:** Epilepsy affects roughly 50 million people worldwide, with approximately 30% developing drug-resistant (refractory) epilepsy despite pharmacotherapy, motivating ultra-low-power closed-loop monitoring and neurostimulation outside hospital settings.[^who2024epilepsy][^davidhi2026]

#### 1.2 Parkinson's Disease & Movement Disorders: Closed-Loop Deep Brain Stimulation {#parkinsons-dbs}

{{< maturity tier="proto" compact="true" >}}

- **Closed-loop DBS (CL-DBS):** Replaces continuous open-loop stimulation with adaptive stimulation modulated in real time by local field potential (LFP) biomarkers, particularly beta-band (13–35 Hz) oscillations in the subthalamic nucleus (STN). Adaptive DBS driven by STN beta-band LFP biomarkers is now clinically available on conventional electronics; neuromorphic controllers are researched to cut sensing and classification power further and to support richer multi-biomarker closed loops within implant thermal budgets.[^levi2018][^pawlak2025]
- **In-vivo organic neuromorphic biointerfaces:** Bio-compatible organic electrochemical transistor (OECT) arrays demonstrate real-time *in-vivo* mapping of evoked striatal dopamine release.[^xie2020oect]
- **Aptamer-mediated OECT artificial synapses:** Explore local neuromorphic modulation of biochemical signaling for closed-loop bioelectronics.[^ding2025oect]
- **Broader neurological/psychiatric DBS:** Conventional DBS is FDA-approved for essential tremor, Parkinson's disease, and epilepsy, with Humanitarian Device Exemptions (HDEs) for dystonia and OCD, and is investigated for depression, Tourette syndrome, and addiction; neuromorphic controllers are researched as the ultra-low-power adaptive control layer for next-generation devices.

#### 1.3 Brain-Machine Interfaces (BMI/BCI) & Neural Signal Processing {#bmi-bci}

{{< maturity tier="proto" compact="true" >}}

- **OxRAM/RRAM in-memory spike sorting:** Real-time unsupervised spike sorting using spiking neural networks with oxide-based resistive RAM (OxRAM) synapses enables low-latency, ultra-low-power multi-electrode processing directly inside implantable BCIs.[^werner2016]
- **Online sparse-coding spike sorting on Loihi 2 (NSS):** The Neuromorphic Sparse Sorter (NSS) applies two-layer Locally Competitive Algorithm (LCA) sparse coding with 2-bit graded spikes deployed on [Intel Loihi 2](/neuromorphic-computing/hardware/loihi-2-intel/), sorting noisy, drifting tetrode waveforms online at 77% F1-score, 8.6 mW power, and 0.25 ms per inference.[^melot2025]
- **Compressive neuromorphic telemetry:** At the wireless telemetry bottleneck, AER-inspired ON/OFF pulse compression achieves 15–265x general compression and 200–50,000x spike-selective compression per channel (>90% spike-detection accuracy up to 10K simulated / 384 real channels),[^mohan2025] complemented by event-based SerDes telemetry networks for distributed implants.[^russo2026]
- **Closed-loop motor decoding & bidirectional BMIs:** Multiscale fusion spiking neural networks (MFSNN) decode continuous invasive BCI neural signals under cross-day distribution shifts,[^song2025mfsnn] alongside bidirectional neuromorphic BMIs coupling biological neural spikes directly to silicon spiking hardware.[^boi2016]

#### 1.4 Neuroprosthetics & Sensory Restoration {#neuroprosthetics-sensory}

##### Motor & Limb Prosthetics

{{< maturity tier="proto" compact="true" >}}

- Closed-loop neural/EMG decoding and biomimetic robotic prosthetic control.[^levi2018]

##### Tactile Sensing, Artificial Pain & Proprioception

{{< maturity tier="proto" compact="true" >}}

- **Hardware tactile afferent spiking networks:** Digital FPGA implementations of spiking networks modeling SA-I and FA-I primary tactile afferents interfaced with force sensors target real-time robotic and prosthetic touch encoding.[^saliminezhad2019]
- **Memristive artificial nociceptors & afferent nerves:** Diffusive-memristor artificial nociceptors capturing threshold, relaxation, allodynia, and hyperalgesia,[^yoon2018] and Mott-memristor artificial spiking afferent nerves for neurorobotics.[^zhang2020]
- **Multimodal tactile & proprioceptive soft hands:** Integrating dorsal finger stretch sensors (encoded via a biological muscle-spindle model) with 3D force and thermal receptors on a soft anthropomorphic hand (QB SoftHand) enables SNN classifiers to reach 97.14% accuracy across 37 object-and-pose classes (99.50% on 14-class object recognition) and differentiate materials via dynamic thermal spiking neurons.[^wang2025softhand]
- **E-skin biomarker extensions:** Multimodal e-skins and implantable neuromorphic algorithms target continuous pulse, skin conductance, temperature, and biochemical monitoring under strict thermal and biocompatibility constraints.[^pawlak2025]

##### Cochlear Implants (Hearing Restoration)

{{< maturity tier="proto" compact="true" >}}

- Neuromorphic binaural auditory sensors and reconfigurable FPGA/CMOS silicon cochleas (such as paired CAR-FAC cochlear models coupled with LIF neurons) encode sound directly into sparse auditory spike streams rather than conventional clocked FFT/DSP filter banks.[^xu2023cochlea]

##### Retinal Implants (Vision Restoration)

{{< maturity tier="proto" compact="true" >}}

- **Biomimetic retinal spike encoding:** Retinal prostheses incorporate neural computation models to translate visual scenes into artificial spike trains aimed at restoring functional visual perception.[^fncel2022retina]

#### 1.5 Cardiac Monitoring (ECG/PPG) {#cardiac-monitoring}

{{< maturity tier="proto" compact="true" >}}

- **BioSpike-Net (ECG + PPG event-driven SNN):** Combines a mechanoreceptor-inspired Sensory-Adaptive Spike Encoder (SASE), adaptive-threshold LIF neurons, lateral-inhibition spiking convolutions, and novelty-gated temporal attention. Achieved 97.6 ± 0.3% accuracy (95.8 ± 0.4% macro-F1) on MIT-BIH 5-class arrhythmia classification and 0.982 ROC-AUC on PPG atrial-fibrillation detection, requiring an *estimated* 6.4 µJ per inference (~27x below a Transformer baseline, mean activation density <0.10 spikes/neuron/step).[^ding2026]
- **Multimodal cv-OECT cardiac reservoir computing *(organic OECT reservoir-computing substrate; non-spiking)*:** Reconfigurable crystalline-amorphous vertical organic electrochemical transistors (cv-OECTs) operate either as volatile physiological receptors or as 10-bit non-volatile synapses; a calibrated 156×5 cv-OECT reservoir computing array demonstrated real-time cardiac arrhythmia diagnosis in flexible, bio-compatible hardware.[^wang2023]
- **Stretchable OECT wearables:** Topical reviews of stretchable neuromorphic electronics highlight skin-conformable OECT arrays for wearable bioelectronic sensing and cardiac activation wavefront monitoring.[^fu2026]
- **Drift & AFE/ADC caveats:** Wearable cardiac SNN reviews highlight accuracy degradation on MIT-BIH under resistive-memory drift and the AFE/ADC power floor.[^mdpi2026cardiac]

#### 1.6 Medical Imaging, Neuroimaging & Cancer Diagnosis {#medical-imaging-cancer}

{{< maturity tier="proto" compact="true" >}}

- **Multimodal neuroimaging (MRI, fMRI, EEG, PET):** Spiking neural network frameworks, notably the brain-inspired NeuCube spatio-temporal architecture, fuse longitudinal MRI, fMRI, EEG, and PET streams for cognitive-state decoding and personalized dementia progression modeling.[^mdpi2025neuroimaging]
- **Event-based imaging flow cytometry:** Pairing an event-based photosensor flow cytometer with a lightweight convolutional attention spiking network (CBAM-SNN) classifies microfluidic human blood cells at ~97% accuracy and F1-score by capturing sparse optical transit events rather than redundant high-speed frames.[^zhang2025cytometry]
- **Medical-imaging cancer detection & point-of-care diagnostics:** Neuromorphic implant and biosensing reviews cover spike-domain real-time processing for diagnostics and closed-loop medical interfaces.[^pawlak2025] Multi-scale saliency-fusion SNNs converted from YOLO detectors have been evaluated for automated medical-image breast-cancer localization and classification.[^fu2022cancer]

#### 1.7 Mental Health & Psychiatric Applications {#mental-health}

{{< maturity tier="early" compact="true" >}}

- **Closed-loop symptom forecasting:** Early conceptual proposals target real-time prediction of mood fluctuations and anxiety states to guide adaptive neurostimulation or digital therapeutics.

{{% callout variant="taxonomy" title="Literature Audit Warning: 'Neuromorphic' in Psychiatry" %}}
Literature searches in psychiatry frequently return false positives where *"neuromorphic"* refers to **neuroanatomical brain morphology** (e.g., structural MRI cortical-thickness continua in Major Depressive Disorder) rather than neuromorphic computing hardware. Separate these strictly when building citation corpora.
{{% /callout %}}

#### 1.8 Drug Modeling & Conceptual Medical Frontiers {#emerging-medical}

{{< maturity tier="early" compact="true" >}}

- <span id="drug-development"></span>**Drug development & disease modeling:** Simulating aberrant network synchronization (e.g., ictal epileptiform oscillations or neurodegenerative synaptic loss) on brain-scale neuromorphic hardware as a rapid *in silico* assay for target discovery and therapeutic perturbation testing (overlapping with [Section 11](#neuroscience-connectomics) and the [Biohybrid / Wetware Sidebar](#biohybrid-sidebar)).
- **Emerging & conceptual frontiers:** Adaptive respiratory pacing, flexible gut/enteric sensing, skin-to-skin haptic communication, telepresence surgical haptics, and speculative long-horizon topics (cognitive enhancement, brain-to-brain interfaces) remain conceptual/future work.

> **Open reproducibility & prototyping:** Start with public clinical datasets (`CHB-MIT`, `MIT-BIH`, and [NeuroBench](/neuromorphic-computing/software/benchmarks/neurobench/)'s NHP motor-prediction and EEG motor-imagery benchmarks) trained in open PyTorch SNN stacks ([snnTorch](/neuromorphic-computing/software/snn-frameworks/snntorch/), [Norse](/neuromorphic-computing/software/snn-frameworks/norse/)). Off-the-shelf FPGAs ([YANA](/neuromorphic-computing/hardware/yana-fzi/), [ModNEF](/neuromorphic-computing/hardware/modnef/); see [EDA/scale limits](#open-prototyping-pathways)) can test compact benchtop SNN classifiers without an NDA, but do not match implantable microwatt thermal envelopes.

## Part II: Sensing, Edge & Photonic Platforms {#part-sensing-edge}

Four of these five verticals represent the closest commercial entry points for neuromorphic engineering (with photonics pursuing longer-horizon telecom and RF links): asynchronous sensors eliminate redundant data capture at the physical transducer, while sub-milliwatt edge chips deliver always-on audio, vision, and optical processing directly on device.

<!-- FIGURE BRIEF (Figure 3 - Event Vision, Micropower Cochleas & Photonic Equalization):
[FIGURE BRIEF — Figure 3: Part II — Sensing, Audio & Ultrafast Optical Signal Processing]
Layout: Three-panel technical strip (16:9).
Panel A (Event Vision / DVS): Asynchronous polarity spikes (+1/-1) tracking fast motion with >120 dB HDR and zero motion blur, feeding SpELL eye-tracking & Event2Audio laser-vibration recovery.
Panel B (Micropower Audio): Streamable Mel-to-spike encoder feeding 64K-68K parameter SNN / Xylo / Pulsar / AML100 core (<500 µW) for always-on KWS and VAD without cloud streaming.
Panel C (Neuromorphic Photonics): WDM silicon photonic waveguides performing sub-nanosecond analog optical equalization over 10,080 km fiber and 60 ns/layer RF-photonic modulation classification.
Suggested Caption: Change-driven vision and audio transducers remove bottlenecks at the microwatt edge, while optical neuromorphics target the opposite extreme: multi-GHz, sub-nanosecond links.
Suggested Alt Text: Three-panel diagram illustrating event-based vision spikes, microwatt keyword spotting audio silicon, and silicon photonic optical fiber equalization.
-->

### 2. Novel & Event-Based Sensing (Cross-Cutting Enabling Technology) {#event-based-sensing}

{{< vertical-meta maturity="deployed-proto" cluster="Sensing, Edge & Photonics" drivers="Eliminates redundant frame acquisition and ADC bottlenecks at the sensor; >120 dB dynamic range and microsecond timing" substrates="DVS / DAVIS Event Vision; Silicon Cochlea; Chemosensors / EGOFET" guides="Speck|/neuromorphic-computing/hardware/speck-synsense/;Data Tools|/neuromorphic-computing/software/data-tools/" >}}

Neuromorphic *sensors* output sparse, asynchronous event streams natively, preventing the ADC/frame-acquisition bottleneck before computing even begins.[^tayarani2021]

#### 2.1 Event-Based / Neuromorphic Vision (DVS, DAVIS)

{{< maturity tier="deployed-proto" compact="true" >}}

- **Core operating principle:** Independent asynchronous pixels fire events only when log-intensity changes exceed a threshold, delivering microsecond temporal resolution, >120 dB dynamic range, no motion blur, and sparse bandwidth.[^cazzato2024][^cimarelli2025]
- **Commercial silicon:** Beyond early iniVation DVXplorer units, stacked Prophesee-Sony IMX636/IMX637 sensors ship in mainstream industrial cameras ([Section 4.1](#imaging-hearables-hci)), while SynSense Aeveon (announced June 2026) is sampling native 1,000 fps multi-mode neuromorphic imaging silicon.[^visionvendors2026]
- **Optical vibration audio & speech recovery (Event2Audio):** Event cameras capturing laser-illuminated surface micro-vibrations recover intelligible multi-source audio and speech near real time without microphones, eliminating acoustic echo and enabling noisy or underwater sensing.[^cai2025event2audio]
- **Human-centered analysis & 3D reconstruction:** Dedicated open-access reviews cover event-based face, gaze, gesture, and body analysis,[^adra2025] while neural 3D rendering pipelines combine event streams with Neural Radiance Fields (NeRF) and Event-Enhanced 3D Gaussian Splatting (E2GS) for blur-free novel view synthesis.[^deguchi2024e2gs]

#### 2.2 Integrated Wearable Eye & Pupil Tracking {#eye-pupil-tracking}

{{< maturity tier="proto" compact="true" >}}

- **Fully spiking neuromorphic eye tracking (SpELL):** SpELL (*fully Spiking Eye-tracking at Low Latency*) pairs an event-throughput preprocessor with a hardware-compatible SNN for direct pupil-center regression. It achieves 2.83 px mean error off-chip across the Angelopoulos, Ini-30, and 3ET+ benchmarks (<4.5 px at 128×128 resolution) and demonstrates deployment directly on the [SynSense SPECK](/neuromorphic-computing/hardware/speck-synsense/) neuromorphic vision processor at on-chip power as low as ~2 mW *(measured on-chip, excluding external host input regulation and readout overhead)*.[^simpsi2026spell]

#### 2.3 Olfactory Sensing / "Electronic Nose" {#olfactory-sensing}

{{< maturity tier="proto" compact="true" >}}

- **Biomimetic SNN electronic noses:** Three-layer biomimetic SNNs paired with commercial metal-oxide gas sensor arrays estimate mixed-gas concentrations rapidly with lower error and less training data than random-forest baselines.[^xue2024enose]
- **Drift-resilient olfaction:** Neuromorphic machine-olfaction frameworks address turbulent plume dynamics, temporal spike coding, and chemosensor drift across repeated exposures.[^dennler2025olfaction]
- **Biosensor & diagnostics crossover:** Organic field-effect and electrochemical transistors (OFET/EGOFET/OECT) functionalized with receptors such as antibodies or aptamers are explored for point-of-care protein biomarker detection (e.g., HER2) alongside gas sensing and neuromorphic devices.[^niu2023oect]

> **Open reproducibility & prototyping:** Build event-camera pipelines with open data tools ([Tonic](/neuromorphic-computing/software/data-tools/tonic/), [Faery](/neuromorphic-computing/software/data-tools/faery/), [AEStream](/neuromorphic-computing/software/data-tools/aestream/)) paired with [Sinabs](/neuromorphic-computing/software/snn-frameworks/sinabs/) (open-source Speck/DVS PyTorch stack), [Norse](/neuromorphic-computing/software/snn-frameworks/norse/), [snnTorch](/neuromorphic-computing/software/snn-frameworks/snntorch/), and [NIR](/neuromorphic-computing/software/data-tools/neuromorphic-intermediate-representation/). For NDA-free hardware testing, see [YANA](/neuromorphic-computing/hardware/yana-fzi/) for event-driven FPGA inference and [SNE](/neuromorphic-computing/hardware/sne-pulp/) / [OpenSpike](/neuromorphic-computing/hardware/openspike-ucsc/) strictly as open-RTL/open-PDK architectural references (see [EDA/scale limits](#open-prototyping-pathways)).

### 3. Audio, Speech & Natural Language Processing {#audio-speech-nlp}

{{< vertical-meta maturity="deployed-proto" cluster="Sensing, Edge & Photonics" drivers="Sub-mW always-on wake word, local privacy-preserving voice UI, low-latency denoising" substrates="Digital SNN; Analog Non-Spiking ML; Hybrid SNN + MCU" guides="Xylo|/neuromorphic-computing/hardware/xylo-synsense/;Pulsar|/neuromorphic-computing/hardware/pulsar-by-innatera/;Akida|/neuromorphic-computing/hardware/akida-brainchip/;Loihi 2|/neuromorphic-computing/hardware/loihi-2-intel/" >}}

*(Algorithms and benchmarks are mapped below; consumer device form factors are summarized in [Section 5](#consumer-iot) and assistive hearables in [Section 4.2](#hearables-assistive-audio).)*

#### 3.1 Speech Recognition & Always-On Keyword Spotting

{{< maturity tier="deployed-proto" compact="true" >}}

- **Lightweight delay-learned spiking KWS:** Convolutional SNNs combining streamable Mel-to-Spike encoding with learnable synaptic delays achieve 94.37% (GSC-V1), 92.87% (GSC-V2), and 99.10% (Heidelberg Digits) using only 64K–68K parameters.[^li2026kws]
- **Sub-microwatt clock- and power-gated KWS:** Spike-driven clock- and power-gated SNN classifiers target always-on sub-microwatt IoT keyword spotting and wake-up.[^chundi2021kws]
- **Commercial edge audio silicon:** Shipping ultra-low-power chips—[SynSense Xylo Audio 2](/neuromorphic-computing/hardware/xylo-synsense/), [Innatera Pulsar](/neuromorphic-computing/hardware/pulsar-by-innatera/) (0.5 mW typical; vendor-reported 400 µW for audio scene classification), [BrainChip Akida](/neuromorphic-computing/hardware/akida-brainchip/), and Aspinity AML100 (<20 µA always-on, *analog non-spiking boundary*)—target always-on wake-word detection and voice activity detection (VAD) without background cloud recording.[^edgechips2026]

#### 3.2 Real-Time Speech Enhancement & Noise Suppression {#speech-enhancement}

{{< maturity tier="proto" compact="true" >}}

- **Intel Neuromorphic DNS Challenge (N-DNS):** Established a real-time speech-enhancement benchmark pairing a simulation track with a [Loihi 2](/neuromorphic-computing/hardware/loihi-2-intel/) hardware track; its sigma-delta SNN baseline achieved ~10x lower power-proxy compute (M-Ops/s) and 5x fewer parameters (22x smaller model size with quantization-aware training) than Microsoft NsNet2 in Track 1 benchmarks.[^timcheck2023]

#### 3.3 Environmental Sound Tagging & General Audio Classification

{{< maturity tier="proto" compact="true" >}}

- **Spiking Audio Tagging Robust Network (SATRN):** Integrates temporal–spatial attention, membrane-potential residual connections, and event-based encoding to approach or surpass established CNN/CRNN baselines—achieving 95.5% accuracy (vs. 95.9% ANN) on UrbanSound8K and 0.455 mAP (vs. 0.417 CRNN / 0.434 VGG-like) on FSD50K with improved noise robustness.[^gao2025satrn]

#### 3.4 Natural Language Processing

{{< maturity tier="early" compact="true" >}}

- Early-stage spiking demonstrations in sentiment analysis, document classification, and sequence modeling remain substantially less mature than edge audio processing and distinct from the LLM-on-neuromorphic frontier in [Section 13.1](#llm-inference).

> **Open reproducibility & prototyping:** Benchmark temporal audio on open datasets (`SHD`, `GSC`, `N-DNS`, and [NeuroBench](/neuromorphic-computing/software/benchmarks/neurobench/) keyword-spotting tracks) using [Tonic](/neuromorphic-computing/software/data-tools/tonic/) with [Rockpool](/neuromorphic-computing/software/snn-frameworks/rockpool/) (open-source Xylo/audio stack), [Norse](/neuromorphic-computing/software/snn-frameworks/norse/), or [snnTorch](/neuromorphic-computing/software/snn-frameworks/snntorch/). For NDA-free hardware evaluation, see [YANA](/neuromorphic-computing/hardware/yana-fzi/) (SHD-benchmarked event-driven FPGA) and [ReckOn](/neuromorphic-computing/hardware/reckon-frenkel/) (on-chip `e-prop` KWS RTL reference; see [EDA/scale limits](#open-prototyping-pathways)).

### 4. Commercial High-Speed Imaging, Hearables & Assistive HCI {#imaging-hearables-hci}

{{< vertical-meta maturity="deployed-proto" cluster="Sensing, Edge & Photonics" drivers="Blur-free high-speed metrology, all-day earbud power budgets, low-latency assistive HCI" substrates="Stacked Event Sensors; Sub-mW Edge Audio Silicon; Digital SNN" guides="Loihi|/neuromorphic-computing/hardware/loihi-intel/;SpiNNaker2|/neuromorphic-computing/hardware/spinnaker-2-university-of-dresden/" >}}

#### 4.1 Industrial Machine Vision, Sports Analytics & Computational Photography

{{< maturity tier="deployed-proto" compact="true" >}}

- **Commercial event cameras:** Stacked Prophesee-Sony IMX636/IMX637 sensors ship in industrial camera lines—including IDS Imaging uEye EVS (USB3, launched Mar 2025) and LUCID Vision Labs Triton2 EVS (2.5GigE, launched Oct 2024)—targeting high-speed vibration analysis, manufacturing metrology, and sports motion capture without motion blur.[^visionvendors2026]
- **Hybrid frame+event deblurring & 3D reconstruction:** Fusing event streams with RGB frames unlocks extreme motion deblurring and super-resolution,[^cimarelli2025] as well as event-guided NeRF and 3D Gaussian Splatting (E2GS, up to 140 FPS rendering; see [Section 2.1](#event-based-sensing)).[^deguchi2024e2gs]

#### 4.2 Always-On Hearables & Assistive Audio {#hearables-assistive-audio}

{{< maturity tier="proto" compact="true" >}}

- Distinct from surgical cochlear implants ([Section 1.4](#neuroprosthetics-sensory)), hearing aids, TWS earbuds, and communication headsets are key target markets for sub-milliwatt edge audio silicon ([Section 3.1](#audio-speech-nlp))[^edgechips2026] and spiking denoising architectures ([Section 3.2](#speech-enhancement))[^timcheck2023], though publicly disclosed shipping consumer hearable products with neuromorphic silicon remain rare.

#### 4.3 Smart Eyewear, Affective Computing & Assistive HCI {#smart-eyewear-hci}

{{< maturity tier="proto" compact="true" >}}

- **Commercial smart-glasses eye tracking:** Building on Speck neuromorphic eye-tracking prototypes (SpELL, [Section 2.2](#eye-pupil-tracking)),[^simpsi2026spell] Prophesee and Tobii partnered (May 2025) to commercialize ultra-low-power event-based eye tracking for compact smart eyewear.[^visionvendors2026]
- **Facial microexpression analysis:** Event cameras capture millisecond facial microexpressions missed by 30–60 fps video.[^adra2025]
- **Static ASL recognition on Intel Loihi:** SNNs on [Intel Loihi](/neuromorphic-computing/hardware/loihi-intel/) achieve 99.30% (Alphabet) and 99.03% (Digits) accuracy at 20.64x lower power (4.10x lower energy) than an Intel Neural Compute Stick 2.[^mohammadi2022asl]
- **Event-based ASL on SpiNNaker:** An end-to-end pipeline pairing a spiking visual-attention (`sVA`) ROI front-end *(validated on Apple M4 MPS at 68.29 ± 6.19 ms)* with a compact SNN classifier deployed on SpiNNaker achieves 92.27% accuracy in simulation and 83.1% on hardware at 3 ms classifier latency and ~0.565 mW *estimated dynamic synaptic power (computed from spike counts, excluding SpiNNaker board idle and baseline service power)*.[^liskova2026asl]

> **Open reproducibility & prototyping:** Start DVS gesture experiments with [Tonic](/neuromorphic-computing/software/data-tools/tonic/) paired with [Sinabs](/neuromorphic-computing/software/snn-frameworks/sinabs/), [Norse](/neuromorphic-computing/software/snn-frameworks/norse/), or [snnTorch](/neuromorphic-computing/software/snn-frameworks/snntorch/). [ReckOn](/neuromorphic-computing/hardware/reckon-frenkel/) and [SNE](/neuromorphic-computing/hardware/sne-pulp/) serve as inspectable open-RTL gesture references rather than turnkey kits (see [EDA/scale limits](#open-prototyping-pathways)).

### 5. Consumer Electronics, Wearables & IoT {#consumer-iot}

{{< vertical-meta maturity="deployed-proto" cluster="Sensing, Edge & Photonics" drivers="On-device privacy, multi-day battery life, zero cloud round-trip latency" substrates="Hybrid SNN + MCU; Analog Non-Spiking ML; Event Vision; Organic OECT" guides="Pulsar|/neuromorphic-computing/hardware/pulsar-by-innatera/;Xylo|/neuromorphic-computing/hardware/xylo-synsense/;Akida|/neuromorphic-computing/hardware/akida-brainchip/" >}}

Consumer and IoT deployments pull directly from the enabling silicon and benchmarks detailed in Sections 1–4:

- **Smart speakers, appliances & voice IoT:** Sub-milliwatt edge silicon ([Section 3.1](#audio-speech-nlp)) and clock/power-gated spiking classifiers enable local wake-word, VAD, and acoustic anomaly alerts without continuous cloud streaming.[^chundi2021kws][^edgechips2026]
- **Health wearables:** Event-driven ECG/PPG arrhythmia sensing (BioSpike-Net) and skin-conformable OECT patches ([Section 1.5](#cardiac-monitoring)).[^ding2026][^wang2023]
- **AR/VR smart glasses:** Event-based eye tracking on Speck ([Section 2.2](#eye-pupil-tracking))[^simpsi2026spell] and the Prophesee-Tobii eyewear collaboration ([Section 4.3](#smart-eyewear-hci)).[^visionvendors2026]
- **Smart home & IoT presence sensing:** Always-on local event-based anomaly and radar presence detection (including vendor-reported 600 µW radar-based presence detection on Pulsar) without continuous video streaming.[^edgechips2026]

> **Open reproducibility & prototyping:** Labs prototyping always-on classifiers before ordering commercial dev kits (`Pulsar`, `Xylo`, `Akida`) can benchmark compact quantized SNNs in [snnTorch](/neuromorphic-computing/software/snn-frameworks/snntorch/), [Norse](/neuromorphic-computing/software/snn-frameworks/norse/), [Rockpool](/neuromorphic-computing/software/snn-frameworks/rockpool/), or [Sinabs](/neuromorphic-computing/software/snn-frameworks/sinabs/), and synthesize pre-silicon FPGA baselines via [YANA](/neuromorphic-computing/hardware/yana-fzi/), [ModNEF](/neuromorphic-computing/hardware/modnef/), or [TENNLab FPGA](/neuromorphic-computing/hardware/tennlab-fpga/) (see [EDA/scale limits](#open-prototyping-pathways); FPGA static power exceeds sub-milliwatt commercial ASICs).

### 6. Ultrafast Optical Signal Processing {#neuromorphic-photonics}

{{< vertical-meta maturity="proto" cluster="Sensing, Edge & Photonics" drivers="Sub-nanosecond optical latency, multi-tens-of-GHz bandwidth, avoiding O-E-O bottlenecks" substrates="Silicon Photonics; Photonic Reservoir Computing; RF-Photonic DNN" >}}

Like Event-Based Sensing ([Section 2](#event-based-sensing)), **neuromorphic photonics** acts as a cross-cutting physical substrate enabling ultrafast wave-domain signal processing, with downstream workloads connecting directly to 5G/6G optical telecom ([Section 17.2](#telecommunications)) and wideband RF spectrum processing ([Section 21.2](#defense-cybersecurity)).

{{% callout variant="boundary" title="Physical Substrate Note: Optical vs. Electronic Neuromorphic Hardware" %}}
Photonic neuromorphic architectures use light rather than electrons to achieve **sub-nanosecond latency**, **multi-tens-of-GHz modulation bandwidth**, and ultrafast parallel linear/nonlinear operations, making them architecturally distinct from electronic spiking neural networks.[^elsrouji2022]
{{% /callout %}}

- **Long-haul optical fiber nonlinearity compensation:** CMOS-compatible wavelength-division-multiplexed silicon photonic-electronic neural networks equalize nonlinear fiber distortions over a 10,080 km submarine transmission link in the analog optical domain.[^huang2021fiber]
- **Hybrid optical-electrical 6G fiber chips:** EU SpikeHERO (launched Oct 2025) extends optical-electrical SNN equalization toward real-time telecom fiber monitoring ([Section 17.2](#telecommunications)).[^eu2025spikehero]
- **All-optical packet networking:** Integrated photonic reservoir computers with all-optical readout demonstrate 3-bit optical packet-header recognition and high-speed nonlinear optical logic without O-E-O bottlenecks.[^ma2023photonic]
- **Wideband RF photonics:** Analog RF-photonic deep-learning processors (MAFT-ONN) achieve 60 ns time-of-flight latency per layer *(1 ms Gabor-limit readout)* for wideband wireless modulation classification ([Section 21.2](#defense-cybersecurity)).[^rfphotonic2025]

## Part III: Embodied Autonomy, Mobility & Extreme Environments {#part-autonomy-mobility}

Mobile robots, drones, spacecraft, vehicles, and underwater systems demand millisecond sensorimotor reaction loops under tight battery, thermal, radiation, or bandwidth envelopes where cloud offloading is impossible.

<!-- FIGURE BRIEF (Figure 5 - Millisecond Sensorimotor Loops Under Extreme SWaP):
[FIGURE BRIEF — Figure 5: Part III — Embodied Autonomy & Extreme Environments]
Layout: Four-quadrant system diagram (16:9).
Q1 (Robotics): Force-torque peg-in-hole RL & adaptive wheelchair arm on Loihi + ROLLS DVS navigation.
Q2 (Space & Aerospace): ISS Falcon Neuro (DAVIS 240C), ground SSA (EBSSA), and Loihi 2 SatCom payload interference detection.
Q3 (Automotive & AV): Event-based DMS (Spiking-DD), spiking FMCW radar (KI-ASIC/SpiNNaker2), and POLYN VibroSense TPMS with an explicit ISO 26262 / SOTIF certification boundary callout.
Q4 (Maritime / Subsea): Underwater optical ISAC (U-OISAC) combining modulated LED links with event-camera turbidity sensing.
Suggested Caption: Extreme SWaP, harsh lighting, and GPS- or downlink-denied conditions drive neuromorphic pilots across robotic, orbital, automotive, and subsea autonomy.
Suggested Alt Text: Four-quadrant diagram depicting neuromorphic robotics, orbital spacecraft event tracking, automotive radar and DMS with safety certification boundary, and underwater optical sensing.
-->

### 7. Robotics {#robotics}

{{< vertical-meta maturity="proto" cluster="Autonomy & Mobility" drivers="Millisecond sensorimotor loops, tight onboard payload/battery SWaP, online inertia adaptation" substrates="Digital SNN; Mixed-Signal Analog (ROLLS); Event Vision (DVS)" guides="Loihi|/neuromorphic-computing/hardware/loihi-intel/;ROLLS|/neuromorphic-computing/hardware/rolls-ini/;Nengo|/neuromorphic-computing/software/snn-frameworks/nengo/" >}}

Embodied intelligence is a natural home for neuromorphic hardware because biological sensorimotor loops demand millisecond reaction times under tight onboard weight and battery budgets.[^bartolozzi2022]

#### 7.1 Manipulation & Industrial Robotic Arms

{{< maturity tier="proto" compact="true" >}}

- **Force/torque insertion & domain-randomized RL on Loihi:** Spiking reinforcement-learning controllers trained with domain randomization solve force-torque-feedback robotic peg-in-hole insertion tasks with [Intel Loihi](/neuromorphic-computing/hardware/loihi-intel/) hardware in the loop, demonstrating robustness to real-world parameter uncertainty.[^amaya2023peg]
- **Online-learning assistive robotic arms:** Neuromorphic adaptive controllers deployed on Intel Loihi drive physical wheelchair-mounted robotic arms for activities of daily living while compensating online for unexpected payload inertia.[^ehrlich2022arm]
- **Multi-DOF inverse dynamics:** [Nengo](/neuromorphic-computing/software/snn-frameworks/nengo/)-based and REACH-inspired spiking inverse-dynamics controllers operate multi-DOF manipulators.[^dewolf2020][^dewolf2023loihi]

#### 7.2 Mobile Robot Locomotion, Localization & Bio-Inspired Robots

{{< maturity tier="proto" compact="true" >}}

- **Closed-loop analog navigation (ROLLS + DVS):** Mixed-signal analog/digital neuromorphic processors ([ROLLS](/neuromorphic-computing/hardware/rolls-ini/)) interfaced directly with a DVS camera execute real-time obstacle avoidance and target acquisition on autonomous mobile robots despite analog device mismatch.[^milde2017]
- **Spiking CPG locomotion:** Central pattern generators (CPGs) deployed on SpiNNaker and Intel Loihi boards control simulated lamprey swimming locomotion.[^angelidis2021]
- **Neuromorphic signal filtering:** Spike-domain filters process low-latency robot sensor streams.[^garciasebastian2022]

#### 7.3 Drones & UAVs: Vision and Flight Control

{{< maturity tier="proto" compact="true" >}}

One of the most active end-to-end robotics frontiers.

- **Event-based UAV perception & control:** Systematic reviews of event-camera UAV systems highlight microsecond visual odometry, agile obstacle avoidance, high-dynamic-range flight, and onboard spiking perception-to-control pipelines.[^akanbi2026uav]
- **Spiking optical flow:** Stateless convolutional SNNs estimate dense optical flow directly from event-camera streams using lightweight architectures (~1.2M parameters).[^cuadrado2023of]
- **Airborne beacon tracking & drone detection:** Event-based spiking optical-flow pipelines enable simultaneous optical beacon identification and tracking on simulated inspection drones,[^vonarnim2024uav] while magnocellular-inspired SNNs extract motion cues for low-latency drone detection.[^zheng2025drone]

#### 7.4 Underwater & Maritime Robotics {#underwater-robotics}

{{< maturity tier="proto" compact="true" >}}

- Autonomous underwater vehicles (AUVs) combine event-based optical sensing and communication (U-OISAC) with bio-inspired multimodal fusion for long-endurance subsea inspection in turbid, GPS-denied waters (detailed in [Section 10](#maritime-underwater)).

#### 7.5 Legged, Multi-Tasking & Swarm Robotics

{{< maturity tier="proto-early" compact="true" >}}

- Multi-tasking embodied platforms with continual on-device learning build on tightly coupled sensorimotor loops,[^bartolozzi2022] while decentralized reward-modulated SNNs for self-organizing drone-swarm collision avoidance remain an early research frontier.

#### 7.6 Olfactory Robotics

{{< maturity tier="proto-early" compact="true" >}}

- Mobile robots using neuromorphic electronic noses for real-time chemical plume tracking and gas-source localization remain early lab prototypes (see [Section 2.3](#olfactory-sensing)).[^tayarani2021][^dennler2025olfaction]

> **Open reproducibility & prototyping:** Robotics groups can start with open control stacks ([Nengo](/neuromorphic-computing/software/snn-frameworks/nengo/), [Norse](/neuromorphic-computing/software/snn-frameworks/norse/)) and deploy event-driven inference on the AMD Kria KR260 Robotics Starter Kit via [YANA](/neuromorphic-computing/hardware/yana-fzi/). For open-RTL architectural references (not turnkey boards), see [ReckOn](/neuromorphic-computing/hardware/reckon-frenkel/) (`e-prop` navigation) and PULP's [SNE](/neuromorphic-computing/hardware/sne-pulp/) (Kraken nano-UAV event-vision SoC; see [EDA/scale limits](#open-prototyping-pathways)).

### 8. Space & Aerospace {#space-aerospace}

{{< vertical-meta maturity="deployed-proto" cluster="Autonomy & Mobility" drivers="Extreme SWaP, limited downlink bandwidth, HDR orbital optics, radiation environments" substrates="Space-Modified DAVIS Cameras; Digital SNN; RRAM (research)" guides="Loihi 2|/neuromorphic-computing/hardware/loihi-2-intel/" >}}

Space systems combine extreme SWaP limits, tight downlink bandwidth, high-dynamic-range optical scenes, and harsh radiation environments, creating unique drivers for neuromorphic adoption.

#### 8.1 Onboard Spacecraft Processing & Radiation Tolerance

{{< maturity tier="proto" compact="true" >}}

- **AFRL spaceflight programs:** The U.S. Air Force Research Laboratory's Neuromorphic Computing Intelligence Systems+ (NICS+) 6.2 program targets on-system learning in space and airborne platforms, alongside the FalconSAT-X AI Neuromorphic-computing Technology Experiment (ANTE).[^afrl2024space]
- **Radiation resilience & RRAM bottlenecks:** Neuromorphic architectures are actively investigated for space fault tolerance via inherently parallel redundancy, information-theoretic error detection and masking, and error-correcting memory modules (as incorporated in Loihi),[^afrl2024space] while memristive/RRAM in-memory payloads remain constrained for flight qualification by thermal sensitivity and device non-idealities.

#### 8.2 Satellite Communications & Earth-Observation Edge Compute {#satcom-earth-observation}

{{< maturity tier="proto" compact="true" >}}

- **ESA Neuro SatCom:** Benchmarking under ESA's neuromorphic SatCom studies compared SNNs on [Intel Loihi 2](/neuromorphic-computing/hardware/loihi-2-intel/) against CNNs on a Xilinx VCK5000 Versal accelerator across three payload workloads: flexible radio resource allocation, onboard RF interference detection/classification, and dynamic digital beamforming. Results show substantial onboard energy-efficiency opportunities for power-constrained spacecraft.[^lagunas2024satcom][^esa2022neurosatcom]
- **Onboard Earth-observation filtering:** Exploratory mission concepts investigate onboard spectral and event anomaly filtering to reduce raw downlink bandwidth from LEO Earth-observation satellites.

#### 8.3 Spacecraft Attitude Estimation & Rendezvous Control

{{< maturity tier="early" compact="true" >}}

- Conceptual and simulation-stage SNN filtering and spiking control architectures are explored for autonomous satellite rendezvous and docking.

#### 8.4 Space Situational Awareness (SSA) & Orbital Event Cameras

{{< maturity tier="deployed-proto" compact="true" >}}

- **Neuromorphic cameras in orbit (Project Falcon Neuro):** Operated jointly by the U.S. Air Force Academy (USAFA) and Western Sydney University's ICNS, Falcon Neuro flew two space-modified DAVIS 240C neuromorphic cameras aboard the International Space Station (ISS) from January 2022 to January 2024, collecting >200 orbital recordings of lightning, sprites, and Earth/orbital scenes.[^mcharg2022][^mcharg2024]
- **Ground-based SSA observatories & open datasets:** Western Sydney University's ICNS demonstrated real-time event-based unsupervised feature consolidation and tracking of resident space objects with microsecond temporal resolution and sparse event-driven data rates,[^ralph2022ssa] releasing the public EBSSA benchmark of multi-sensor day/night recordings and 572 labeled space objects.[^afshar2020]
- **Operational orbital debris & proximity-navigation R&D:** The EU EIC Pathfinder AstrAware consortium (Politecnico di Milano, Arcsec) is developing an onboard Space Situational Awareness (SSA) and relative proximity-navigation sensor suite fusing neuromorphic cameras with adapted star trackers toward TRL 4 flatsat validation, which has not yet entered orbital service.[^eu2025astraware]

#### 8.5 Aviation

{{< maturity tier="early" compact="true" >}}

- Aircraft fault detection, autonomous navigation, and cockpit assistance remain early-stage conceptual areas with limited public engineering validation.

> **Open reproducibility & prototyping:** Orbital sensing work can build on the public `EBSSA` space-situational-awareness dataset and open event-data tools ([Tonic](/neuromorphic-computing/software/data-tools/tonic/), [Faery](/neuromorphic-computing/software/data-tools/faery/)). Because pre-flight SEU/TMR fault-injection studies require inspectable RTL unavailable in black-box ASICs, open-RTL baselines ([TENNLab FPGA](/neuromorphic-computing/hardware/tennlab-fpga/), [ODIN](/neuromorphic-computing/hardware/odin-frenkel/)/[tinyODIN](/neuromorphic-computing/hardware/tinyodin-frenkel/)) can be studied on lab FPGAs (see [EDA/scale limits](#open-prototyping-pathways); none are flight-qualified rad-hard silicon).

### 9. Automotive & Autonomous Vehicles {#automotive-av}

{{< vertical-meta maturity="proto" cluster="Autonomy & Mobility" drivers="Blur-free cabin/road perception, FMCW radar efficiency, in-tire edge sensing" substrates="Event Vision; Digital SNN; Analog Non-Spiking Cores (NASP)" guides="Akida|/neuromorphic-computing/hardware/akida-brainchip/;SpiNNaker2|/neuromorphic-computing/hardware/spinnaker-2-university-of-dresden/" >}}

#### 9.1 Driver Monitoring Systems (DMS)

{{< maturity tier="proto" compact="true" >}}

- **Event-based driver distraction & drowsiness monitoring:** SNN pipelines (Spiking-DD) analyzing event-camera facial dynamics detect driver distraction efficiently at the edge,[^shariff2024] building on event-based facial and eye/mouth motion drowsiness datasets reviewed across human-centered event-vision surveys.[^adra2025]
- **On-device personalization & cabin monitoring:** Commercial neuromorphic processors ([BrainChip Akida](/neuromorphic-computing/hardware/akida-brainchip/)) target low-power automotive in-cabin driver and occupant monitoring (DMS/IMS) and edge voice/sensor processing.[^edgechips2026]

#### 9.2 Automotive Radar & Perception Processing

{{< maturity tier="proto" compact="true" >}}

- **Spiking automotive radar (BMBF KI-ASIC):** Germany's KI-ASIC consortium replaced stages of the FMCW automotive radar pipeline—including the Fourier transform,[^lopezrandulfe2021] spiking CA-CFAR/OS-CFAR target detection, and target classification (~200x fewer operations than a reference ANN) targeting [SpiNNaker2](/neuromorphic-computing/hardware/spinnaker-2-university-of-dresden/)[^vogginger2022radar]—followed by spiking neural resonators for FMCW range and angle estimation.[^reeb2025radar]
- **Event-based automotive perception:** End-to-end event-based object detection surveys benchmark dense, spiking, and graph-based perception pipelines across GEN1, 1MP, and static traffic datasets,[^smagulova2025ad] alongside application-driven neuromorphic vision reviews covering edge automotive workloads.[^cazzato2024][^cimarelli2025]

#### 9.3 ADAS & Tire-Road Friction Estimation

{{< maturity tier="proto" compact="true" >}}

- **In-tire analog neuromorphic sensing *(analog non-spiking boundary; POLYN VibroSense TMS engineering-sample pilot)*:** Embedding analog neuromorphic silicon directly inside a Tire Pressure Monitoring System (TPMS) node estimates real-time peak tire-road friction from physical tire vibrations. POLYN announced tapeout of its engineering test chip with GlobalFoundries (April 2026), delivered engineering TPMS nodes for customer evaluation (Sept 2026), tested the system at the Applus IDIADA proving ground, and separately reported an unnamed third-party test showing a 12% shorter stopping distance from 40 km/h on wet basalt (55.5 m vs. 63.2 m; *vendor-reported rather than a published study, and not yet series-production deployed*).[^edgechips2026]
- **Visible light communication & localization (E-VLC):** Event cameras decode high-frequency modulated LEDs and perform motion-compensated localization across indoor and outdoor scenes with lower motion-blur sensitivity than frame-based AR markers.[^shiba2025evlc]

#### 9.4 Sensor-Edge Integration & Certification Bottlenecks

{{< maturity tier="proto" compact="true" >}}

{{% callout variant="caveat" title="Functional-Safety Bottleneck: ISO 26262 & SOTIF" %}}
Co-locating neuromorphic cores inside camera, radar, or tire modules minimizes data transport and thermal overhead. However, ISO 26262 / SOTIF functional-safety certification frameworks for asynchronous spiking hardware remain immature, confining near-term automotive adoption to advisory DMS, comfort, and auxiliary ADAS perception rather than primary safety-of-life actuation.
{{% /callout %}}

> **Open reproducibility:** Event-based automotive perception can be benchmarked directly on the public `GEN1` and `1MP` datasets (with Prophesee `1MP` featured on [NeuroBench](/neuromorphic-computing/software/benchmarks/neurobench/)'s Event Camera Object Detection leaderboard), paired with [Tonic](/neuromorphic-computing/software/data-tools/tonic/), [Faery](/neuromorphic-computing/software/data-tools/faery/), and open PyTorch SNN stacks ([snnTorch](/neuromorphic-computing/software/snn-frameworks/snntorch/), [Norse](/neuromorphic-computing/software/snn-frameworks/norse/), [Sinabs](/neuromorphic-computing/software/snn-frameworks/sinabs/)).

### 10. Maritime & Underwater {#maritime-underwater}

{{< vertical-meta maturity="proto" cluster="Autonomy & Mobility" drivers="Severe battery limits, optical scattering, acoustic clutter, GPS-denied subsea links" substrates="Event Vision; Multimodal Spiking Fusion" >}}

Subsea and littoral environments impose severe battery, acoustic-clutter, and optical-scattering constraints on autonomous platforms (cross-referencing [Sections 7.4](#underwater-robotics) and [21.3](#digital-twins-maritime-swarms)):

- **Underwater optical ISAC (U-OISAC):** Experimental systems pair modulated LED transmitters with an event-camera receiver on underwater vehicles, recovering high-speed optical wireless data while exploiting negative-event counts to estimate water turbidity in real time without dedicated turbidity probes.[^fang2026uoisac]
- **Exploratory subsea autonomy:** Conceptual and early research explores spiking hydrophone/sonar clutter rejection and bio-inspired multimodal fusion (hydrodynamic flow and magnetoreception) for long-endurance GPS-denied operation.

## Part IV: Scientific, Mathematical & Brain-Scale Computing {#part-science-brain-scale}

A major post-2022 shift expanded neuromorphic engineering far beyond sensory perception into whole-connectome neuroscience, sparse PDE solving, combinatorial optimization, collider triggers, radio astronomy, and quantum/cryogenic control.

<!-- FIGURE BRIEF (Figure 8 - Non-Cognitive Science, Collider Triggers & Brain-Scale Systems):
[FIGURE BRIEF — Figure 8: Part IV — Scientific, Mathematical & Brain-Scale Computing]
Layout: Three-panel scientific visualization (16:9).
Panel A (PDEs & Optimization): Sparse Finite Element Method (FEM) mesh mapped onto cortical-inspired Loihi 2 spiking populations solving the Poisson PDE, paired with physical QUBO/Ising annealing.
Panel B (Extreme-Rate Physics): CERN HL-LHC trigger filtering reducing 40 MHz raw rate to <75 kHz (MP-AIMC + smart-pixel SNNs) alongside Xylo 2 100 mW instrument-scaled radio-telescope RFI flagging.
Panel C (Whole-Brain Simulation): Drosophila FlyWire connectome (140K neurons, 50M synapses) running >100x faster on 12 Loihi 2 chips, beside BrainScaleS-2 operating at 1,000x biological real time.
Suggested Caption: Post-2022 neuromorphic milestones demonstrate utility on classical numerical PDEs, extreme-rate physics triggers, and accelerated whole-connectome simulations.
Suggested Alt Text: Three-panel scientific schematic showing a spiking finite-element PDE mesh, LHC 40 MHz to 75 kHz trigger filtering, and Drosophila connectome mapping with accelerated analog plasticity.
-->

### 11. Computational Neuroscience, Connectomics & Brain Simulation {#neuroscience-connectomics}

{{< vertical-meta maturity="deployed-proto" cluster="Science, Math & Brain-Scale" drivers="Real-time & accelerated multi-area plasticity, whole-connectome emulation" substrates="Digital Spiking Clusters; Accelerated Mixed-Signal Analog" guides="Loihi 2|/neuromorphic-computing/hardware/loihi-2-intel/;BrainScaleS-2|/neuromorphic-computing/hardware/brainscales-2-universitat-heidelberg/;SpiNNaker2|/neuromorphic-computing/hardware/spinnaker-2-university-of-dresden/;Brian 2|/neuromorphic-computing/software/snn-frameworks/brian/" >}}

*(The founding scientific mission of large-scale neuromorphic engineering.)*

| Platform | Scale / Architecture | Key Benchmark or Speed | Institution / Deployment |
|---|---|---|---|
| **12 × Intel Loihi 2** | ~140K neurons, 50M synapses (*Drosophila* FlyWire) | >100x speedup vs. [Brian 2](/neuromorphic-computing/software/snn-frameworks/brian/) on sparse activity[^wang2025flywire] | Sandia National Laboratories |
| **Intel Hala Point** | 1,152 Loihi 2 chips, 1.15B neurons, 128B synapses | Multi-area cortical & large-scale research[^intel2024hala] | Sandia National Laboratories |
| **Darwin Monkey ("Wukong")** | 960 Darwin-III chips, >2B neurons, >100B synapses | Unveiled August 2025 (~2,000 W typical)[^zju2025darwin] | Zhejiang University |
| **SpiNNaker2 Clusters** | Multi-board many-core ARM neuromorphic fabric (Sparxity) | Large-scale spiking & dendritic modeling[^sparxity2026] | Sandia NERL Braunfels (~175M neurons), UTSA THOR, Jülich JUBIS/ESAB |
| **[BrainScaleS-2](/neuromorphic-computing/hardware/brainscales-2-universitat-heidelberg/)** | Mixed-signal analog multi-compartment neurons + STDP | ~1,000x biological real time[^christensen2022] | Heidelberg University / EBRAINS |

#### 11.1 Whole-Connectome & Brain-Scale Simulation

{{< maturity tier="proto" compact="true" >}}

- **Whole-brain connectome mapping on Loihi 2:** Sandia researchers mapped the complete adult *Drosophila* (FlyWire) connectome (~140,000 neurons and 50 million synapses) onto 12 [Intel Loihi 2](/neuromorphic-computing/hardware/loihi-2-intel/) chips, achieving >100x speedup over conventional [Brian 2](/neuromorphic-computing/software/snn-frameworks/brian/) simulations during sparse network activity.[^wang2025flywire]
- **Billion-neuron research machines:** Intel Hala Point (1.15B neurons at Sandia),[^intel2024hala] Zhejiang University's Darwin Monkey / "Wukong" (>2B neurons, >100B synapses across 960 Darwin-III chips, Aug 2025),[^zju2025darwin] and multi-board [SpiNNaker2](/neuromorphic-computing/hardware/spinnaker-2-university-of-dresden/) clusters (deployed at Sandia NERL Braunfels, UTSA THOR, and Jülich JUBIS/ESAB)[^sparxity2026] target multi-area cortical, hippocampal, and active-dendrite modeling at unprecedented speed and scale.

#### 11.2 Accelerated Biological Plasticity Studies

{{< maturity tier="deployed-proto" compact="true" >}}

- **BrainScaleS-2 (Heidelberg / EBRAINS):** Mixed-signal analog single-chip (HICANN-X) architecture emulating multi-compartment biological neurons and STDP at ~1,000x biological real time, compressing days of biological learning, sleep consolidation, and structural plasticity into minutes (or hours into seconds).[^christensen2022]

> **Open reproducibility & small-circuit plasticity testbeds:** Most labs start with open neuroscience simulators ([Brian 2](/neuromorphic-computing/software/snn-frameworks/brian/), [NEST](/neuromorphic-computing/software/snn-frameworks/nest/), [GeNN](/neuromorphic-computing/software/snn-frameworks/genn/)) and public connectomes such as *Drosophila* `FlyWire`. For white-box on-chip STDP or Izhikevich circuit dynamics directly in RTL (not brain-scale emulation), see ORNL's [NeuroCoreX](/neuromorphic-computing/hardware/neurocorex-ornl/) and [ODIN](/neuromorphic-computing/hardware/odin-frenkel/) (small-circuit testbeds; see [EDA/scale limits](#open-prototyping-pathways)). Educators seeking low-cost classroom or outreach neuron PCBs can browse the [Neuromorphic Hardware Guide](/neuromorphic-computing/hardware/).

### 12. Non-Cognitive Mathematical & Scientific Computing {#non-cognitive-science}

{{< vertical-meta maturity="proto" cluster="Science, Math & Brain-Scale" drivers="Native sparse graph messaging, fine-grained parallelism, energy-efficient optimization" substrates="Digital Spiking (Loihi 2 / SpiNNaker2); Memristor & FeFET Annealers" guides="Loihi 2|/neuromorphic-computing/hardware/loihi-2-intel/;SpiNNaker2|/neuromorphic-computing/hardware/spinnaker-2-university-of-dresden/" >}}

*(A major post-2022 expansion demonstrating that neuromorphic hardware solves classical numerical and optimization problems, not just neural perception.)*[^aimone2022]

#### 12.1 Partial Differential Equations (PDEs) & Physics Simulation {#pde-physics-simulation}

{{< maturity tier="proto" compact="true" >}}

- **Sparse Finite Element Method (FEM) on Intel Loihi 2:** Sandia researchers Bradley Theilman and James Aimone mapped sparse finite-element mesh interactions onto cortical-inspired spiking populations on [Intel Loihi 2](/neuromorphic-computing/hardware/loihi-2-intel/), solving the Poisson PDE with comparable numerical accuracy and near-ideal parallel scaling.[^theilman2025] This opens a pathway toward compositional spiking PDE operators and fault-tolerant physics solvers.

#### 12.2 Combinatorial Optimization, QUBO & Physical Ising Annealers

{{< maturity tier="proto" compact="true" >}}

- **Digital spiking QUBO solvers:** Quadratic Unconstrained Binary Optimization (QUBO) on Intel Loihi 2 yields feasible solutions in ~1 ms, up to 37x energy efficiency vs. CPU baselines.[^pierro2024]
- **Constraint satisfaction:** Explored via stochastic spiking networks on SpiNNaker.[^fonsecaguerra2017]
- **Thermodynamic & device-intrinsic annealers *(memristive & FeFET compute-in-memory physical annealing substrate; non-spiking)*:** Weight annealing in memristive Hopfield networks,[^fahimi2021] quantum-inspired parallel annealing in analog memristor crossbars,[^jiang2023mem] and ferroelectric compute-in-memory annealers[^yin2024fe] execute stochastic combinatorial optimization directly in physical device dynamics.
- **Neuromorphic Quadratic Programming for MPC:** Solving convex quadratic programs on neuromorphic hardware for fast, low-power Model Predictive Control (MPC) in robotics.[^mangalore2024]

#### 12.3 Graph Analytics & Random Walks

{{< maturity tier="proto" compact="true" >}}

- Native sparse graph topologies on neuromorphic processors support random walks, shortest-path search, and Monte Carlo sampling primitives reviewed across non-cognitive neuromorphic surveys.[^aimone2022]

### 13. Large-Scale AI, Data Centers & Scientific Computing {#large-scale-ai-hpc}

{{< vertical-meta maturity="proto-early" cluster="Science, Math & Brain-Scale" drivers="AI electricity/water footprint, MatMul-free sparsity, 40 MHz collider trigger rates" substrates="Digital SNN; Mixed-Precision AIMC (non-spiking ANN boundary); Heterogeneous HPC" guides="Loihi 2|/neuromorphic-computing/hardware/loihi-2-intel/" >}}

#### 13.1 Energy-Efficient LLM Inference {#llm-inference}

{{< maturity tier="proto-early" compact="true" >}}

- **Spiking / sparse LLMs on Intel Loihi 2:** Active research adapts MatMul-free ternary-weight language models (370M parameters) to [Loihi 2](/neuromorphic-computing/hardware/loihi-2-intel/) using activation sparsity and event-driven updates—verifying a single block across 120 neurocores on physical silicon and reporting *estimated* full-model projections of up to 3x throughput and 2x lower energy vs. an edge GPU (Jetson Orin Nano FP16).[^abreu2025]
- **Neuromorphic Masked Diffusion Language Models (N-MDLM):** Combines spike-induced sparsity with block/masked diffusion denoising rather than sequential autoregressive decoding to attack both compute and memory-bandwidth bottlenecks.[^nmdlm2026]

#### 13.2 Sustainable AI Data Centers & Heterogeneous Orchestration

{{< maturity tier="early" compact="true" >}}

- Community roadmaps investigate integrating neuromorphic accelerators alongside GPUs in green data centers to curb AI electricity, cooling-water, and embodied-carbon footprints,[^christensen2022] alongside exploratory heterogeneous scheduling across GPU, CPU, and neuromorphic pools.

#### 13.3 High-Performance Computing (HPC), DOE Roadmaps & High-Energy Physics

{{< maturity tier="proto-early" compact="true" >}}

- **U.S. DOE ASCR Science Roadmap:** The *2024 ASCR Workshop on Neuromorphic Computing for Science* report (Sept 2024)[^doe2024ascr] outlines a national strategy targeting beyond-exascale scientific simulation, sparse numerical algorithms, and intelligent laboratory agents.
- **High-Energy Physics: MP-AIMC trigger benchmark *(AIMC non-spiking ANN boundary)*:** Mixed-precision Analog In-Memory Computing (MP-AIMC) running anomaly-detection ANNs reduced the simulated LHC trigger rate from 40 MHz down to <75 kHz at *modeled/estimated* performance up to 10x lower latency and 1,000x lower energy compared to measured CPU/GPU baselines.[^aplml2023]
- **High-Energy Physics: True spiking collider filters:** Evolutionary spiking neural networks designed for HL-LHC smart-pixel on-sensor filtering achieve ~91% signal efficiency with roughly half the parameters of a comparable deep neural network for transverse-momentum particle track rejection.[^kulkarni2023hep]
- **Climate & weather modeling:** Exploratory SNN research investigates low-energy climate-pattern emulation *(distinct from standard deep-learning weather models such as NeuralGCM and Aurora)*.

> **Open reproducibility:** Profile sparse and spiking model footprints using [NeuroBench](/neuromorphic-computing/software/benchmarks/neurobench/)'s sparsity and operation-count metrics harness alongside open training stacks ([snnTorch](/neuromorphic-computing/software/snn-frameworks/snntorch/), [Norse](/neuromorphic-computing/software/snn-frameworks/norse/), [GeNN](/neuromorphic-computing/software/snn-frameworks/genn/)).

### 14. Fundamental Physics Beyond Colliders: Radio Astronomy & Quantum Systems {#radio-astronomy-quantum}

{{< vertical-meta maturity="proto-early" cluster="Science, Math & Brain-Scale" drivers="Real-time RFI/transient streams, picosecond/attojoule cryogenic readout" substrates="Digital SNN (Xylo); Circuit-QED Quantum Reservoirs; SFQ / Josephson Junctions" guides="Xylo|/neuromorphic-computing/hardware/xylo-synsense/" >}}

#### 14.1 Radio Astronomy

{{< maturity tier="proto" compact="true" >}}

- **Fast Radio Burst (FRB) detection:** Spiking Neural Dedispersion (SND) maps real-time millisecond radio-transient dedispersion pipelines onto neuromorphic hardware (*estimated* 68 mW/beam integer mode or 1.2 mW binary mode on synthetic Northern Cross FRB data).[^radioastro2026snd]
- **Radio Frequency Interference (RFI) mitigation:** Compact SNNs match large ANN baselines for real-time radio-telescope RFI flagging,[^radioastro2025rfi] with physical deployment on [SynSense Xylo 2](/neuromorphic-computing/hardware/xylo-synsense/) silicon validated via on-chip power measurements to achieve *instrument-scaled* inference at ~100 mW.[^pritchard2026xylo]

#### 14.2 Quantum Physics, Quantum Neuromorphics & Cryogenic Control

{{< maturity tier="proto-early" compact="true" >}}

- **Quantum many-body physics *(AIMC non-spiking ANN boundary)*:** Analog in-memory computing architectures benchmarked for evaluating 2D quantum many-body ground states via neural-network wavefunctions.[^aplml2023]
- **Quantum neuromorphic & reservoir computing:** Coherently coupled quantum oscillators,[^dudas2023qrc] experimental circuit-QED superconducting-resonator quantum reservoirs (read out via an ancilla qubit),[^carles2026qrc] and noisy/memory-augmented quantum reservoir architectures[^burgess2025qrc][^ercim2026] harness quantum Hilbert-space dynamics for temporal signal processing.
- **Cryogenic & superconducting spiking hardware:** Josephson-junction Single Flux Quantum (SFQ) synaptic weighting circuits[^schneider2020sfq] and bio-inspired superconducting spiking neurons operating at picosecond, attojoule energy scales[^schegolev2023jj] are researched for ultra-low-dissipation control and readout directly inside cryogenic dilution refrigerators.

> **Open reproducibility:** Radio-astronomy RFI and transient SNN pipelines can be prototyped in open PyTorch stacks including [Rockpool](/neuromorphic-computing/software/snn-frameworks/rockpool/) (the open-source deployment stack for Xylo hardware), [snnTorch](/neuromorphic-computing/software/snn-frameworks/snntorch/), and [Norse](/neuromorphic-computing/software/snn-frameworks/norse/).

## Part V: Industrial, Infrastructure & Environmental Operations {#part-industrial-infrastructure}

Continuous monitoring across factories, power grids, telecom networks, urban corridors, bridges, seismic arrays, and ecosystems generates relentless time-series streams that are overwhelmingly idle between rare anomalies.

<!-- FIGURE BRIEF (Figure 6 - Distributed Always-On Physical Infrastructure & Environmental Sensing):
[FIGURE BRIEF — Figure 6: Part V — Always-On Industrial, Grid & Environmental Monitoring]
Layout: Horizontal sensor-to-edge-node schematic (16:9).
Five connected infrastructure lanes showing sparse wake-on-anomaly pipelines:
  1. Factory & Rotating Assets: Vibration/acoustic anomaly wake-up (DYNAP-SE, Pulsar, AML100) + CNI high-speed defect inspection.
  2. Power & Microgrids: Converter-level semantic SNN coordination and spiking immune cyber-physical protection.
  3. Telecom & Urban Corridors: Event WSNs, SpikeHERO 6G optical-electrical SNNs, and day/night event traffic benchmarks (MEVDT / eTraM).
  4. Civil & Geophysical Infrastructure: Loihi / near-sensor SHM bridge vibration nodes and Loihi 2 distributed seismic FWI encoding.
  5. Ecology & Agriculture: Stereo DVS insect biodiversity traps (DVS-StereoInsect) and electronic-nose environmental/crop quality nodes.
Suggested Caption: Distributed infrastructure relies on event-driven nodes that sleep through routine telemetry and wake only when physical, electrical, or ecological anomalies emerge.
Suggested Alt Text: Five-lane horizontal diagram depicting always-on neuromorphic edge nodes across factories, microgrids, urban traffic and telecom networks, civil bridges and seismic arrays, and ecological monitoring.
-->

### 15. Industrial & Manufacturing (Industry 4.0) {#industrial-manufacturing}

{{< vertical-meta maturity="deployed-proto" cluster="Industrial, Grid & Environment" drivers="Battery-powered rotating-asset monitoring, high-speed defect inspection, ICS resilience" substrates="Mixed-Signal Analog SNN; Analog Non-Spiking ML; Hybrid SNN + MCU; Event Vision (CNI)" guides="DYNAP-SE / SE2|/neuromorphic-computing/hardware/dynap-se2-institute-of-neuroinformatics/;Pulsar|/neuromorphic-computing/hardware/pulsar-by-innatera/" >}}

#### 15.1 Predictive Maintenance

{{< maturity tier="proto" compact="true" >}}

- **Online vibration anomaly detection on DYNAP-SE:** Balanced excitatory-inhibitory SNNs paired with a cochlea-inspired front-end detect rotating-machinery anomalies online on mixed-signal DYNAP-SE silicon for rail, wind-turbine, and factory assets.[^dennler2021]
- **Always-on analog & MCU edge maintenance:** Commercial analogML (Aspinity AML100, <20 µA, *analog non-spiking boundary*) and hybrid neuromorphic MCUs ([Innatera Pulsar](/neuromorphic-computing/hardware/pulsar-by-innatera/), 0.5 mW typical) target continuous acoustic and vibration anomaly wake-up on battery-powered industrial sensors, though publicly documented factory field deployments remain limited.[^edgechips2026]

#### 15.2 Factory Safety & Distributed Sensing

{{< maturity tier="proto-early" compact="true" >}}

- Pushing lightweight unsupervised neuromorphic anomaly detectors into distributed floor-level sensor nodes is explored to reduce network bandwidth and enable localized safety alerts.

#### 15.3 Quality Inspection & Computational Neuromorphic Imaging (CNI)

{{< maturity tier="deployed-proto" compact="true" >}}

- **Dynamic defect inspection:** Event-based cameras paired with modulated illumination (Computational Neuromorphic Imaging, CNI) inspect ultrafast production lines and micron-scale defects under shifting lighting without motion blur,[^zhu2025cni] backed by optical linear-systems frameworks linking event sensing and computational imaging.[^kruger2026cni] *(Shipping industrial event-vision cameras are covered in [Section 4.1](#imaging-hearables-hci).)*

#### 15.4 Critical Industrial Control Systems (ICS) {#critical-ics}

{{< maturity tier="proto" compact="true" >}}

- **Spiking cyber-physical anomaly & infrastructure defense:** Adaptive spiking immune models developed for smart-grid telemetry ([Section 16.2](#grid-cyber-defense))[^demertzis2022grid] and lifelong-learning spiking intrusion detectors ([Section 21.1](#defense-cybersecurity))[^mia2025cyber] extend to heterogeneous industrial control networks.

### 16. Energy Systems & Smart Grids {#energy-smart-grids}

{{< vertical-meta maturity="proto" cluster="Industrial, Grid & Environment" drivers="Decentralized converter coordination without vulnerable external comms, volatile renewable dispatch" substrates="Online-Trained SNN; Event-Driven Semantic Comms" >}}

#### 16.1 Decentralized Microgrid Control & Semantic Communication

{{< maturity tier="proto" compact="true" >}}

- **Neuromorphic event-driven semantic communication in microgrids:** Implanting online-trained spiking neural networks directly at distributed power-electronic converter nodes enables intrinsic coordination through power exchanges alone, eliminating vulnerable external communication channels while selectively sampling sparse event-driven voltage and current derivatives.[^diao2024microgrid]
- **Real-time renewable power markets & prosumer balancing:** Neuromorphic energy-economics frameworks apply event-driven SNNs to adapt microgrid pricing and battery-storage dispatch under volatile renewable generation.[^ye2025grid]

#### 16.2 Grid Cyber-Physical Defense {#grid-cyber-defense}

{{< maturity tier="proto" compact="true" >}}

- **Adaptive spiking immune protection:** Ensemble transfer-learning Izhikevich spiking neural models inspired by artificial immune systems detect cyberattacks and anomalous grid states across heterogeneous smart-grid and critical-infrastructure telemetry without continuous human intervention.[^demertzis2022grid]

### 17. Logistics, Supply Chain & Telecommunications {#logistics-telecom}

{{< vertical-meta maturity="proto-early" cluster="Industrial, Grid & Environment" drivers="Combinatorial routing, privacy-preserving edge federated learning, ultra-low-latency 6G fiber backhaul" substrates="Hyper-Heuristic SNN; Async Wireless Sensor Nets; Optical-Electrical SNN" >}}

#### 17.1 Logistics & Supply Chain

{{< maturity tier="proto-early" compact="true" >}}

- **Hub location & routing optimization (NeuHH):** A neuromorphic-inspired hyper-heuristic framework (NeuHH) targets the Capacitated Single-Allocation *p*-Hub Location Routing Problem (CSAp-HLRP) across strategic supply-chain design, telecommunications backbones, and airline logistics.[^mdpi2025neuhh]
- **Warehouse robotics & resilience modeling:** Warehouse picking and navigation overlap directly with [Section 7](#robotics), while agent-based supply-chain disruption simulation and EV-fleet routing remain largely conceptual.

#### 17.2 Telecommunications (5G/6G & Optical Networks) {#telecommunications}

{{< maturity tier="proto-early" compact="true" >}}

- **Federated neuromorphic learning for wireless edge AI:** Lead Federated Neuromorphic Learning (LFNL) trains decentralized spiking neural networks across wireless edge devices, reducing wireless data traffic by >3.5x, computational latency by >2.0x, and energy consumption by >4.5x compared to standard federated learning in wireless FL simulations while preserving privacy.[^yang2022wfl]
- **Asynchronous event-driven wireless sensor networks:** Hardware-validated asynchronous wireless architectures capture event-driven spike data from large populations of autonomous sensors without global clock synchronization.[^lee2024wsn]
- **Optical-electrical SNNs for 6G fiber backhaul (EU Project SpikeHERO):** Launched October 2025 under Fraunhofer IIS leadership (EIC Pathfinder Grant 101223134), SpikeHERO develops hybrid optical-electrical SNN chips to monitor fiber channels and suppress signal distortion in real time, targeting a 3x bandwidth expansion (10 GHz to 30 GHz), cutting latency from 10 µs to <6 ns, and reducing DSP power from 7–10 W to 1–2 W.[^eu2025spikehero]

### 18. Smart Cities & Infrastructure {#smart-cities}

{{< vertical-meta maturity="proto-early" cluster="Industrial, Grid & Environment" drivers="Glare-, low-light-, and rain-resilient traffic perception, municipal power/cooling constraints" substrates="Event Vision (DAVIS/HD); Edge AI Clusters" >}}

- **Event-based urban traffic benchmarks:** Multimodal synchronized event-plus-frame traffic datasets (MEVDT: 63 DAVIS 240C daylight sequences, ~13k grayscale images, 5M events, 10k object labels across 85 unique vehicle tracking trajectories)[^elshair2025mevdt] and static HD event-camera traffic benchmarks (such as eTraM, covering daytime, nighttime, and challenging illumination/weather conditions as reviewed in end-to-end event-perception surveys)[^smagulova2025ad] evaluate vehicle, cyclist, and pedestrian tracking under glare and low light, though neither dataset demonstrates continuous 24/7 city deployment.

{{% callout variant="caveat" title="Evidence Caveat: City-Scale Deployments" %}}
While smart-city infrastructure is frequently cited as a long-term target for event-based vision and edge AI, publicly verifiable, peer-reviewed city-scale deployment outcomes remain sparse.
{{% /callout %}}

> **Open reproducibility:** Urban event-vision traffic pipelines can be reproduced on the public `MEVDT` and `eTraM` datasets using [Tonic](/neuromorphic-computing/software/data-tools/tonic/) and [Faery](/neuromorphic-computing/software/data-tools/faery/) with open PyTorch SNN frameworks.

### 19. Geosciences, Civil Infrastructure & Ecological Conservation {#geosciences-ecology}

{{< vertical-meta maturity="proto" cluster="Industrial, Grid & Environment" drivers="Remote battery longevity, reduced continuous waveform/video streaming" substrates="Digital SNN; Stereo Event Vision" guides="Loihi|/neuromorphic-computing/hardware/loihi-intel/;Loihi 2|/neuromorphic-computing/hardware/loihi-2-intel/" >}}

#### 19.1 Seismology & Geophysical Monitoring

{{< maturity tier="proto" compact="true" >}}

- **Distributed seismic inversion on Loihi 2 (Spikes as Needed):** Replaces dense per-node CNN waveform encoders with LIF spiking encoders across distributed seismic arrays, retaining 94.1% of CNN reconstruction quality across 10 OpenFWI benchmarks at an 8.5% average firing rate while surpassing CNN baselines under 10 dB sensor noise. Deployed on an 8-receiver [Intel Loihi 2](/neuromorphic-computing/hardware/loihi-2-intel/) setup, the spike-driven stages consume 17.7 mJ per inference (~9x below a matched Raspberry Pi 5 baseline of 162 mJ), and 48 mJ for the complete node including host stem/readout (3.4x lower total node energy).[^yuan2026seismic]

#### 19.2 Civil Structural Health Monitoring (SHM)

{{< maturity tier="proto" compact="true" >}}

- **Wireless bridge & building vibration nodes:** SNNs mapped to [Intel Loihi](/neuromorphic-computing/hardware/loihi-intel/) extract neural cepstral coefficients directly from operational bridge vibrations to detect stiffness degradation without continuous waveform streaming,[^pmcshm2022] complemented by near-sensor edge SNN damage-detection architectures designed for battery-powered SHM nodes.[^fi2021shm]

#### 19.3 Ecological & Biodiversity Monitoring

{{< maturity tier="proto" compact="true" >}}

- **Event-camera insect monitoring traps:** Field-deployed stereo event-camera setups (DVS-StereoInsect) capture fast-moving insects without motion blur for foreground-background segmentation and biodiversity tracking at drastically lower data rates than high-frame-rate video traps.[^gebler2026insect]
- *(See also [Section 8.2](#satcom-earth-observation) for orbital Earth-observation edge filtering.)*

> **Open reproducibility:** Distributed geophysical and ecological sensing benchmarks can be replicated on public `OpenFWI` seismic and `DVS-StereoInsect` event datasets using [Tonic](/neuromorphic-computing/software/data-tools/tonic/) and [snnTorch](/neuromorphic-computing/software/snn-frameworks/snntorch/) / [Norse](/neuromorphic-computing/software/snn-frameworks/norse/).

### 20. Agriculture & Environmental Monitoring {#agriculture-environmental}

{{< vertical-meta maturity="proto-early" cluster="Industrial, Grid & Environment" drivers="Solar-powered field nodes, non-destructive crop/ripeness sensing" substrates="Electronic Nose; Visual-Olfactory Bimodal Devices" >}}

#### 20.1 Smart / Precision Agriculture

{{< maturity tier="early" compact="true" >}}

- **Five-sense agricultural neuromorphic framework:** Open-access review literature frames agricultural neuromorphic computing by analogy to the five human senses (visual, tactile, olfactory, gustatory, and auditory) to process crop stress, microclimate, pest, and soil parameters,[^lu2024] complemented by broader Agriculture 5.0 roadmaps highlighting bio-inspired and neuromorphic robotics as long-horizon directions.[^mdpi2026ag5]
- **Maturity assessment:** The field's own reviews explicitly emphasize that neuromorphic smart agriculture remains nascent and largely unmatured for production farming, though solar-powered field vision nodes and bio-inspired robotics are active roadmap items.

#### 20.2 Crop, Food Quality & Environmental Monitoring

{{< maturity tier="proto" compact="true" >}}

- **Food quality, ripeness & ambient air monitoring:** Neuromorphic olfactory SNNs and visual-olfactory crossmodal synaptic devices target food freshness and quality assessment (such as distinguishing spoiled vs. fresh eggs and classifying wines), mixed/toxic gas detection, and ambient air-quality monitoring, complemented by multimodal vision-tactile ripeness detection and artificial gustatory ("electronic tongue") food-safety sensors (see [Section 2.3](#olfactory-sensing)).[^xue2024enose][^lu2024]

## Part VI: Security, Defense, Hazard & Financial Systems {#part-security-finance}

High-stakes threat detection, physical-layer cryptography, radiological monitoring, and streaming fraud detection share a common constraint: spotting rare, adversarial anomalies in real time under strict power, privacy, or explainability budgets.

<!-- FIGURE BRIEF (Figure 7 - Neuromorphic Threat Detection, Hardware Trust & Hazard Sensing):
[FIGURE BRIEF — Figure 7: Part VI — Defense, Hardware Security, Radiological & Financial Anomaly Detection]
Layout: Two-by-two quadrant schematic (16:9).
Q1 (Defense & Cyber): Lifelong-learning SNN IDS (UNSW-NB15), EvAn event surveillance, and 60 ns/layer RF-photonic modulation classification.
Q2 (Hardware Roots of Trust vs. Threats): Left — Photosensing SnTe memristor PUFs & diffusive-memristor TRNGs; Right — Hardware-verified DVS adversarial perturbations, voltage fault injection, and SCANN analog side-channel extraction.
Q3 (Nuclear & Hazard): Sparse gamma-ray event idling in ORNL PD3Ra embedded SNNs and memristor LCA radioisotope identification at borders/ports.
Q4 (Finance & BFSI): Explainable population-coded SNN fraud detection (CSNPC/RHOSS on BAF) and conceptual streaming risk/graph analytics.
Suggested Caption: High-stakes anomaly detection spans wideband RF, sparse radiation pulses, and streaming transactions, while edge SNN deployment introduces dedicated physical-layer security primitives and attack surfaces.
Suggested Alt Text: Four-quadrant diagram showing neuromorphic cybersecurity and RF photonics, memristive PUFs versus SNN side-channel and adversarial attacks, embedded gamma-ray isotope detectors, and explainable spiking fraud detection.
-->

### 21. Defense, Military, Security & Cybersecurity {#defense-cybersecurity}

{{< vertical-meta maturity="proto" cluster="Security, Hazard & Finance" drivers="Flat scaling on deep-packet inspection, duty-cycled edge wake-up, wideband RF latency" substrates="Digital SNN; Event Vision; RF-Photonic DNN (boundary)" guides="Data Tools|/neuromorphic-computing/software/data-tools/" >}}

#### 21.1 Network Intrusion & Edge Anomaly Detection

{{< maturity tier="proto" compact="true" >}}

- **Sandia "Neuromorphic Cyber Microscope" (2016–2017):** Co-developed by Sandia National Laboratories and Lewis Rhodes Labs, this early sub-60 W neuromorphic pattern-matching processor targeted compact deep-packet inspection with flat scaling under escalating attack-pattern complexity.[^sandia2017cyber]
- **Lifelong-learning neuromorphic intrusion detection:** A two-stage static-plus-dynamic SNN architecture using Grow-When-Required structural plasticity and Adaptive STDP incrementally learns new cyberattack classes on UNSW-NB15 without catastrophic forgetting, achieving 85.3% overall accuracy with high operational sparsity simulated in [Intel Lava](/neuromorphic-computing/software/snn-frameworks/lava/) *(archived May 2026)*.[^mia2025cyber]
- **Event-camera visual anomaly detection (EvAn):** Uses sparse submanifold convolutional networks and a deep-learning event memory surface to detect video surveillance anomalies directly in event-camera streams at drastically reduced computational complexity.[^annamalai2021evan]

#### 21.2 Electronic Warfare (EW), Signal Intelligence & RF Photonics

{{< maturity tier="proto" compact="true" >}}

- **Naval Multispectral ISAC (MINSC):** U.S. Navy SBIR `DON27BZ02-NV009` (FY-27 Release 2, pre-released Nov 4, 2026) solicits Multispectral Integrated Neuromorphic Sensing and Communications (MINSC) for the Aegis Program Office, targeting event-driven passive sensing and low-probability-of-intercept (LPI) remote transmission to expand battlespace awareness.[^navysbir2026]
- **Ultrafast RF-photonic signal processors *(non-spiking analog photonic DNN boundary)*:** Fully analog RF-photonic deep-learning processors (MAFT-ONN) demonstrate 60 ns time-of-flight latency per layer *(1 ms Gabor-limit readout)* and 85.0% single-shot (95% 5-shot) wireless modulation classification with Shannon-limited data movement, addressing wideband RF spectrum workloads too fast for conventional digital DSP.[^rfphotonic2025]

#### 21.3 Digital Twins, Maritime Defense & Swarm Autonomy {#digital-twins-maritime-swarms}

{{< maturity tier="early" compact="true" >}}

- **Large-scale swarm coordination & cyber-twins:** Defense roadmap discussions propose neuromorphic processors to ease the SWaP/energy wall of autonomous ISR, maritime situational awareness, and counter-swarm coordination, alongside conceptual "Neuromorphic Cyber-Twin" defense architectures, though open peer-reviewed field validations remain scarce.

> **Open reproducibility:** With Intel's `Lava` archived (May 2026), intrusion-detection benchmarks on public `UNSW-NB15` traffic traces and event-surveillance pipelines can be reproduced on actively maintained open stacks ([snnTorch](/neuromorphic-computing/software/snn-frameworks/snntorch/), [Norse](/neuromorphic-computing/software/snn-frameworks/norse/), [Tonic](/neuromorphic-computing/software/data-tools/tonic/)).

### 22. Hardware Security, Cryptography & Adversarial Edge Threats {#hardware-security}

{{< vertical-meta maturity="proto-early" cluster="Security, Hazard & Finance" drivers="Physical randomness for cryptographic roots of trust; defending edge SNN silicon" substrates="RRAM / Diffusive & SnTe Memristors; Analog/Digital SNN" >}}

#### 22.1 Neuromorphic Physical Unclonable Functions (PUFs) & TRNGs

{{< maturity tier="proto" compact="true" >}}

- **Diffusive-memristor TRNGs:** Intrinsic nanoscale conductance stochasticity in diffusive memristors acts as a low-power physical true random number generator (TRNG) for edge cryptographic roots of trust.[^jiang2017]
- **Optoelectronic photosensing memristor PUFs *(optoelectronic memristive AIMC substrate)*:** Intrinsically random SnTe memristor arrays unify optical physical unclonable function (PUF) key generation for image encryption with neuromorphic visual recognition in a single device substrate.[^xu2026puf]

#### 22.2 Neuromorphic-Specific Adversarial, Fault-Injection & Side-Channel Threats

{{< maturity tier="proto-early" compact="true" >}}

As neuromorphic silicon enters edge and safety-critical deployment, dedicated hardware-level threat modeling has emerged:

- **Hardware-verified adversarial attacks on event vision:** White-box adversarial attacks tailored to sparse, continuous-time DVS spike streams induce misclassifications with minimal event perturbations, verified directly on physical neuromorphic hardware alongside adversarial-training defenses.[^buchel2022adv]
- **Voltage fault-injection attacks:** Fault injection can disrupt spiking execution flow and ferroelectric/memristive synaptic states.[^nagarajan2022fi]
- **Side-channel IP extraction (SCANN):** Demonstrates how power and timing side-channel traces from analog spiking neurons can reverse-engineer proprietary synaptic weights and membrane thresholds unless protected by masking or balanced circuit countermeasures.[^nagarajan2023scann]

> **Open reproducibility & white-box security auditing:** Reproducing fault-injection,[^nagarajan2022fi] side-channel masking,[^nagarajan2023scann] and SNN Trojan countermeasures requires inspectable RTL, SRAM macro layouts, or physical FPGA power rails. [ODIN](/neuromorphic-computing/hardware/odin-frenkel/)/[tinyODIN](/neuromorphic-computing/hardware/tinyodin-frenkel/), [YANA](/neuromorphic-computing/hardware/yana-fzi/)/[ModNEF](/neuromorphic-computing/hardware/modnef/), and [OpenSpike](/neuromorphic-computing/hardware/openspike-ucsc/) give security researchers transparent white-box targets to instrument directly (see [EDA/scale limits](#open-prototyping-pathways)).

### 23. Nuclear, Radiation & Hazard Detection {#nuclear-radiation}

{{< vertical-meta maturity="proto" cluster="Security, Hazard & Finance" drivers="Idling between sparse photon events, portable battery-powered border/port detectors" substrates="Memristor Crossbars (AIMC); Embedded Digital SNN" >}}

#### 23.1 Radioisotope Identification & Gamma-Ray Anomaly Detection

{{< maturity tier="proto" compact="true" >}}

- **Memristor crossbars + Locally Competitive Algorithm (LCA) *(memristive AIMC crossbar + sparse-coding LCA substrate)*:** Comparative architectural evaluations identify memristor cross-point arrays running sparse-coding LCA models as a leading hardware candidate for low-power portable radionuclide identification at ports, airports, and borders.[^pmcrad2024]
- **ORNL embedded neuromorphic radiation detectors:** Oak Ridge National Laboratory's DOE-funded neuromorphic radiation detector program (PD3Ra) developed ultra-low-power, compact spiking neural networks for real-time gamma-ray anomaly detection on embedded edge hardware while idling between photon events.[^ghawaly2024osti]

#### 23.2 Critical Infrastructure & Nuclear Physics Crossovers

{{< maturity tier="proto" compact="true" >}}

- See [Section 15.4](#critical-ics) for spiking critical-infrastructure ICS defense and [Section 12.1](#pde-physics-simulation) for neuromorphic PDE solvers on Intel Loihi 2.

> **Open reproducibility & prototyping:** While ORNL's `PD3Ra` program targets embedded detector hardware, open FPGA tooling from the same UTK/ORNL research lineage ([TENNLab FPGA](/neuromorphic-computing/hardware/tennlab-fpga/) and [NeuroCoreX](/neuromorphic-computing/hardware/neurocorex-ornl/); see [EDA/scale limits](#open-prototyping-pathways)) lets labs inspect compact embedded SNN synthesis flows without NDA silicon. Neither is a turnkey field radiation instrument.

### 24. Finance, Banking & Insurance (BFSI) {#finance-bfsi}

{{< vertical-meta maturity="proto-early" cluster="Security, Hazard & Finance" drivers="Explainable low-FPR anomaly detection, streaming order-book latency, green ML ops" substrates="Population-Coded SNN" >}}

{{% callout variant="caveat" title="Evidence Note: Public BFSI Benchmarks vs. Live Deployment" %}}
Commercial deployments in BFSI remain largely proposed or proprietary; however, peer-reviewed research in explainable spiking financial fraud detection has progressed during 2025–2026.
{{% /callout %}}

#### 24.1 Financial Fraud Detection

{{< maturity tier="proto" compact="true" >}}

- **Explainable SNN fraud detection (CSNPC + RHOSS):** A Cortical Spiking Network with Population Coding paired with a Reinforcement-Guided Hyper-Heuristic Optimizer and spike-saliency XAI achieved 90.8% recall at a strict 5% false-positive rate (with >98% predictive equality across demographic groups) on the Bank Account Fraud (BAF) benchmark suite.[^nasif2026]
- **Exploratory graph & governance research:** Early conceptual studies examine neuromorphic graph-analytics engines for synthetic-identity fraud and auditability wrappers for regulated financial pipelines, though hardware-validated benchmarks remain limited.

#### 24.2 Algorithmic Trading, Risk Assessment & Decentralized Consensus

{{< maturity tier="early" compact="true" >}}

- **High-frequency trading & risk modeling:** Proposed for sub-millisecond streaming order-book pattern recognition and lower-carbon ML inference in banking/insurance operations, though rigorous public hardware benchmarks remain scarce.
- **Neuromorphic consensus concepts:** Early conceptual proposals explore replacing energy-intensive Proof-of-Work mining with spiking-dynamics consensus protocols for sustainable decentralized ledgers, though rigorous hardware-validated benchmarks remain absent.

## Boundary Sidebar: Synthetic Biological Intelligence (SBI) / Biohybrid Wetware {#biohybrid-sidebar}

{{% callout variant="boundary" title="Adjacent Paradigm Outside the 24 Engineered Verticals: Living Biohybrid Wetware" %}}
Commercial platforms interfacing living biological neurons with silicon microelectrode arrays—spanning **planar living neuronal cultures** (such as Cortical Labs' CL1, launched March 2025 with ~800,000 planar cultured neurons evolving from *DishBrain*)[^corticallabs2026] and **3D human brain organoids / neurospheres** (such as FinalSpark's Neuroplatform, hosting 16 forebrain organoids across four MEAs)[^jordan2024neuroplatform]—represent an adjacent **biohybrid / wetware** paradigm explored for pharmaceutical screening, neurotoxicity assays, and closed-loop learning.

While frequently grouped with neuromorphics in popular media, biohybrid wetware relies on living biological cells rather than engineered silicon, memristive, organic, or photonic substrates (corresponding to the *biologically integrated* dimension in [The Research Landscape of Neuromorphic Science](/blog/research-landscape-neuromorphic-science/)), and is intentionally tracked outside the core 24 engineered neuromorphic verticals above.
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
This guide is maintained under the Open Neuromorphic Content Taxonomy Initiative, with ongoing domain-expert review and citation updates. Suggest new hardware-validated pilots, verified open-licensed primary DOIs, or vertical refinements in **#taxonomy-dev** on Discord. Researchers and labs building reproducible open-RTL, FPGA, or open-silicon demos for any of these 24 verticals can also share walkthroughs through [Open Neuromorphic Research](/neuromorphic-computing/research/)'s **Open Hardware & FPGA Showcase** and discuss hardware profiling in **#hardware**.
{{% /callout %}}

{{< cta-button text="Join #taxonomy-dev on Discord" link="site-link:discord_invite" >}}

## Selected References {#references}

*Every academic publication listed below carries a verified open-reuse license (permissive `CC BY` / `CC0` or share-alike `CC BY-SA`; all 122 academic papers plus 1 science-news summary below are `CC BY 4.0`) permitting reuse, adaptation, and redistribution with attribution. Where a publisher's Version of Record is closed, the license label explicitly designates the linked `arXiv` preprint as the open-licensed artifact. U.S. federal agency works, DOE OSTI technical reports (public-release contractor/government-sponsored records), research grants, solicitations, open-licensed science news, and vendor disclosures are explicitly labeled by source type. Note that open-access licenses do not automatically cover third-party figures or excerpts within an article; verify figure-level credit lines before reusing individual illustrations.*

[^christensen2022]: Christensen, D. V. et al. "2022 roadmap on neuromorphic computing and engineering." *Neuromorphic Computing and Engineering* 2(2), 022501 (2022). [doi:10.1088/2634-4386/ac4a83](https://doi.org/10.1088/2634-4386/ac4a83) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^chakrabartty2026]: Chakrabartty, S., Thakur, C. S. & Andreou, A. G. "What is neuromorphic about neuromorphic computing?" *Frontiers in Neuroscience* 20, 1980751 (Oct 14, 2026). [doi:10.3389/fnins.2026.1980751](https://doi.org/10.3389/fnins.2026.1980751) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^davies2021]: Davies, M., Wild, A., Orchard, G., Sandamirskaya, Y., Fonseca Guerra, G. A., Joshi, P., Plank, P. & Risbud, S. R. "Advancing Neuromorphic Computing With Loihi: A Survey of Results and Outlook." *Proceedings of the IEEE* 109(5), 911–934 (2021). [doi:10.1109/JPROC.2021.3067593](https://doi.org/10.1109/JPROC.2021.3067593) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^yang2023]: Yang, Y., Eshraghian, J. K., Truong, N. D., Nikpour, A. & Kavehei, O. "Neuromorphic deep spiking neural networks for seizure detection." *Neuromorphic Computing and Engineering* 3(1) (2023). [doi:10.1088/2634-4386/acbab8](https://doi.org/10.1088/2634-4386/acbab8) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^herbozo2024apl]: Herbozo Contreras, L. F., Huang, Z., Yu, L., Nikpour, A. & Kavehei, O. "Biological plausible algorithm for seizure detection: Toward AI-enabled electroceuticals at the edge." *APL Machine Learning* 2(2), 026114 (2024). [doi:10.1063/5.0192875](https://doi.org/10.1063/5.0192875) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^herbozo2025dlif]: Herbozo Contreras, L. F., Yu, L., Huang, Z., Zhang, Z., Nikpour, A. & Kavehei, O. "Tiny dLIF: a dendritic spiking neural network enabling a time-domain energy-efficient seizure detection system." *Neuromorphic Computing and Engineering* 5(1), 014015 (2025). [doi:10.1088/2634-4386/adc0b9](https://doi.org/10.1088/2634-4386/adc0b9) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^sharifshazileh2021]: Sharifshazileh, M., Burelo, K., Sarnthein, J. & Indiveri, G. "An electronic neuromorphic system for real-time detection of high frequency oscillations (HFO) in intracranial EEG." *Nature Communications* 12, 3095 (2021). [doi:10.1038/s41467-021-23342-2](https://doi.org/10.1038/s41467-021-23342-2) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^davidhi2026]: Davidhi, F., Costa, F., Kiseleva, A., Ledergerber, D., Imbach, L., Indiveri, G. & Sarnthein, J. "Real-time chirp-based seizure detection in human iEEG with neuromorphic hardware." *Neuromorphic Computing and Engineering* 6(3), 034008 (2026). [doi:10.1088/2634-4386/ae8d4f](https://doi.org/10.1088/2634-4386/ae8d4f) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^dfg537857806]: DFG GEPRIS Project #537857806: *NESPreS: Neuromorphic Epileptic Seizure Prediction System* (University Medical Center Freiburg / BrainLinks-BrainTools, PI Prof. Dr. Andreas Schulze-Bonhage & PD Dr.-Ing. Matthias Dümpelmann). [DFG GEPRIS #537857806](https://gepris.dfg.de/gepris/projekt/537857806) | Source Type: Research Grant Record.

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

[^xu2023cochlea]: Xu, Y., Perera, S., Bethi, Y., Afshar, S. & van Schaik, A. "Event-driven spectrotemporal feature extraction and classification using a silicon cochlea model." *Frontiers in Neuroscience* 17, 1125210 (2023; PMC10151790). [doi:10.3389/fnins.2023.1125210](https://doi.org/10.3389/fnins.2023.1125210) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^fncel2022retina]: Kim, S., Roh, H. & Im, M. "Artificial Visual Information Produced by Retinal Prostheses." *Frontiers in Cellular Neuroscience* 16, 911754 (2022). [doi:10.3389/fncel.2022.911754](https://doi.org/10.3389/fncel.2022.911754) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^ding2026]: Ding, C. & Tian, J. "Neuromorphic Cardiac Sensing: A Bio-Inspired Spiking Neural Network with Sensory-Adaptive Encoding for Energy-Efficient Arrhythmia Detection from ECG and PPG Signals" (BioSpike-Net). *Biomimetics* 11(8), 543 (Aug 2026; PMC13509974). [doi:10.3390/biomimetics11080543](https://doi.org/10.3390/biomimetics11080543) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^wang2023]: Wang, S., Chen, X., Zhao, C., Kong, Y., Lin, B., Wu, Y., Bi, Z., Xuan, Z., Li, T., Li, Y., Zhang, W., Ma, E., Wang, Z. & Ma, W. "An organic electrochemical transistor for multi-modal sensing, memory and processing" (156×5 cv-OECT). *Nature Electronics* 6(4), 281–291 (2023). [doi:10.1038/s41928-023-00950-y](https://doi.org/10.1038/s41928-023-00950-y) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^fu2026]: Fu, T., Yang, R., Weires, M., Yin, J., Liao, Y. & Guo, Y. "Stretchable neuromorphic electronics for future human-integrated intelligence." *International Journal of Extreme Manufacturing* 8(4), 042001 (2026). [doi:10.1088/2631-7990/ae5004](https://doi.org/10.1088/2631-7990/ae5004) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^mdpi2026cardiac]: Alinsaif, S. "Neuromorphic Computing for Long-Term Cardiac Health: A Review of Spiking Neural Networks in Low-Power Wearable Electronics." *Electronics* 15(6), 1179 (Mar 12, 2026). [doi:10.3390/electronics15061179](https://doi.org/10.3390/electronics15061179) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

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

[^fang2026uoisac]: Fang, C., Xie, Y., Huang, D., Li, S. & Wang, K. "An event-based camera-enabled underwater optical integrated sensing and communication system." *Frontiers in Marine Science* 13, 1938813 (Sept 10, 2026). [doi:10.3389/fmars.2026.1938813](https://doi.org/10.3389/fmars.2026.1938813) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^afrl2024space]: U.S. Air Force Research Laboratory (AFRL), *Neuromorphic Computing Intelligence Systems+ (NICS+)* & *FalconSAT-X ANTE* technology record (Public Release AFRL-2023-0856). [afresearchlab.com/technology/nics](https://afresearchlab.com/technology/nics) | License: U.S. Government Work / Public Domain.

[^lagunas2024satcom]: Lagunas, E., Ortiz, F. G., Eappen, G., Daoud, S., Martins, W. A., Querol, J., Chatzinotas, S., Skatchkovsky, N., Rajendran, B. & Simeone, O. "Performance Evaluation of Neuromorphic Hardware for Onboard Satellite Communication Applications." *IEEE Wireless Communications* 31(6), 78–84 (2024); [arXiv:2401.06911](https://arxiv.org/abs/2401.06911) | License (arXiv preprint): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^esa2022neurosatcom]: European Space Agency (ESA) Connectivity & Secure Communications Program: *Neuro SatCom* (2022–2023). [connectivity.esa.int/projects/neuro-satcom](https://connectivity.esa.int/projects/neuro-satcom) | Source Type: Funded Program Record.

[^mcharg2022]: McHarg, M. G., Balthazor, R. L., McReynolds, B. J., Howe, D. H., Maloney, C. J., O'Keefe, D., Bam, R., Wilson, G., Karki, P., Marcireau, A. & Cohen, G. "Falcon Neuro: an event-based sensor on the International Space Station." *Optical Engineering* 61(8), 085105 (2022). [doi:10.1117/1.OE.61.8.085105](https://doi.org/10.1117/1.OE.61.8.085105) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^mcharg2024]: McHarg, M. G., Jones, I. R., Wilcox, Z., Balthazor, R. L., Marcireau, A. & Cohen, G. "Falcon Neuro space-based observations of lightning using event-based sensors." *Frontiers in Remote Sensing* 5, 1436898 (Sept 13, 2024). [doi:10.3389/frsen.2024.1436898](https://doi.org/10.3389/frsen.2024.1436898) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^ralph2022ssa]: Ralph, N., Joubert, D., Jolley, A., Afshar, S., Tothill, N., van Schaik, A. & Cohen, G. "Real-Time Event-Based Unsupervised Feature Consolidation and Tracking for Space Situational Awareness." *Frontiers in Neuroscience* 16, 821157 (2022). [doi:10.3389/fnins.2022.821157](https://doi.org/10.3389/fnins.2022.821157) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^afshar2020]: Afshar, S., Nicholson, A. P., van Schaik, A. & Cohen, G. "Event-Based Object Detection and Tracking for Space Situational Awareness." *IEEE Sensors Journal* 20(24), 15117–15132 (Dec 2020); [arXiv:1911.08730](https://arxiv.org/abs/1911.08730) | License (arXiv preprint): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^eu2025astraware]: European Innovation Council (EIC) Pathfinder Grant 101221404: *AstrAware* (Politecnico di Milano / Arcsec). [CORDIS Grant 101221404](https://cordis.europa.eu/project/id/101221404) | Source Type: Funded Program / Grant Record.

[^shariff2024]: Shariff, W., Kielty, P., Lemley, J. & Corcoran, P. "Spiking-DD: Neuromorphic Event Camera based Driver Distraction Detection with Spiking Neural Network." *arXiv:2407.20633* (2024). [arXiv:2407.20633](https://arxiv.org/abs/2407.20633) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^adra2025]: Adra, M., Melcarne, S., Mirabet-Herranz, N. & Dugelay, J.-L. "Event-based solutions for human-centered applications: a comprehensive review." *Frontiers in Signal Processing* 5, 1585242 (2025). [doi:10.3389/frsip.2025.1585242](https://doi.org/10.3389/frsip.2025.1585242) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^lopezrandulfe2021]: López-Randulfe, J., Duswald, T., Bing, Z. & Knoll, A. "Spiking Neural Network for Fourier Transform and Object Detection for Automotive Radar." *Frontiers in Neurorobotics* 15, 688344 (2021). [doi:10.3389/fnbot.2021.688344](https://doi.org/10.3389/fnbot.2021.688344) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^vogginger2022radar]: Vogginger, B., Kreutz, F., López-Randulfe, J., Liu, C., Dietrich, R., Gonzalez, H. A., Scholz, D., Reeb, N., Auge, D., Hille, J., Arsalan, M., Mirus, F., Grassmann, C., Knoll, A. & Mayr, C. "Automotive Radar Processing With Spiking Neural Networks: Concepts and Challenges." *Frontiers in Neuroscience* 16, 851774 (Apr 1, 2022; PMC9012531). [doi:10.3389/fnins.2022.851774](https://doi.org/10.3389/fnins.2022.851774) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^reeb2025radar]: Reeb, N., López-Randulfe, J., Dietrich, R. & Knoll, A. "Range and angle estimation with spiking neural resonators for FMCW radar." *Neuromorphic Computing and Engineering* 5(2) (May 2025). [doi:10.1088/2634-4386/adcf46](https://doi.org/10.1088/2634-4386/adcf46) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^smagulova2025ad]: Smagulova, K., Elsheikh, A., Silva, D. A., Fouda, M. E. & Eltawil, A. M. "End-to-end event-based object detection in autonomous driving." *Frontiers in Robotics and AI* 12, 1674421 (2025). [doi:10.3389/frobt.2025.1674421](https://doi.org/10.3389/frobt.2025.1674421) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^cazzato2024]: Cazzato, D. & Bono, F. "An Application-Driven Survey on Event-Based Neuromorphic Computer Vision." *Information* 15(8), 472 (2024). [doi:10.3390/info15080472](https://doi.org/10.3390/info15080472) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^cimarelli2025]: Cimarelli, C., Millan-Romera, J. A., Voos, H. & Sanchez-Lopez, J. L. "Hardware, Algorithms, and Applications of the Neuromorphic Vision Sensor: A Review." *Sensors* 25(19), 6208 (2025). [doi:10.3390/s25196208](https://doi.org/10.3390/s25196208) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^shiba2025evlc]: Shiba, S., Kong, Q. & Kobori, N. "E-VLC: A Real-World Dataset for Event-based Visible Light Communication And Localization." *IEEE/CVF CVPR Workshops* (2025); [arXiv:2504.18521](https://arxiv.org/abs/2504.18521) | License (arXiv preprint): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^sandia2017cyber]: Sandia National Laboratories, *"Neuromorphic computing can find 'bad apples' in massive data sets"* (*Sandia Lab News*, Mar 17, 2017; Sandia / Lewis Rhodes Labs Cyber Microscope). [sandia.gov/labnews/2017/03/17/bad-apples](https://www.sandia.gov/labnews/2017/03/17/bad-apples/) | Source Type: Institutional Lab Disclosure.

[^mia2025cyber]: Mia, M. Z. A., Bal, M., Lu, S., Nishibuchi, G. M., Chelian, S., Vasan, S. & Sengupta, A. "Neuromorphic Cybersecurity with Semi-supervised Lifelong Learning." *ACM ICONS* (2025); [arXiv:2508.04610](https://arxiv.org/abs/2508.04610) | License (arXiv preprint): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^annamalai2021evan]: Annamalai, L., Chakraborty, A. & Thakur, C. S. "EvAn: Neuromorphic Event-Based Sparse Anomaly Detection." *Frontiers in Neuroscience* 15, 699003 (2021). [doi:10.3389/fnins.2021.699003](https://doi.org/10.3389/fnins.2021.699003) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^navysbir2026]: U.S. Navy SBIR `DON27BZ02-NV009` (FY-27 Release 2, pre-released Nov 4, 2026): *Multispectral Integrated Neuromorphic Sensing and Communications (MINSC)*. [navysbir.com/topics27_2.htm](https://www.navysbir.com/topics27_2.htm) | Source Type: Government Solicitation.

[^rfphotonic2025]: Davis III, R., Chen, Z., Hamerly, R. & Englund, D. "RF-photonic deep learning processor with Shannon-limited data movement." *Science Advances* 11(24), eadt3558 (June 11, 2025; PMC12153973). [doi:10.1126/sciadv.adt3558](https://doi.org/10.1126/sciadv.adt3558) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^dennler2021]: Dennler, N., Haessig, G., Cartiglia, M. & Indiveri, G. "Online Detection of Vibration Anomalies Using Balanced Spiking Neural Networks." *IEEE AICAS* (2021); [arXiv:2106.00687](https://arxiv.org/abs/2106.00687) | License (arXiv preprint): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^zhu2025cni]: Zhu, S., Yin, Q., Wang, C., Huang, J. & Lam, E. Y. "Ultrafast Dynamic Defect Inspection With Computational Neuromorphic Imaging." *Advanced Science* 12(44), e10338 (Nov 2025). [doi:10.1002/advs.202510338](https://doi.org/10.1002/advs.202510338) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^kruger2026cni]: Kruger, N., Ralph, N. O., Cohen, G. & Hurley, P. "Optical linear systems framework for event sensing and computational neuromorphic imaging." *Frontiers in Neuroscience* 20, 1831543 (May 2026). [doi:10.3389/fnins.2026.1831543](https://doi.org/10.3389/fnins.2026.1831543) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^demertzis2022grid]: Demertzis, K., Taketzis, D. & Skianis, C. "An Ensemble Transfer Learning Spiking Immune System for Adaptive Smart Grid Protection." *Energies* 15(12), 4398 (2022). [doi:10.3390/en15124398](https://doi.org/10.3390/en15124398) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^lu2024]: Lu, S. & Xiao, X. "Neuromorphic Computing for Smart Agriculture." *Agriculture* 14(11), 1977 (Nov 2024). [doi:10.3390/agriculture14111977](https://doi.org/10.3390/agriculture14111977) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^mdpi2026ag5]: Taha, M. F., Wang, Y., Zhang, Z. & Mao, H. "Agriculture 5.0: A Comprehensive Review of Enabling Technologies." *Agronomy* 16(23), 2481 (Dec 7, 2026). [doi:10.3390/agronomy16232481](https://doi.org/10.3390/agronomy16232481) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^tayarani2021]: Tayarani-Najaran, M.-H. & Schmuker, M. "Event-based sensing and signal processing in the visual, auditory, and olfactory domain: A review." *Frontiers in Neural Circuits* 15, 610446 (2021). [doi:10.3389/fncir.2021.610446](https://doi.org/10.3389/fncir.2021.610446) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^cai2025event2audio]: Cai, M., Galor, D., Kohli, A. P. S., Yates, J. L. & Waller, L. "Event2Audio: Event-Based Optical Vibration Sensing." *IEEE ICCP* (2025); [arXiv:2507.03273](https://arxiv.org/abs/2507.03273) | License (arXiv preprint): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^simpsi2026spell]: Simpsi, A., Franzè, L., Tognoli, A., Aspesi, A., Merigo, L., Matteucci, M., Cannici, M. & Mentasti, S. "SpELL: a fully spiking event-based eye-tracking network for neuromorphic hardware." *Neuromorphic Computing and Engineering* 6(4), 044020 (Nov 2026). [doi:10.1088/2634-4386/aeb8b9](https://doi.org/10.1088/2634-4386/aeb8b9) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^xue2024enose]: Xue, Y., Mou, S., Chen, C., Yu, W., Wan, H., Zhuang, L. & Wang, P. "A Novel Electronic Nose Using Biomimetic Spiking Neural Network for Mixed Gas Recognition." *Chemosensors* 12(7), 139 (2024). [doi:10.3390/chemosensors12070139](https://doi.org/10.3390/chemosensors12070139) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^dennler2025olfaction]: Dennler, N., True, A., van Schaik, A. & Schmuker, M. "Neuromorphic principles for machine olfaction." *Neuromorphic Computing and Engineering* 5, 023001 (2025). [doi:10.1088/2634-4386/add0dc](https://doi.org/10.1088/2634-4386/add0dc) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^pmcrad2024]: Canales-Verdial, J. I., Wagner, J. R., Schmucker, L. A., Wetzel, M., Proctor, P., Carson, M., Meng, J., Harris, C. T., Teuscher, C., Osiński, M. & Zarkesh-Ha, P. "Energy-Efficient Neuromorphic Architectures for Nuclear Radiation Detection Applications." *Sensors* 24(7), 2144 (March 2024; PMC11014144). [doi:10.3390/s24072144](https://doi.org/10.3390/s24072144) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^ghawaly2024osti]: Ghawaly, J., Nicholson, A. D., Schuman, C. D., Swinney, M., Witherspoon, B., Young, A., Patel, K. & Prins, N. "OR22-Neuromorphic Rad Detector-PD3Ra (Final Report)." Oak Ridge National Laboratory (`ORNL/SPR-2024/3423`) / U.S. DOE OSTI (Sept 4, 2024). [doi:10.2172/2434364](https://doi.org/10.2172/2434364) | Source Type: DOE OSTI Technical Report (UT-Battelle contractor work; public release).

[^li2026kws]: Li, X., Liu, Y. & Zheng, L. "A Lightweight Keyword Spotting Method Using a Convolutional Spiking Neural Network with Learnable Synaptic Delays." *Sensors* 26(14), 4514 (July 2026). [doi:10.3390/s26144514](https://doi.org/10.3390/s26144514) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^chundi2021kws]: Chundi, P. K., Wang, D., Kim, S. J., Yang, M., Cerqueira, J. P., Kang, J., Jung, S., Kim, S. & Seok, M. "Always-On Sub-Microwatt Spiking Neural Network Based on Spike-Driven Clock- and Power-Gating for an Ultra-Low-Power Intelligent Device." *Frontiers in Neuroscience* 15, 684113 (2021). [doi:10.3389/fnins.2021.684113](https://doi.org/10.3389/fnins.2021.684113) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^timcheck2023]: Timcheck, J., Shrestha, S. B., Ben Dayan Rubin, D., Kupryjanow, A., Orchard, G., Pindor, L., Shea, T. & Davies, M. "The Intel Neuromorphic DNS Challenge." *Neuromorphic Computing and Engineering* 3(3), 034005 (2023). [doi:10.1088/2634-4386/ace737](https://doi.org/10.1088/2634-4386/ace737) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^gao2025satrn]: Gao, S., Deng, X., Fan, X., Yu, P., Zhou, H. & Zhu, Z. "SATRN: Spiking Audio Tagging Robust Network." *Electronics* 14(4), 761 (Feb 15, 2025). [doi:10.3390/electronics14040761](https://doi.org/10.3390/electronics14040761) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^abreu2025]: Abreu, S., Shrestha, S. B., Zhu, R.-J. & Eshraghian, J. "Neuromorphic Principles for Efficient Large Language Models on Intel Loihi 2." *ICLR 2025 SCOPE Workshop*; [arXiv:2503.18002](https://arxiv.org/abs/2503.18002) (Mar 25, 2025) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^nmdlm2026]: Wu, D., Ruah, C., Chen, J., Rajendran, B. & Simeone, O. "Neuromorphic Diffusion Language Models: Addressing Compute and Memory Bottlenecks via Sparsity and Block Denoising." *IEEE SiPS* (2026); [arXiv:2607.24841](https://arxiv.org/abs/2607.24841) (July 24, 2026) | License (arXiv preprint): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^doe2024ascr]: Adam, G., Kenyon, G. & Potok, T. "Revolutionizing Neuromorphic Computing for Science (Report for the 2024 ASCR Workshop on Neuromorphic Computing for Science)." U.S. Department of Energy (DOE) ASCR / OSTI (Sept 2024). [doi:10.2172/2476969](https://doi.org/10.2172/2476969) | Source Type: DOE OSTI Technical Report (public release; government-sponsored workshop record).

[^aplml2023]: Kösters, D. J., Kortman, B. A., Boybat, I., Ferro, E., Dolas, S., Ruiz de Austri, R., Kwisthout, J., Hilgenkamp, H., Rasing, T., Riel, H., Sebastian, A., Caron, S. & Mentink, J. H. "Benchmarking energy consumption and latency for neuromorphic computing in condensed matter and particle physics." *APL Machine Learning* 1, 016101 (2023). [doi:10.1063/5.0116699](https://doi.org/10.1063/5.0116699) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^kulkarni2023hep]: Kulkarni, S. R., Young, A., Date, P., Miniskar, N. R., Vetter, J. S., Fahim, F., Parpillon, B., Dickinson, J., Tran, N., Yoo, J., Mills, C., Swartz, M., Maksimovic, P., Schuman, C. D. & Bean, A. "On-Sensor Data Filtering using Neuromorphic Computing for High Energy Physics Experiments." *ACM ICONS* (2023); [arXiv:2307.11242](https://arxiv.org/abs/2307.11242) | License (arXiv preprint): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^nasif2026]: Nasif, S. M., Jahin, M. A. & Mridha, M. F. "Reinforcement-Guided Hyper-Heuristic Hyperparameter Optimization for Fair and Explainable Spiking Neural Network-Based Financial Fraud Detection." *Knowledge-Based Systems* 341, 115814 (2026); [arXiv:2508.16915v3](https://arxiv.org/abs/2508.16915v3) | License (arXiv preprint): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^mdpi2025neuhh]: Danach, K., Harb, H., Amine, S. & Belhor, M. "NeuHH: A Neuromorphic-Inspired Hyper-Heuristic Framework for Solving the Capacitated Single-Allocation p-Hub Location Routing Problem." *Vehicles* 7(2), 61 (June 17, 2025). [doi:10.3390/vehicles7020061](https://doi.org/10.3390/vehicles7020061) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^yang2022wfl]: Yang, H., Lam, K.-Y., Xiao, L., Xiong, Z., Hu, H., Niyato, D. & Poor, H. V. "Lead federated neuromorphic learning for wireless edge artificial intelligence." *Nature Communications* 13(1), 4269 (2022). [doi:10.1038/s41467-022-32020-w](https://doi.org/10.1038/s41467-022-32020-w) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^lee2024wsn]: Lee, J., Lee, A. H., Leung, V., Laiwalla, F., Lopez-Gordo, M. A., Larson, L. & Nurmikko, A. "An asynchronous wireless network for capturing event-driven data from large populations of autonomous sensors." *Nature Electronics* 7, 313–324 (2024; PMC11078753). [doi:10.1038/s41928-024-01134-y](https://doi.org/10.1038/s41928-024-01134-y) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^eu2025spikehero]: EU Horizon / EIC Pathfinder Grant 101223134: *SpikeHERO* (Fraunhofer IIS consortium, Oct 1, 2025 – Sept 30, 2029). [CORDIS Grant 101223134](https://cordis.europa.eu/project/id/101223134); Fraunhofer IIS press release (latency target `<6 ns` vs. `10 µs` conventional DSP), [iis.fraunhofer.de](https://www.iis.fraunhofer.de/en/pr/2025/pressrelease_spiking_neural_networks.html) | Source Type: Funded Program / Institutional Release.

[^elshair2025mevdt]: El Shair, Z. A. & Rawashdeh, S. A. "MEVDT: Multi-Modal Event-Based Vehicle Detection and Tracking Dataset." *Data in Brief* 58, 111205 (2025). [doi:10.1016/j.dib.2024.111205](https://doi.org/10.1016/j.dib.2024.111205) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^yuan2026seismic]: Yuan, Y., Dadeboe, A., Gaurav, R., Lin, Y., Yi, Y. & Yang, L. "Spikes as Needed: Energy-Efficient and Noise-Robust Distributed Neuromorphic Encoding." *IEEE/ACM ICCAD* (Nov 2026); [arXiv:2612.40014](https://arxiv.org/abs/2612.40014) (Dec 23, 2026) | License (arXiv preprint): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^aimone2022]: Aimone, J. B. et al. "A review of non-cognitive applications for neuromorphic computing." *Neuromorphic Computing and Engineering* 2(3), 032003 (2022). [doi:10.1088/2634-4386/ac889c](https://doi.org/10.1088/2634-4386/ac889c) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^theilman2025]: Theilman, B. H. & Aimone, J. B. "Solving sparse finite element problems on neuromorphic hardware." *Nature Machine Intelligence* 7(11), 1845–1857 (Nov 2025). [doi:10.1038/s42256-025-01143-2](https://doi.org/10.1038/s42256-025-01143-2) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^pierro2024]: Pierro, A., Stratmann, P., Fonseca Guerra, G. A., Risbud, S., Shea, T., Mangalore, A. R. & Wild, A. "Solving QUBO on the Loihi 2 Neuromorphic Processor." *arXiv:2408.03076* (Aug 6, 2024). [arXiv:2408.03076](https://arxiv.org/abs/2408.03076) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^fonsecaguerra2017]: Fonseca Guerra, G. A. & Furber, S. B. "Using stochastic spiking neural networks on SpiNNaker to solve constraint satisfaction problems." *Frontiers in Neuroscience* 11, 714 (2017). [doi:10.3389/fnins.2017.00714](https://doi.org/10.3389/fnins.2017.00714) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^fahimi2021]: Fahimi, Z., Mahmoodi, M. R., Nili, H., Polishchuk, V. & Strukov, D. B. "Combinatorial optimization by weight annealing in memristive Hopfield networks." *Scientific Reports* 11, 16383 (2021). [doi:10.1038/s41598-020-78944-5](https://doi.org/10.1038/s41598-020-78944-5) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^jiang2023mem]: Jiang, M., Shan, K., He, C. & Li, C. "Efficient combinatorial optimization by quantum-inspired parallel annealing in analogue memristor crossbar." *Nature Communications* 14, 5927 (2023). [doi:10.1038/s41467-023-41647-2](https://doi.org/10.1038/s41467-023-41647-2) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^yin2024fe]: Yin, X., Qian, Y., Vardar, A., Günther, M., Müller, F. et al. "Ferroelectric compute-in-memory annealer for combinatorial optimization problems." *Nature Communications* 15(1), 2419 (2024). [doi:10.1038/s41467-024-46640-x](https://doi.org/10.1038/s41467-024-46640-x) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^mangalore2024]: Mangalore, A. R., Fonseca Guerra, G. A., Risbud, S. R., Stratmann, P. & Wild, A. "Neuromorphic Quadratic Programming for Efficient and Scalable Model Predictive Control: Towards Advancing Speed and Energy Efficiency in Robotic Control." *IEEE Robotics & Automation Magazine* 32(2), 69–79 (2024/2025). [doi:10.1109/MRA.2024.3415005](https://doi.org/10.1109/MRA.2024.3415005) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^wang2025flywire]: Wang, F., Theilman, B. H., Rothganger, F., Severa, W., Vineyard, C. M. & Aimone, J. B. "Neuromorphic Simulation of Drosophila Melanogaster Brain Connectome on Loihi 2." *arXiv:2508.16792* (Aug 22, 2025). [arXiv:2508.16792](https://arxiv.org/abs/2508.16792) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^diao2024microgrid]: Diao, X., Song, Y., Sahoo, S. & Li, Y. "Neuromorphic Event-Driven Semantic Communication in Microgrids." *IEEE Transactions on Smart Grid* (2024); [arXiv:2402.18390](https://arxiv.org/abs/2402.18390) | License (arXiv preprint): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^ye2025grid]: Ye, A., Xu, D., Li, Y., Du, J., Wu, Z. & Tang, J. "Neuromorphic energy economics: toward biologically inspired and sustainable power market design." *Frontiers in Computational Neuroscience* 19, 1597038 (2025). [doi:10.3389/fncom.2025.1597038](https://doi.org/10.3389/fncom.2025.1597038) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^jiang2017]: Jiang, H., Belkin, D., Savel'ev, S. E. et al. "A novel true random number generator based on a stochastic diffusive memristor." *Nature Communications* 8(1), 882 (2017). [doi:10.1038/s41467-017-00869-x](https://doi.org/10.1038/s41467-017-00869-x) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^xu2026puf]: Xu, W., Zhang, J., Xie, J., Xu, T., Wu, J. & Wang, H. "Photosensing PUF from an Intrinsically Random SnTe Memristor for Image Encryption and Recognition." *Nanomaterials* 16(12), 715 (June 10, 2026). [doi:10.3390/nano16120715](https://doi.org/10.3390/nano16120715) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^buchel2022adv]: Büchel, J., Lenz, G., Hu, Y., Sheik, S. & Sorbaro, M. "Adversarial attacks on spiking convolutional neural networks for event-based vision." *Frontiers in Neuroscience* 16, 1068193 (2022). [doi:10.3389/fnins.2022.1068193](https://doi.org/10.3389/fnins.2022.1068193) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^nagarajan2022fi]: Nagarajan, K., Li, J., Ensan, S. S., Kannan, S. & Ghosh, S. "Fault Injection Attacks in Spiking Neural Networks and Countermeasures." *Frontiers in Nanotechnology* 3, 801999 (2022). [doi:10.3389/fnano.2021.801999](https://doi.org/10.3389/fnano.2021.801999) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^nagarajan2023scann]: Nagarajan, K., Roy, R., Topaloglu, R. O., Kannan, S. & Ghosh, S. "SCANN: Side Channel Analysis of Spiking Neural Networks." *Cryptography* 7(2), 17 (2023). [doi:10.3390/cryptography7020017](https://doi.org/10.3390/cryptography7020017) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^elsrouji2022]: El Srouji, L., Krishnan, A., Ravichandran, R., Lee, Y., On, M., Xiao, X. & Yoo, S. J. B. "Photonic and optoelectronic neuromorphic computing." *APL Photonics* 7(5), 051101 (2022). [doi:10.1063/5.0072090](https://doi.org/10.1063/5.0072090) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^huang2021fiber]: Huang, C., Fujisawa, S., Ferreira de Lima, T., Tait, A. N., Blow, E. C., Tian, Y., Bilodeau, S., Jha, A., Yaman, F., Peng, H.-T., Batshon, H. G., Shastri, B. J., Inada, Y., Wang, T. & Prucnal, P. R. "Silicon photonic-electronic neural network for fibre nonlinearity compensation." *Nature Electronics* 4(11), 837–844 (2021); [arXiv:2110.12833](https://arxiv.org/abs/2110.12833) | License (arXiv preprint): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^ma2023photonic]: Ma, C., Van Kerrebrouck, J., Deng, H., Sackesyn, S., Gooskens, E., Bai, B., Dambre, J. & Bienstman, P. "Integrated Photonic Reservoir Computing with All-optical Readout." *arXiv:2306.15845* (June 2023). [arXiv:2306.15845](https://arxiv.org/abs/2306.15845) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^pmcshm2022]: Vathakkattil Joseph, G. & Pakrashi, V. "Spiking Neural Networks for Structural Health Monitoring." *Sensors* 22(23), 9245 (Nov 28, 2022; PMC9740015). [doi:10.3390/s22239245](https://doi.org/10.3390/s22239245) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^fi2021shm]: Barchi, F., Zanatta, L., Parisi, E., Burrello, A., Brunelli, D., Bartolini, A. & Acquaviva, A. "Spiking Neural Network-Based Near-Sensor Computing for Damage Detection in Structural Health Monitoring." *Future Internet* 13(8), 219 (2021). [doi:10.3390/fi13080219](https://doi.org/10.3390/fi13080219) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^gebler2026insect]: Gebler, C. et al. "DVS-StereoInsect: experimental evaluation of an event-based stereo dataset for foreground-background insect segmentation." *Pattern Analysis and Applications* 29(3) (June 2026). [doi:10.1007/s10044-026-01708-w](https://doi.org/10.1007/s10044-026-01708-w) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^radioastro2026snd]: Magro, A. "Neuromorphic Dedispersion for Fast Radio Burst Detection" (v1: "Spiking Neural Dedispersion: A Neuromorphic Fast Radio Burst Detection Pipeline"). *arXiv:2606.15361* (June 13, 2026; v2 Nov 30, 2026). [arXiv:2606.15361](https://arxiv.org/abs/2606.15361) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^radioastro2025rfi]: Pritchard, N. J., Wicenec, A., Bennamoun, M. & Dodson, R. "Spiking Neural Networks for Radio Frequency Interference Detection in Radio Astronomy." *Communications Physics* 8(1), 517 (2025). [doi:10.1038/s42005-025-02420-7](https://doi.org/10.1038/s42005-025-02420-7) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^pritchard2026xylo]: Pritchard, N. J., Wicenec, A., Dodson, R., Bennamoun, M. & Muir, D. R. "Neuromorphic astronomy: an end-to-end SNN pipeline for RFI detection on hardware." *Neuromorphic Computing and Engineering* 6(2), 024019 (2026). [doi:10.1088/2634-4386/ae6d30](https://doi.org/10.1088/2634-4386/ae6d30) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^dudas2023qrc]: Dudas, J., Carles, B., Plouet, E., Mizrahi, F. A., Grollier, J. & Marković, D. "Quantum reservoir computing implementation on coherently coupled quantum oscillators." *npj Quantum Information* 9, 64 (2023). [doi:10.1038/s41534-023-00734-4](https://doi.org/10.1038/s41534-023-00734-4) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^carles2026qrc]: Carles, B., Dudas, J., Balembois, L., Grollier, J. & Marković, D. "Experimental quantum reservoir computing with a circuit-quantum-electrodynamics system." *Physical Review Applied* 25, 054005 (2026). [doi:10.1103/fmm7-3qm9](https://doi.org/10.1103/fmm7-3qm9) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^burgess2025qrc]: Burgess, A. & Florescu, M. "Quantum Reservoir Computing Implementations for Classical and Quantum Problems." *arXiv:2211.08567v2* (Sept 2025). [arXiv:2211.08567](https://arxiv.org/abs/2211.08567) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^ercim2026]: Settino, J., Vinci, A. & Mastroianni, C. "Quantum Neuromorphic Computing." *ERCIM News* No. 146, pp. 13–14 (Sept 24, 2026; summarizing *Phys. Rev. Applied* 24, 024019, 2025). [ERCIM News No. 146](https://ercim-news.ercim.eu/en146/special/quantum-neuromorphic-computing) | Source Type: Science News Summary | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^schneider2020sfq]: Schneider, M. L., Donnelly, C. A., Haygood, I. W. et al. "Synaptic weighting in single flux quantum neuromorphic computing." *Scientific Reports* 10, 934 (2020). [doi:10.1038/s41598-020-57892-0](https://doi.org/10.1038/s41598-020-57892-0) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^schegolev2023jj]: Schegolev, A. E., Klenov, N. V., Gubochkin, G. I., Kupriyanov, M. Y. & Soloviev, I. I. "Bio-Inspired Design of Superconducting Spiking Neuron and Synapse." *Nanomaterials* 13(14), 2101 (2023; PMC10383304). [doi:10.3390/nano13142101](https://doi.org/10.3390/nano13142101) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^mohammadi2022asl]: Mohammadi, M., Chandarana, P., Seekings, J., Hendrix, S. & Zand, R. "Static hand gesture recognition for American sign language using neuromorphic hardware." *Neuromorphic Computing and Engineering* 2(4), 044005 (2022). [doi:10.1088/2634-4386/ac94f3](https://doi.org/10.1088/2634-4386/ac94f3) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^liskova2026asl]: Lísková, Š., Vedmedenko, O., Fatahi, M., Hoffmann, M., Furlong, P. M. & D'Angelo, G. "Neuromorphic visual attention for Sign-language recognition on SpiNNaker." *IEEE IJCNN* (2026); [arXiv:2605.06005](https://arxiv.org/abs/2605.06005) (May 7, 2026) | License (arXiv preprint): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^jordan2024neuroplatform]: Jordan, F. D., Kutter, M., Comby, J.-M., Brozzi, F. & Kurtys, E. "Open and remotely accessible Neuroplatform for research in wetware computing." *Frontiers in Artificial Intelligence* 7, 1376042 (May 2, 2024; PMC11097343). [doi:10.3389/frai.2024.1376042](https://doi.org/10.3389/frai.2024.1376042) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^niu2023oect]: Niu, Y., Qin, Z., Zhang, Y., Chen, C., Liu, S. & Chen, H. "Expanding the potential of biosensors: a review on organic field effect transistor (OFET) and organic electrochemical transistor (OECT) biosensors." *Materials Futures* 2(4), 042401 (Aug 2023). [doi:10.1088/2752-5724/ace3dd](https://doi.org/10.1088/2752-5724/ace3dd) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^deguchi2024e2gs]: Deguchi, H., Masuda, M., Nakabayashi, T. & Saito, H. "E2GS: Event Enhanced Gaussian Splatting." *IEEE ICIP* (2024); [arXiv:2406.14978](https://arxiv.org/abs/2406.14978) (v2 May 20, 2026) | License (arXiv preprint): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^who2024epilepsy]: World Health Organization (WHO), *Epilepsy — Key Facts* (Feb 7, 2024). [who.int/news-room/fact-sheets/detail/epilepsy](https://www.who.int/news-room/fact-sheets/detail/epilepsy) | Source Type: Public Health Record.

[^intel2024hala]: Intel Corporation, *"Intel Builds World's Largest Neuromorphic System to Enable More Sustainable AI"* (Apr 17, 2024), [newsroom.intel.com](https://newsroom.intel.com/artificial-intelligence/intel-builds-worlds-largest-neuromorphic-system-to-enable-more-sustainable-ai); Sandia National Laboratories, *"1.15 billion artificial neurons arrive at Sandia"* (Apr 17, 2024), [newsreleases.sandia.gov/artificial_neuron](https://newsreleases.sandia.gov/artificial_neuron/); Intel *Lava* repository archive notice (archived May 13, 2026), [github.com/lava-nc/lava](https://github.com/lava-nc/lava) & [github.com/lava-nc/lava-docs](https://github.com/lava-nc/lava-docs). | Source Type: Institutional / Vendor Disclosure.

[^sparxity2026]: Sparxity (formerly SpiNNcloud), *"Sparxity Announces Multi-Million-Dollar Sparse-Native Computing Deployment at the Jülich Supercomputing Centre"* (rebrand & JUBIS/ESAB 656,640-core SpiNNaker2 cluster, Oct 28, 2026), [Business Wire](https://www.businesswire.com/news/home/20261028075211/en/); *"Sparxity Closes Series A, Bringing Total Funding to $90M"* (Nov 10, 2026), [Business Wire](https://www.businesswire.com/news/home/20261110433588/en/); Sandia National Laboratories NERL *Braunfels* SpiNNaker2 deployment (~175M neurons), [sandia.gov/ccr](https://www.sandia.gov/ccr/news/sandia-deploys-spinnaker2-neuromorphic-system/) & [sandia.gov/research](https://www.sandia.gov/research/news/brain-based-computing-for-nuclear-deterrence-solutions/); UTSA *THOR* SpiNNaker2 delivery, [ACCESS Newswire](https://www.accessnewswire.com/newsroom/en/computers-technology-and-internet/spinncloud-delivers-brain-inspired-supercomputer-to-thor-a-landma-1100627). | Source Type: Vendor / Institutional Disclosure.

[^edgechips2026]: Innatera, *Pulsar* unveil (400 µW audio scene classification / 600 µW radar presence detection, May 21, 2025), [innatera.com/newsroom](https://www.innatera.com/newsroom/innatera-unveils-pulsar-the-worlds-first-mass-market-neuromorphic-microcontroller-for-the-sensor-edge/), & EU DigiKey developer rollout (Nov 5, 2026; Talamo/Spine SDK), [PR Newswire](https://www.prnewswire.com/news-releases/innatera-rolls-out-neuromorphic-developer-program-with-new-portal-and-evaluation-hardware-on-digikey-302930756.html) & [developer.innatera.com](https://developer.innatera.com); BrainChip *Akida AKD1500* — M.2 (July 28, 2026), [Business Wire](https://www.businesswire.com/news/home/20260728144608/en/), PCIe (Sept 17, 2026), [brainchip.com/press](https://brainchip.com/press/brainchip-launches-akd1500-pcie-card-for-edge-ai-evaluation-everywhere/), SPI via BrainChip Shop & DigiKey (Oct 22, 2026), [brainchip.com/press](https://brainchip.com/press/brainchip-unveils-akd1500-spi-chip-bringing-neuromorphic-ai-to-everyday-edge-devices/) & [GlobeNewswire](https://www.globenewswire.com/news-release/2026/10/22/3386419/0/en/brainchip-unveils-akd1500-spi-chip-bringing-neuromorphic-ai-to-everyday-edge-devices.html), & automotive use cases, [brainchip.com/use-cases-tabs](https://brainchip.com/use-cases-tabs/); SynSense *Xylo Audio* commercial tapeout/HDKs, [synsense.ai](https://www.synsense.ai/synsense-tapes-out-neuromorphic-ai-chip-eenews-europe/); POLYN Technology *VibroSense TMS*, [polyn.ai/vibrosense-tms](https://polyn.ai/vibrosense-tms/) & TPMS engineering samples (Sept 28, 2026; 55.5 m vs. 63.2 m braking test), [Business Wire](https://www.businesswire.com/news/home/20260928198992/en/); Aspinity *AnalogML AML100* (<20 µA always-on, shipping), [aspinity.com](https://aspinity.com/). | Source Type: Vendor Disclosure.

[^visionvendors2026]: Commercial event-vision disclosures: LUCID Vision Labs *Triton2 EVS* (IMX636/IMX637, 2.5GigE), [thinklucid.com](https://thinklucid.com/lucid-showcases-the-triton2-evs-event-based-camera-and-phoenix-camera-module-at-control-2025/); IDS Imaging *uEye EVS* (IMX636/IMX637, USB3), [en.ids-imaging.com](https://en.ids-imaging.com/ueye-evs-cameras.html); Prophesee–Tobii smart-eyewear eye-tracking partnership (May 20, 2025), [prophesee.ai](https://www.prophesee.ai/2025/05/20/prophesee-and-tobii-partner-to-develop-next-generation-event-based-eye-tracking-solution-for-ar-vr-and-smart-eyewear/); SynSense *Aeveon* 1,000 fps multi-mode vision sensor / strategic round (June 2026), [synsense.ai](https://www.synsense.ai/synsense-closes-strategic-round-to-accelerate-the-development-of-their-high-speed-3d-neuromorphic-processor-dynap-cnn2-2/). | Source Type: Vendor Disclosure.

[^zju2025darwin]: Zhejiang University College of Computer Science and Technology, *"Darwin Monkey ('Wukong')"* announcement (960 Darwin-III chips, >2B spiking neurons, >100B synapses, ~2,000 W typical; Sept 10, 2025 English release of Aug 2025 unveiling), [en.cs.zju.edu.cn](http://www.en.cs.zju.edu.cn/2025/0910/c55703a3079378/page.htm). | Source Type: Institutional Disclosure.

[^corticallabs2026]: Cortical Labs *CL1* (~800,000 planar cultured human neurons on a 59-electrode MEA, launched March 2025), [corticallabs.com/press](https://corticallabs.com/press/australian-government-backed-cortical-labs-hits-commercial-milestones-with-world-s-first-biological-computer/); Reply & University of Milan CL1 collaboration (Jan 28, 2026), [Business Wire](https://www.businesswire.com/news/home/20260128715625/en/); DayOne, Cortical Labs & NUS Medicine Singapore Biological Data Center Prototype (Aug 17, 2026), [PR Newswire](https://www.prnewswire.com/apac/news-releases/dayone-launches-singapores-first-biological-data-center-prototype-with-cortical-labs-and-nus-medicine-302852460.html). | Source Type: Vendor Disclosure.

[^zhang2025cytometry]: Zhang, Z., Yang, H., Li, J., Chong, S. W., Eshraghian, J. K., Yong, K.-T., Vigolo, D., McGuire, H. M. & Kavehei, O. "Neuromorphic imaging cytometry on human blood cells." *Neuromorphic Computing and Engineering* 5(2), 024001 (Apr 2025). [doi:10.1088/2634-4386/adc6b4](https://doi.org/10.1088/2634-4386/adc6b4) | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
