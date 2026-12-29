---
title: "The Comprehensive Guide to Neuromorphic Computing Applications"
date: 2026-12-28
description: "A field-by-field map of 24 verticals where brain-inspired computing is being researched, piloted, and deployed, with maturity signals, architectural boundaries, and open-license citation tracking."
tags: ["taxonomy", "applications", "neuromorphic", "research"]
draft: false
author:
  - "justin-riddiough"
showTableOfContents: true
math: true
development_note: "Early v2.0 working draft developed with AI-assisted literature synthesis and open-license audit tracking as part of the Open Neuromorphic Content Taxonomy Initiative."
---

> **Working Draft (v2.0 — Content Taxonomy Initiative):** This guide is an early-stage, field-by-field application map developed as part of Open Neuromorphic's [Content Taxonomy Initiative](/blog/charting-the-path-forward/). It complements our [Research Landscape of Neuromorphic Science](/blog/research-landscape-neuromorphic-science/) (which maps foundational disciplines and physical substrates) by cataloging the **application domains ("the why")** where neuromorphic hardware and algorithms are researched, piloted, or deployed. We welcome additions, corrections, primary-source DOIs, and open-licensed reference suggestions in **#taxonomy-dev** on the [Open Neuromorphic Discord](site-link:discord_invite).

## How to Read This Document

### Core Value Proposition

[Neuromorphic computing](/neuromorphic-computing/)'s advantages recur across nearly every vertical mapped below:

- **Energy efficiency:** Frequently cited at 10–1,000x better than CPUs/GPUs for sparse, event-driven workloads because memory and computation are co-located (bypassing the von Neumann bottleneck) and circuits compute asynchronously only when inputs change rather than on every clock cycle.
- **Ultra-low latency:** Nanosecond-to-millisecond response times (and sub-nanosecond in photonic neuromorphics), compared to tens of milliseconds in frame-based, clocked pipelines.
- **Small size, weight, and power (SWaP):** Enabling continuous, on-device intelligence and local adaptation inside implants, wearables, micro-drones, satellites, and deeply embedded edge sensors without cloud dependency.

### Architectural Boundaries & System-Level Caveats

Because "neuromorphic" is used loosely across industry and academia, this guide maintains three important technical distinctions:[^kudithipudi2025][^pmc13714968]

1. **Architectural families:** Digital spiking processors (Intel Loihi/Loihi 2, SpiNNaker/SpiNNaker2, IBM TrueNorth, BrainChip Akida, SynSense Speck/Xylo, Innatera Pulsar), mixed-signal/analog spiking silicon (DYNAP-SE, BrainScaleS-2, POLYN NASP, Aspinity AML100), emerging device/memristive **Analog In-Memory Computing (AIMC)** crossbars (RRAM, PCM, ferroelectric, OECTs), **neuromorphic photonics**, and non-spiking brain-inspired near-memory inference chips (e.g., IBM NorthPole). Where a breakthrough uses AIMC or non-spiking hardware rather than spiking neurons, that boundary is explicitly flagged.
2. **The Analog Front-End (AFE) & ADC energy floor:** Reducing a digital SNN classifier's energy by 100x can yield modest total-system gains if conventional front-end amplification, analog-to-digital conversion (ADC), and wireless telemetry dominate the power budget. The largest real-world efficiency wins come from *in-sensor* or *near-sensor* co-design (e.g., event cameras, delta/Send-on-Delta encoding, and analog spiking front-ends).
3. **Simulated vs. silicon-measured energy:** Many SNN studies report *estimated* energy based on synaptic-operation (SOP) counts rather than direct on-chip power measurements. Where energy numbers are estimated rather than measured on physical silicon, this guide flags them accordingly.

### Hardware & Open-Ecosystem Landscape (Late 2026)

- **Edge & commercial silicon:** **BrainChip Akida** (AKD1000 / AKD1500 in volume production), **Innatera Pulsar** (28 nm hybrid SNN + CNN + RISC-V MCU at ~400–600 µW, shipping off-the-shelf via DigiKey with the Talamo SDK as of late 2026), **SynSense** (Speck/Speck2f, Xylo Audio, DYNAP-SE, Aeveon 1,000 fps vision sensor), **POLYN Technology** (NASP / VibroSense analog cores), **Aspinity** (AML100 fully analogML chip), and **Prophesee-Sony** IMX636/IMX637 commercial event-vision sensors.[^commercial2026][^muir2025]
- **Research & brain-scale systems:** **Intel Loihi / Loihi 2**[^davies2021] and **Intel Hala Point** (1,152 Loihi 2 chips, 1.15B neurons, 128B synapses, deployed at Sandia National Laboratories), **Zhejiang University Darwin Monkey ("Wukong")** (960 Darwin-III chips, >2B spiking neurons, unveiled Aug 2025),[^commercial2026] **SpiNNaker / SpiNNaker2** clusters (e.g., Sandia NERL Braunfels, Jülich, UTSA), **BrainScaleS-2** (Heidelberg/EBRAINS, analog at ~1,000x biological real time), and **IBM TrueNorth / NorthPole**.
- **Community standards & open hubs:**
  - **Neuromorphic Intermediate Representation (NIR):** An ONNX-like unified instruction set decoupling model authoring from hardware across 7 simulators and 4 digital neuromorphic platforms,[^pedersen2024] alongside broader interoperability efforts such as PyNN, NeuroML, and MLIR-based SNN compilers in our [Software Guide](/neuromorphic-computing/software/).
  - **NeuroBench:** Standardized cross-hardware algorithm and system benchmarking.[^yik2025]
  - **THOR:** The U.S. national open-access hub for large-scale neuromorphic research led by UT San Antonio (co-led by Kudithipudi & Schuman), hosting shared SpiNNaker2/Loihi access and community competitions such as the **THOR x NeuroBench Challenge 2026**.

### Maturity Signals & Open-License Audit Policy

- **Maturity indicators:** 🟢 commercial/clinical deployment or hardware-validated pilot; 🟡 active applied research with working hardware/dataset prototypes; 🔴 early-stage, simulated, or conceptual research.
- **Open-license tracking:** Every reference in [Selected References](#references) is annotated with its access and license status (`CC BY 4.0`, `U.S. Government / Public Domain`, `Open Preprint / Verify License`, `Publisher Copyright`, or `Grant / Industry Disclosure`) to support transitioning this guide toward an exclusively open-licensed reference base where possible.

---

## 1. Medicine & Healthcare

Medicine is arguably the richest applied domain for neuromorphic engineering because biological neural and cardiac signals are inherently sparse, temporal, noisy, and subject to extreme implantable or wearable power and thermal budgets.

> **Maturity note:** While *conventional* cochlear implants, retinal prostheses, and responsive neurostimulators are clinically deployed, *neuromorphic-silicon* clinical implants remain largely in preclinical or retrospective-dataset validation (🟡).

### 1.1 Epilepsy: Seizure Detection & Prediction 🟡

One of the most extensively benchmarked biomedical SNN applications.

- **Seizure detection from EEG/iEEG:** Deep spiking ConvLSTM architectures benchmarked across CHB-MIT, Freiburg, and EPILEPSIAE datasets demonstrate competitive sensitivity at significantly reduced synaptic operation counts,[^yang2023] alongside spiking liquid-neuron networks trained with forward propagation through time across TUH, RPA, and EPILEPSIAE.
- **High-frequency oscillation (HFO) detection:** Real-time epileptic HFO detection implemented directly on mixed-signal **DYNAP-SE** hardware validated on human intracranial EEG as an epileptogenic-zone biomarker.[^sharifshazileh2021]
- **Chirp-pattern detection:** Real-time detection of ictal "chirp" signatures in human iEEG using only 34 spiking neurons on **DYNAP-SE1**, achieving 100% sensitivity with 1 false alarm (0.021/hr). *Caveat:* validated retrospectively on 48 hours / 40 seizures from a single patient.[^davidhi2026]
- **On-chip few-shot personalization:** Frameworks targeting **BrainChip Akida** pre-train on population EEG corpora and personalize to an individual patient's seizure signature on-device, mitigating privacy and latency barriers of cloud inference (preprint, not yet peer-reviewed).[^herbozo2025]
- **Long-term risk forecasting & short-term onset warning:** Germany's DFG-funded **NESPreS** (*Neuromorphic Epileptic Seizure Prediction System*, BrainLinks-BrainTools / University Medical Center Freiburg) co-develops mixed-signal brain-on-chip hardware and SNN software for continuous wearable/implantable seizure-risk forecasting and onset alerting, targeting clinical validation.[^dfg537857806]
- **Clinical rationale:** Epilepsy affects ~1% of the global population, with 30–40% of cases refractory to pharmacotherapy, motivating ultra-low-power closed-loop neurostimulation outside hospital settings.

### 1.2 Parkinson's Disease & Movement Disorders: Closed-Loop Deep Brain Stimulation 🟡

- **Closed-loop DBS (CL-DBS):** Replaces continuous open-loop stimulation with adaptive stimulation modulated in real time by local field potential (LFP) biomarkers, particularly beta-band (13–35 Hz) oscillations in the subthalamic nucleus (STN), where conventional DSP/AI compute exceeds implantable power budgets.[^chiappalone2022]
- **In-vivo organic neuromorphic biointerfaces:** Miniaturized neuromorphic organic electrochemical transistors (OECTs) implanted in Parkinsonian mouse models have been demonstrated responding directly to endogenous dopamine modulation and iron dynamics to inform adaptive intervention.
- **Broader neurological/psychiatric DBS:** Conventional DBS is FDA-approved for essential tremor, Parkinson's disease, dystonia, and epilepsy, and investigated for depression, Tourette syndrome, addiction, and OCD; neuromorphic controllers are researched as the ultra-low-power adaptive control layer for next-generation devices.

### 1.3 Brain-Machine Interfaces (BMI/BCI) & Neural Signal Processing 🟡

- **RRAM in-memory spike sorting:** High-density CMOS-BEOL-compatible $\text{CuO}_x$ RRAM crossbar arrays performing massively parallel template-matching spike sorting demonstrated **~1,000x less chip area**, **~200x less power**, and **4.8 µs latency across 100 channels** compared to FPGA/microcontroller implementations, validated on synthetic and *in vivo* extracellular recordings.[^shi2022]
- **Adaptive & compressive on-chip sorting:** Hebbian-learning adaptive neuromorphic spike sorters (**NeuSort**) handle chronic electrode drift and waveform deformation, while fabricated 40 nm CMOS compressive wired-OR spike-sorting chips achieve **>1,000x data reduction at 74 nW/channel** across 1,024 channels.[^akhoundi2025] Near-sensor Send-on-Delta peripheral-nerve implants similarly achieve >200x telemetry compression.[^pmc7614138]
- **Closed-loop motor decoding & bidirectional BMIs:** Real-time SNN Kalman-filter decoders validated in closed-loop primate cursor tasks[^dethier2013] and bidirectional neuromorphic BMIs coupling biological neural spikes directly to silicon spiking hardware.[^boi2016]
- **Community benchmarking:** The **THOR x NeuroBench Challenge 2026** specifically focused global competition tracks on energy-efficient spiking algorithms for brain-computer interfaces.

### 1.4 Neuroprosthetics & Sensory Restoration

#### Motor & Limb Prosthetics 🟡

- Closed-loop neural/EMG decoding and biomimetic robotic prosthetic control.[^chiappalone2022]

#### Tactile Sensing, Artificial Pain & Proprioception 🟡

- **E-dermis (touch and pain perception):** Multilayered piezoresistive electronic skin converting mechanical contact and noxious stimuli into neuromorphic spike trains that drive transcutaneous electrical nerve stimulation (TENS), restoring graded **touch and pain** perception and reflexive withdrawal in an upper-limb amputee's phantom hand.[^osborn2018]
- **Memristive artificial nociceptors & afferent nerves:** Diffusive-memristor artificial nociceptors capturing threshold, relaxation, allodynia, and hyperalgesia,[^yoon2018] and Mott-memristor artificial spiking afferent nerves for neurorobotics.[^zhang2020]
- **Tactile SNNs, texture & proprioception:** Triboelectric nanogenerator tactile arrays paired with spiking networks emulate the skin-to-spinal-cord-to-cortex pathway for grasp object recognition; speed- and force-invariant neuromorphic texture encoding targets prosthetic fingers; flexible stretch sensors paired with hybrid SNN muscle-spindle models provide early proprioceptive classification on soft anthropomorphic hands (e.g., QB SoftHand). *(Note: specific triboelectric "64-sensor t-SNN" and "QB SoftHand proprioceptive SNN" primary DOIs remain queued for open-license verification.)*
- **Burn & e-skin biomarker extensions:** Multimodal e-skins also monitor pulse waveform, skin conductance, temperature, and molecular sweat biomarkers (glucose, lactate, uric acid, electrolytes) for continuous stress and dermatological diagnostics.[^pmc12166701]

#### Cochlear Implants (Hearing Restoration) 🟡

- Neuromorphic binaural auditory sensors and micropower spike-based CMOS/FPGA silicon cochleas encode sound directly via pulse-frequency modulation and interaural timing cues rather than conventional clocked FFT/DSP filter banks.[^fnins2022cochlea]

#### Retinal Implants (Vision Restoration) 🟡

- **In-pixel neuromorphic retinal prostheses:** High-density 1,225-channel spiking photodiode retinal prosthesis SoCs incorporating localized temperature-regulation circuitry draw as little as **~2.7 mW**.[^park2020]
- Optoelectronic 2D/memristive in-sensor devices combining photoreception, memory, and spiking computation aim to improve visual-percept fidelity, complementing biological therapies (gene therapy, optogenetics).

### 1.5 Cardiac Monitoring (ECG/PPG) 🟢🟡

- **BioSpike-Net (ECG + PPG event-driven SNN):** A fully event-driven SNN combining a mechanoreceptor-inspired Sensory-Adaptive Spike Encoder (SASE), adaptive-threshold LIF neurons, lateral-inhibition spiking convolutions, and novelty-gated temporal attention achieved **97.6 ± 0.3% accuracy (95.8 ± 0.4% macro-F1)** on MIT-BIH 5-class arrhythmia classification and **0.982 ROC-AUC** on PPG atrial-fibrillation detection, requiring an **estimated 6.4 µJ per inference** (~27x below a Transformer baseline, mean activation density <0.10 spikes/neuron/step).[^ding2026]
- **Multimodal cv-OECT cardiac reservoir computing (156x5 array):** Reconfigurable crystalline-amorphous vertical organic electrochemical transistors (**cv-OECTs**) operate either as volatile physiological receptors or as 10-bit non-volatile synapses; a calibrated **156x5 cv-OECT reservoir computing array** demonstrated real-time cardiac arrhythmia diagnosis in flexible, bio-compatible hardware.[^wang2023]
- **Stretchable & programmable OECT wearables:** Skin-conformable OECT arrays detect cardiac activation wavefronts for arrhythmia/fibrillation ablation guidance,[^fu2026] while programmable Gaussian OECT SNNs report 97.2–98.5% arrhythmia and 81.5% sleep-apnea classification accuracy. Comprehensive wearable cardiac SNN surveys highlight hardware non-ideality degradation on MIT-BIH under resistive-memory drift and the AFE/ADC power floor.[^mdpi2026cardiac][^mdpi2026biomed] *(Note: the "2.4% FPR ambulatory ECG" and "91% SRNN-on-DYNAP" figures remain queued for exact primary-paper citation verification.)*

### 1.6 Medical Imaging, Neuroimaging & Cancer Diagnosis 🟡

- **Multimodal neuroimaging (MRI, fMRI, EEG, PET):** Spiking neural network frameworks, notably the brain-inspired **NeuCube** spatio-temporal architecture, fuse longitudinal MRI, fMRI, EEG, and PET streams for cognitive-state decoding and personalized dementia progression modeling.[^mdpi2025neuroimaging]
- **Point-of-care diagnostics & cancer screening:** Neuromorphic biomedical reviews cover spike-domain integration with MRI, ultrasound, optical dermatology (skin cancer/immune diagnostics),[^pmc12166701] and **olfactory breath-biomarker sensors**, including bio-inspired honeybee olfactory circuitry detecting human lung-cancer biomarkers.[^parnas2024]

### 1.7 Mental Health & Psychiatric Applications 🔴🟡

- **Closed-loop symptom forecasting:** Early proposals target real-time prediction of mood fluctuations and anxiety states to guide adaptive neurostimulation or digital therapeutics.
- **Taxonomy warning for researchers:** Literature searches in psychiatry frequently return false positives where *"neuromorphic"* refers to **neuroanatomical brain morphology** (e.g., structural MRI cortical-thickness continua in Major Depressive Disorder) rather than neuromorphic computing hardware. Separate these strictly when building citation corpora.

### 1.8 Drug Development & Disease Modeling 🔴

- Simulating aberrant network synchronization (e.g., ictal epileptiform oscillations or neurodegenerative synaptic loss) on brain-scale neuromorphic hardware as a rapid *in silico* assay for target discovery and therapeutic perturbation testing (overlapping with Section 18 and the Biohybrid/SBI sidebar).

### 1.9 Emerging & Frontier Medical Applications 🔴

- Adaptive respiratory pacing, flexible gut/enteric sensing, skin-to-skin haptic communication, telepresence surgical haptics, and speculative long-horizon topics (cognitive enhancement, brain-to-brain interfaces) explicitly categorized as conceptual/future work in biomedical reviews.

---

## 2. Robotics

Embodied intelligence is a natural home for neuromorphic hardware because biological sensorimotor loops demand millisecond reaction times under tight onboard weight and battery budgets.[^bartolozzi2022]

### 2.1 Manipulation & Industrial Robotic Arms 🟢🟡

- **Force/torque industrial insertion:** Reinforcement-learning-trained SNNs deployed on **Intel Loihi** controlling a physical **KUKA** robotic arm for industrial peg-in-hole insertion tasks validated real-world energy and latency improvements over conventional controllers.[^amaya2024]
- **Inverse dynamics & trajectory generation:** Nengo-based and spiking adaptive controllers handle nonlinear inverse dynamics on multi-DOF arms (e.g., Baxter, iCub) with online adaptation,[^dewolf2020] while anisotropic spiking networks on Loihi encode and generalize multidimensional movement trajectories.

### 2.2 Mobile Robot Locomotion, Localization & Bio-Inspired Robots 🟡

- **On-device robot localization & adaptive motor control:** Compact neuromorphic systems perform ultra-energy-efficient on-device robot localization, mixed-signal plastic-synapse chips learn velocity-to-motor mappings autonomously, and bio-inspired visually guided robots (such as a frame+event-camera robotic lamprey) fuse neuromorphic vision with central pattern generators.[^youssef2020]
- **Neuromorphic signal filtering:** Spike-domain filters for low-latency robot sensor streams.[^garciasebastian2022]

### 2.3 Drones & UAVs: Vision and Flight Control 🟡

One of the most mature end-to-end robotics demonstrations.

- **Fully neuromorphic vision-to-control flight:** A flying quadrotor integrating an event camera directly into an SNN on **Intel Loihi** executed end-to-end vision-to-motor control at **200 Hz**, consuming **~0.94–0.95 W idle power plus only 7–12 mW active compute power** entirely onboard.[^paredesvalles2024]
- **Optic-flow autonomous landing:** Evolved spiking networks running on Loihi computed ventral optic-flow divergence for smooth autonomous micro-air-vehicle landing with near-identical hardware-to-simulation spike matching.[^dupeyroux2021]
- **Locust-inspired looming obstacle avoidance:** Neuromorphic implementations of the locust lobula giant motion detector (LGMD) neuron enable microsecond reactive avoidance of approaching obstacles.[^salt2017]

### 2.4 Underwater & Maritime Robotics 🟡

- **Energy-efficient underwater object detection (SpikeYOLO):** Simultaneous underwater benchmarking of DSLR, USB webcam, and **Prophesee EVK4** event cameras (University of Strathclyde) showed **SpikeYOLO** matching YOLOv12 (**97.0% vs. 97.4% mAP@50**) while delivering more consistent detection of distant underwater targets at **80% lower power**.[^hopkins2026]
- **Bio-inspired multimodal AUV sensing:** Event-driven sensor fusion (combining visual, acoustic, flow, and magnetic cues) targets long-endurance deep-sea exploration and subsea cable/pipeline inspection in turbid, GPS-denied environments.

### 2.5 Legged, Multi-Tasking & Swarm Robotics 🟡🔴

- Decentralized reward-modulated SNNs for self-organizing drone-swarm collision avoidance and multi-tasking embodied platforms with continual on-device learning.[^bartolozzi2022]

### 2.6 Olfactory Robotics 🟡

- Mobile robots using neuromorphic electronic noses for real-time chemical plume tracking and gas-source localization (see Section 8.3).

---

## 3. Space & Aerospace

Space systems combine extreme SWaP limits, tight downlink bandwidth, high-dynamic-range optical scenes, and harsh radiation environments, creating unique drivers for neuromorphic adoption.

### 3.1 Onboard Spacecraft Processing & Radiation Tolerance 🟡

- **AFRL spaceflight programs:** The U.S. Air Force Research Laboratory's **Neuromorphic Computing Intelligence Systems+ (NICS+)** 6.2 program targets on-system learning in space and airborne platforms, alongside the **FalconSAT-X AI Neuromorphic-computing Technology Experiment (ANTE)**.[^doeafrl2024]
- **Radiation resilience & RRAM bottlenecks:** Neuromorphic architectures are actively investigated for inherent fault tolerance via sparse, distributed representations, redundant spike-based error correction, and hybrid rad-hard watchdog designs; memristive/RRAM in-memory payloads (>10 TOPS/W) are studied for hyperspectral processing and autonomous deep-space navigation, though flight qualification remains constrained by thermal sensitivity and non-idealities.

### 3.2 Satellite Communications & Earth-Observation Edge Compute 🟡

- **ESA Neuro SatCom:** The European Space Agency evaluated neuromorphic hardware (including SpiNNaker against space-grade Xilinx Versal platforms) for onboard payload signal processing, cognitive radio, and interference management.[^eugrants2025]
- **Onboard Ka-band interference detection:** Neuromorphic models demonstrated energy-efficient onboard interference detection across 29.5–30 GHz GSO/NGSO satellite subbands.[^eappen2025]
- **Onboard methane-plume detection (BrainSat):** Dedicated neuromorphic onboard computer hardware developed for real-time detection of greenhouse-gas (methane) plumes directly from Low Earth Orbit (LEO) to avoid streaming raw hyperspectral data to Earth (**BrainSat**, Dec 2024).

### 3.3 Spacecraft Attitude Estimation & Rendezvous Control 🔴🟡

- SNN-based filters (e.g., sliding innovation filters paired with spiking LQR controllers) explored for autonomous satellite rendezvous and docking.

### 3.4 Space Situational Awareness (SSA) & Orbital Event Cameras 🟢🟡

- **Neuromorphic cameras in orbit (Project Falcon Neuro):** Operated jointly by the U.S. Air Force Academy (USAFA) and Western Sydney University's ICNS, **Falcon Neuro** flew two space-modified **DAVIS 240C** neuromorphic cameras aboard the International Space Station (ISS) from **January 2022 to January 2024**, collecting >200 orbital recordings of lightning, sprites, and Earth/orbital scenes.[^mcharg2022][^usafa2024]
- **Ground-based SSA observatories & open datasets:** Western Sydney University's mobile neuromorphic observatory (**Astrosite**) demonstrated day-and-night tracking of resident space objects with microsecond resolution, no fixed exposure blur, and 10–1,000x data reduction.[^cohen2019] The **EBSSA** benchmark provides 236 multi-sensor recordings and 572 labeled resident space objects,[^afshar2019] extended by astrometric and photometric calibration work.
- **Live LEO tracking & operational debris R&D:** Asynchronous Constant-Turn Extended Kalman Filter (EKF) event trackers running on embedded compute (Raspberry Pi 4) maintained <5 pixel tracking error on live Starlink passes where frame-based baselines dropped lock.[^market2026] Meanwhile, the EU EIC Pathfinder **AstrAware** consortium (Politecnico di Milano, Arcsec) is advancing *operational* onboard orbital debris detection and event-only lunar descent SLAM, which has not yet entered operational orbital service.[^eugrants2025] *(Note: the "1.7 Gbps to 16 Mbps / 1M debris fragments" claim could not be traced to a peer-reviewed primary study and remains flagged for verification or removal.)*

### 3.5 Aviation 🔴

- Aircraft fault detection, autonomous navigation, and cockpit assistance remain early-stage conceptual areas with limited public engineering validation.

---

## 4. Automotive & Autonomous Vehicles

### 4.1 Driver Monitoring Systems (DMS) 🟢🟡

- **Event-based drowsiness detection (EDDD):** The foundational **EDDD** system uses a DVS neuromorphic vision sensor to localize eye and mouth motion directly in event streams across challenging daytime, evening, and glasses/sunglasses cabin illumination, releasing the first 260-recording public EDDD dataset.[^chen2020eddd]
- **Event-based driver distraction (Spiking-DD):** SNN pipelines analyzing event-camera facial dynamics detect driver distraction efficiently at the edge.[^shariff2024]
- **On-device personalization & cabin monitoring:** Commercial neuromorphic processors (e.g., **BrainChip Akida**) target in-cabin DMS (drowsiness, yawn, distraction, seatbelt monitoring) and engine-off hands-free voice control.[^commercial2026] *(Note: exact Akida benchmark numbers of 92.01% accuracy, 46.5 ms, 16.2 mJ and the "100% EDDD" figure require primary-paper citation verification.)*

### 4.2 Automotive Radar & Perception Processing 🟡

- **Spiking automotive radar (BMBF KI-ASIC):** Germany's **KI-ASIC** consortium demonstrated replacing stages of the FMCW automotive radar pipeline, including the **Fourier transform**, with spiking neural networks,[^lopezrandulfe2021] progressing to **SpiNNaker2** evaluations for radar CA-CFAR, tracking, and object classification on a test vehicle and analog Resonate-and-Fire neuron radar front-ends.
- **Event-based vehicle & lane perception:** **CarSNN** (82.99% on N-CARS, 0.72 ms latency, 310 mW) and **LaneSNNs** run directly on Intel Loihi;[^viale2021] broader event-based automotive vision paradigms are surveyed in the signal-processing literature.[^chen2020spm]

### 4.3 ADAS & Tire-Road Friction Estimation 🟢🟡

- **In-tire analog neuromorphic sensing (POLYN VibroSense TMS):** Embedding analog neuromorphic silicon directly inside a Tire Pressure Monitoring System (TPMS) node estimates real-time peak tire-road friction from physical tire vibrations. POLYN taped out its engineering silicon with GlobalFoundries (April 2026), delivered engineering TPMS nodes to OEMs/tire makers (Sept 2026), and reported a **12% reduction in wet-road braking distance** in Applus IDIADA track trials.[^commercial2026]
- **Visible light positioning (VLP):** Event cameras have also been demonstrated for high-speed automotive and indoor visible light positioning.[^chen2020spm]

### 4.4 Sensor-Edge Integration & Certification Bottlenecks 🟡

- Co-locating neuromorphic cores inside camera, radar, or tire modules minimizes data transport and thermal overhead. However, ISO 26262 / SOTIF functional-safety certification frameworks for asynchronous spiking hardware remain immature, confining near-term automotive adoption to advisory DMS, comfort, and auxiliary ADAS perception rather than primary safety-of-life actuation.

---

## 5. Defense, Military, Security & Cybersecurity

### 5.1 Network Intrusion & Edge Anomaly Detection 🟢🟡

- **Sandia "Neuromorphic Cyber Microscope":** Co-developed by Sandia National Laboratories and Lewis Rhodes Labs, this <60 W processor was designed to replace racks of conventional deep-packet inspection equipment while maintaining flat scaling under escalating attack-pattern complexity.
- **Cyber-Neuro RT & edge intrusion detection:** Proof-of-concept real-time cybersecurity evaluations compared GPU baselines against **BrainChip Akida 1000** and **Intel Loihi 2 (Lava)** on the UNSW TON-IoT dataset, achieving up to 93.7% multiclass accuracy across eight attack types in initial benchmarks, with subsequent evaluations reporting 90.2% accuracy on Loihi 2 (72.4% smaller model) and up to 98.4% at ~1 W on Akida 1000.[^cyberneuro2022]
- **Visual surveillance anomaly detection:** **NeuroAED** applies neuromorphic vision sensors to abnormal event detection in security surveillance,[^chen2020spm] while hybrid Jetson Orin AGX + BrainChip Akida AKD1500 benchmarks at UTSA NSCC cut continuous video anomaly power from **120 W to 9 W** (2026).[^commercial2026]

### 5.2 Electronic Warfare (EW), Signal Intelligence & RF Photonics 🟡

- **Naval Multispectral ISAC / ESM (MINSC):** U.S. Navy SBIR `DON27BZ02-NV009` (Nov 2026) explicitly solicits **Multispectral Integrated Neuromorphic Sensing and Communications (MINSC)** targeting AEGIS modernization and SEWIP Electronic Support Measures (ESM).[^navysbir2026]
- **Wideband 30 GHz RF-photonic processors:** Army Research Laboratory EW Branch-funded RF-photonic deep-learning/neuromorphic processors using **30 GHz** bandwidth modulators demonstrate 60 ns latency for wideband cognitive-radio modulation classification, addressing spectrum bandwidths too wide for conventional real-time DSP.[^rfphotonic2024]

### 5.3 Digital Twins, Maritime Defense & Swarm Autonomy 🟡🔴

- **Maritime situational awareness:** Collaborative programs (e.g., Western Sydney University ICNS with Australian defense partners) investigate neuromorphic audio-visual perception for autonomous surface and underwater vessels in noisy littoral environments.
- **Large-scale swarm coordination & cyber-twins:** Neuromorphic processors are proposed in defense analyses to overcome the SWaP/energy wall of coordinating thousands of autonomous ISR or counter-swarm agents, alongside conceptual "Neuromorphic Cyber-Twin" defense architectures.

---

## 6. Industrial & Manufacturing (Industry 4.0)

### 6.1 Predictive Maintenance 🟢🟡

- **Progressing cavity pump vibration monitoring:** Recurrent SNNs trained on 3-axis vibration data perform simultaneous regression (flow, pressure, speed) and fault classification (normal / overpressure / cavitation) at >97% accuracy, with **estimated** Intel Loihi inference energy of 0.0032 J/inference vs. 1.18 J (ARM) and 11.3 J (x86).[^vasilache2025]
- **Online vibration anomaly detection on DYNAP-SE:** Balanced excitatory-inhibitory SNNs paired with a cochlea-inspired front-end detect rotating-machinery anomalies online on mixed-signal **DYNAP-SE** silicon for rail, wind-turbine, and factory assets.[^dennler2021]
- **Always-on analog & MCU edge maintenance:** Commercial analogML (**Aspinity AML100**, <20 µA) and hybrid neuromorphic MCUs (**Innatera Pulsar**, ~500 µW) specifically target continuous acoustic and vibration anomaly wake-up on battery-powered industrial sensors.[^commercial2026]

### 6.2 Factory Safety & Distributed In-Memory Sensing 🟡

- Pushing lightweight unsupervised neuromorphic anomaly detectors directly into distributed floor-level sensor nodes reduces network bandwidth and supports localized safety interlocks.

### 6.3 Quality Inspection & Computational Neuromorphic Imaging (CNI) 🟡

- **Dynamic defect inspection:** Event-based cameras paired with modulated illumination (**Computational Neuromorphic Imaging, CNI**) inspect high-speed production lines and micron-scale semiconductor defects under shifting lighting without motion blur. Automated visual inspection benchmarks on Loihi report 65–135x energy reductions over conventional accelerators (with a 6–10% defect-score trade-off requiring task-specific tuning).

### 6.4 Nuclear Industrial Control Systems (ICS) 🟡

- **Continual-learning SNN anomaly detection (HAI 21.03):** The first SNN anomaly detector with continual learning for nuclear ICS addresses sequential commissioning of plant subsystems (boiler, turbine, water treatment) without catastrophic forgetting. Delta-based asynchronous sensor fusion achieved **92.7% input sparsity**; hybrid EWC+Replay achieved **0.979 average F1** with near-zero forgetting, **12.6x fewer operations** (estimated 2.5x lower energy), and **0.6 s mean attack-detection latency**.[^roy2026]
- **One-class APT detection:** Evolving SNN frameworks (**SOCCADF**) trained exclusively on normal SCADA/PLC telemetry detect Advanced Persistent Threats targeting industrial control hardware.

---

## 7. Agriculture & Environmental Monitoring

### 7.1 Smart / Precision Agriculture 🔴

- **Five-sense agricultural neuromorphic framework:** Open-access review literature frames agricultural neuromorphic computing by analogy to the five human senses (visual, tactile, olfactory, gustatory, and auditory) to process crop stress, microclimate, pest, and soil parameters,[^lu2024] complemented by neuromorphic vision analyses for Agriculture 5.0.[^mdpi2026ag5]
- **Maturity assessment:** The field's own reviews explicitly emphasize that neuromorphic smart agriculture remains nascent and largely unmatured for production farming, though solar-powered field vision nodes and bio-inspired robotics are active roadmap items.

### 7.2 Crop, Food Quality & Environmental Monitoring 🟡

- **Electronic-nose fruit ripeness & food safety:** Neuromorphic olfactory models and hybrid visual-olfactory bimodal devices (demonstrated down to 148 µm² and 3.4 µW with 98.27% gas classification accuracy) target non-destructive fruit ripeness estimation, food adulteration screening, and continuous ambient air-quality monitoring.

---

## 8. Novel & Event-Based Sensing (Cross-Cutting Enabling Technology)

Neuromorphic *sensors* output sparse, asynchronous event streams natively, preventing the ADC/frame-acquisition bottleneck before computing even begins.[^tayarani2021]

### 8.1 Event-Based / Neuromorphic Vision (DVS, DAVIS, PDAVIS) 🟢🟡

- **Core operating principle:** Independent asynchronous pixels fire events only when log-intensity changes exceed a threshold, delivering microsecond temporal resolution, >120 dB dynamic range, no motion blur, and sparse bandwidth.[^gallego2022]
- **Commercial silicon & polarized variants:** Beyond early iniVation DVXplorer units, stacked **Prophesee-Sony IMX636/IMX637** sensors ship in mainstream industrial cameras, **SynSense Aeveon** delivers native 1,000 fps neuromorphic imaging,[^commercial2026] and custom **Polarization DAVIS (PDAVIS)** chips capture simultaneous polarimetric frames and polarized event streams.
- **Visual-vibration speech recovery (novel sensing crossover):** Event cameras capturing audio-induced micro-vibrations on object surfaces, paired with SNN + state-space models, recover intelligible speech (PESQ 2.00, STOI 0.82, 17M parameters) without microphones (SPIE, Sept 2026).
- **Human-centered analysis & 3D reconstruction:** Dedicated surveys cover event-based face, gaze, gesture, and body analysis[^adra2025] and Event-NeRF / Event 3D Gaussian Splatting (2025).

### 8.2 Integrated Wearable Eye & Pupil Tracking 🟡

- **Dual-Speck2f wearable binocular tracker:** The first fully integrated, battery-powered wearable binocular pupil tracker pairs dual **SynSense Speck2f** neuromorphic vision SoCs with an nRF52840 microcontroller and an uncertainty-quantifying SNN (46.2k parameters), achieving **100 Hz binocular tracking at <5 mW per eye** (~2.5 mW during smooth pursuit).[^paredesvalles2025] Follow-on architectures (**E-SpikePT**, **ResEye**) improve saccadic precision down to ~1.56 pixel MSE.

### 8.3 Olfactory Sensing / "Electronic Nose" 🟡

- **Rapid online olfactory learning on Loihi:** Biologically grounded olfactory-bulb SNNs implemented on Intel Loihi learn and robustly recall up to 10 hazardous chemical odorants from wind-tunnel chemosensor arrays under severe background occlusion via one-shot/few-shot STDP.[^imam2020]
- **Hybrid neuromorphic-Bayesian drift compensation:** Combining convolutional SNNs with Bayesian SNNs handles turbulent odor dispersal and metal-oxide sensor drift for autonomous robotic odor localization and safety alarms.[^olfaction2024]
- **Biosensor & sepsis diagnostics crossover:** Organic electrochemical / EGOFET chemosensors functionalized with antibodies target point-of-care detection of sepsis markers (procalcitonin) and salivary C-reactive protein, bridging neuromorphic olfaction and clinical diagnostics.

---

## 9. Nuclear, Radiation & Hazard Detection

### 9.1 Radioisotope Identification & Gamma-Ray Anomaly Detection 🟡

- **Memristor crossbars + Locally Competitive Algorithm (LCA):** Comparative architectural evaluations identify memristor cross-point arrays running sparse-coding LCA models as a leading hardware candidate for low-power portable radionuclide identification at ports, airports, and borders.[^pmcrad2024]
- **ORNL embedded neuromorphic detectors:** Oak Ridge National Laboratory demonstrated embedded neuromorphic radiation anomaly detectors on custom PCBs and RADAI datasets, evolving ultra-compact EONS spiking networks (**as few as 49 neurons and 66 synapses**) capable of detecting low-SNR gamma-ray sources while idling between photon events.[^ghawaly2023]

### 9.2 Nuclear Facility Safety 🟡

- See Section 6.4 for continual-learning nuclear ICS anomaly detection[^roy2026] and Section 17.1 for compositional spiking neural operators targeting nuclear PDEs (**SCNO**).[^scno2026]

---

## 10. Maritime & Underwater

*(Consolidated cross-reference; see Sections 2.4 and 5.3 for full details.)*

- **Energy-efficient underwater perception:** SpikeYOLO + Prophesee EVK4 matching YOLOv12 at 80% lower power.[^hopkins2026]
- **Naval & autonomous surface/subsurface awareness:** Audio-visual clutter rejection, underwater collision avoidance, subsea cable/pipeline inspection, and bio-inspired sensor fusion (hydrodynamic flow, magnetoreception).

---

## 11. Audio, Speech & Natural Language Processing

### 11.1 Speech Recognition & Always-On Keyword Spotting 🟢🟡

- **Micropower wake-word / KWS:** Commercial ultra-low-power silicon, including **SynSense Xylo Audio 2** (demonstrated on spoken KWS benchmarks such as "Aloha", 2024), **Innatera Pulsar** (~500 µW), **Aspinity AML100** (<20 µA), and **BrainChip Akida**, targets always-on wake-word detection and voice activity detection (VAD) in earbuds, smart speakers, and appliances without background cloud recording.[^commercial2026]
- **On-device speech-to-spikes ASR:** Streaming audio-to-spike pipelines paired with self-learning acoustic SNNs support private, low-power local speech recognition.

### 11.2 Open-Set Speaker Identification 🟡

- **HyVox (hybrid neuromorphic-von Neumann architecture):** Combines hierarchical temporal abstraction on a neuromorphic processor with a lightweight microcontroller gallery to perform low-energy open-set speaker enrollment and identification, distinguishing enrolled household users from unknown guests on shared smart speakers and hearables.[^addy2026]

### 11.3 Real-Time Speech Enhancement & Noise Suppression 🟢🟡

- **Intel Neuromorphic DNS Challenge (N-DNS):** Benchmarked real-time, low-latency spiking audio denoisers on **Intel Loihi 2**, demonstrating production-competitive speech enhancement at a fraction of conventional compute energy, directly targeting hearing aids, earbuds, and communication headsets.[^timcheck2023][^shrestha2024]

### 11.4 Music Recognition & General Sound Classification 🟡

- Spiking models applied to acoustic scene classification, environmental sound monitoring, and music recognition.

### 11.5 Natural Language Processing 🔴

- Early-stage spiking demonstrations in sentiment analysis, document classification, and sequence modeling (including 2D-memristor in-sensor reservoir computing for language learning), substantially less mature than edge audio processing and distinct from the LLM-on-neuromorphic frontier below.

---

## 12. Large-Scale AI, Data Centers & Scientific Computing

### 12.1 Energy-Efficient LLM Inference 🔴🟡

- **Spiking / sparse LLMs on Intel Loihi 2:** Active research exploits activation sparsity, event-driven state updates, and training-free sparsification to mitigate the transformer memory wall on neuromorphic silicon.[^abreu2025]
- **Neuromorphic Masked Diffusion Language Models (N-MDLM):** Combines spike-induced sparsity with block/masked diffusion denoising rather than sequential autoregressive decoding to attack both compute and memory-bandwidth bottlenecks.[^nmdlm2026]

### 12.2 Sustainable AI Data Centers & Heterogeneous Orchestration 🔴

- Position papers and consortium roadmaps (e.g., BMBF / ScaDS.AI) investigate integrating neuromorphic accelerators alongside GPUs in green data centers to curb AI electricity, cooling-water, and embodied-carbon footprints.[^kudithipudi2025]
- Early enterprise workload-orchestration prototypes (e.g., IBM Spectrum Symphony demonstrations, March 2026) explore unified scheduling across heterogeneous QPU, neuromorphic, GPU, and CPU pools.

### 12.3 High-Performance Computing (HPC), DOE Roadmaps & High-Energy Physics 🟡🔴

- **U.S. DOE ASCR Science Roadmap:** The *2024 DOE Neuromorphic Computing for Science Workshop Report* (Sept 2024) and the May 2026 DOE review on neuromorphic ionic computing outline a national strategy targeting beyond-exascale scientific simulation and intelligent laboratory agents.[^doeafrl2024]
- **High-Energy Physics (CERN / HL-LHC) 🟡:**
  - *AIMC trigger benchmark (architectural clarification):* Mixed-precision **Analog In-Memory Computing (MP-AIMC)** running anomaly-detection ANNs reduced the simulated LHC trigger rate from **40 MHz down to <75 kHz** at up to 10x lower latency and 1,000x lower energy than conventional CPU/GPU baselines.[^aplml2023]
  - *True spiking collider filters:* ORNL's **Neuro-Spark** FPGA SNN performs sub-microsecond in-sensor smart-pixel filtering for the LHC (91% signal efficiency with half the parameters of an equivalent CNN), alongside CMS Phase-2 silicon-tracker SNNs for low-momentum track rejection, calorimeter edge readouts, and hybrid SNN-Transformer FPGA detectors (via HLS4ML).
- **Climate & weather modeling 🔴:** Early SNN research explores low-energy fractal/climate-pattern emulation and Sandia neuromorphic-inspired climate-simulation kernels. *(Note: breakthrough operational AI weather models such as Google NeuralGCM and Microsoft Aurora are standard deep-learning models, not neuromorphic.)*

---

## 13. Finance, Banking & Insurance (BFSI)

*(Evidence note: Commercial deployments in BFSI remain largely proposed or proprietary; however, peer-reviewed and open-access preprint activity in financial fraud detection has accelerated during 2025–2026.)*

### 13.1 Financial Fraud Detection 🟡

- **Explainable SNN fraud detection (CSNPC + RHOSS):** A Cortical Spiking Network with Population Coding paired with a Reinforcement-Guided Hyper-Heuristic Optimizer and spike-saliency XAI achieved **90.8% recall at a strict 5% false-positive rate** on the Bank Account Fraud (BAF) benchmark suite.[^nasif2025]
- **Governance-aware neuromorphic fraud architectures:** Emerging open-access frameworks (**AMK-HACE NeuroGov**) separate spiking inference layers from human-AI auditability and temporal governance controls (non-peer-reviewed preprint),[^dauda2026] alongside exploratory neuromorphic graph-analytics engines for synthetic-identity fraud.

### 13.2 Algorithmic Trading, Risk Assessment & Blockchain Consensus 🔴

- **High-frequency trading & risk modeling:** Proposed for sub-millisecond streaming order-book pattern recognition and lower-carbon ML inference in banking/insurance operations, though rigorous public hardware benchmarks remain scarce.
- **Neuromorphic blockchain consensus (PoSN):** Conceptual **Proof-of-Spiking-Neurons (PoSN)** mechanisms propose replacing energy-intensive Proof-of-Work mining with spiking neural dynamics for sustainable decentralized ledgers.[^posn2025]

---

## 14. Logistics, Supply Chain & Telecommunications

### 14.1 Logistics & Supply Chain 🔴🟡

- **Hub location & routing optimization (NeuHH):** A neuromorphic-inspired hyper-heuristic framework (**NeuHH**) targets the Capacitated Single-Allocation $p$-Hub Location Routing Problem (CSAp-HLRP) across **strategic supply-chain design, telecommunications backbones, and airline logistics**.[^mdpi2025neuhh]
- **Warehouse robotics & resilience modeling:** Warehouse picking and navigation overlap directly with Section 2, while agent-based supply-chain disruption simulation and EV-fleet routing remain largely conceptual.

### 14.2 Telecommunications (5G/6G & Optical Networks) 🔴🟡

- **Neuromorphic Wireless Cognition & N-ISAC:** Foundational theoretical and experimental frameworks propose end-to-end event-driven semantic wireless communications and **Neuromorphic Integrated Sensing and Communications (N-ISAC)**, directly transmitting sparse spike events from neuromorphic sensors over wireless channels for goal-oriented edge inference.[^chen2023nwc]
- **Asynchronous event-driven wireless sensor networks:** Hardware-validated asynchronous wireless architectures capture event-driven spike data from large populations of autonomous sensors without global clock synchronization.[^lee2024wsn]
- **Optical-electrical SNNs for 6G fiber backhaul (EU Project SpikeHERO):** Launched October 2025 under Fraunhofer IIS leadership, **SpikeHERO** develops hybrid optical-electrical SNN chips to monitor fiber channels and suppress signal distortion in real time, targeting a **3x bandwidth expansion (10 GHz to 30 GHz)** and cutting latency from **10 µs to <6 ns** while drastically slashing DSP power.[^eugrants2025]

---

## 15. Consumer Electronics, Wearables & IoT

- **Smart speakers, earbuds & hearables:** Always-on wake-word detection, VAD, open-set speaker ID (HyVox),[^addy2026] and real-time audio denoising (Intel N-DNS; Xylo; Pulsar; Akida; AML100).[^timcheck2023][^commercial2026]
- **Health wearables:** Event-driven ECG/PPG arrhythmia and apnea sensing (BioSpike-Net; OECT skin patches; Section 1.5).[^ding2026][^wang2023]
- **AR/VR smart glasses:** Sub-5 mW/eye binocular pupil tracking on Speck2f (Section 8.2)[^paredesvalles2025] and commercial Prophesee-Tobii event eye tracking (Section 24.3).[^commercial2026]
- **Smart home & IoT surveillance:** Always-on local anomaly detection (e.g., glass-break, motion, intrusion) without continuous video streaming or cloud round-trips.

---

## 16. Smart Cities & Infrastructure

- **24/7 event-based urban traffic monitoring (eTraM):** Peer-reviewed benchmarks using high-definition **Prophesee EVK4** event sensors demonstrate continuous vehicle, cyclist, and pedestrian monitoring under nighttime darkness, headlight glare, and rain,[^verma2024] complemented by edge Akida vehicle-tracking deployments.
- **City-scale mega-developments (evidence caveat):** Commercial market forecasts and edge-AI partner disclosures frequently highlight smart-city initiatives such as Saudi Arabia's **NEOM** and UAE urban infrastructure as projected demand catalysts for neuromorphic vision sensors and edge AI.[^market2026] However, independent smart-city reviews emphasize that publicly verifiable, peer-reviewed city-level outcome data remain fragmented and sparse (and claims of specific brain-model deployments such as "Spaun at NEOM" lack primary engineering verification).
- **Thermal & power-delivery infrastructure:** Scaling neuromorphic clusters into data centers or municipal edge hubs introduces non-trivial burst-power delivery and direct-to-chip liquid cooling considerations as rack densities grow.

---

## 17. Non-Cognitive Mathematical & Scientific Computing 🟡

*(A major post-2022 expansion proving neuromorphic hardware solves classical numerical and optimization problems, not just neural perception.)*[^aimone2022]

### 17.1 Partial Differential Equations (PDEs) & Physics Simulation 🟡

- **Sparse Finite Element Method (FEM) on Intel Loihi 2:** Sandia researchers Bradley Theilman and James Aimone mapped sparse finite-element mesh interactions onto cortical-inspired spiking populations on **Intel Loihi 2**, solving the Poisson PDE with comparable numerical accuracy and near-ideal parallel scaling,[^theilman2025] followed by investigations of intrinsic numerical fault tolerance (NICE 2026).
- **Spiking Neural Operators (SCNO / SPINONet):** Extending static FEM solvers to learned compositional PDE solving, **SCNO** (*Spiking Compositional Neural Operator*) composes libraries of spiking operator blocks targeting **nuclear PDE simulation**,[^scno2026] alongside **SPINONet** physics-informed spiking operator learning.

### 17.2 Combinatorial Optimization, QUBO & Physical Ising Annealers 🟡

- **Digital spiking solvers:** Solving Quadratic Unconstrained Binary Optimization (**QUBO**) on Intel Loihi 2,[^pierro2024] constraint-satisfaction problems on SpiNNaker,[^fonsecaguerra2017] and stochastic neuromorphic MAXCUT circuits.
- **Thermodynamic & device-intrinsic annealers:** Exploiting physical noise directly in memristor Hopfield networks,[^cai2020] ferroelectric compute-in-memory annealers,[^shi2024fe] and **Fowler-Nordheim neuromorphic Ising machines**[^chen2025ising] to execute stochastic optimization at thermodynamic cost.
- **Neuromorphic Quadratic Programming for MPC:** Solving convex quadratic programs on neuromorphic hardware for fast, low-power Model Predictive Control (MPC) in robotics.[^mangalore2024]

### 17.3 Graph Analytics & Random Walks 🟡

- Native sparse graph topologies on Loihi 2 and SpiNNaker2 clusters accelerate random walks, shortest-path search, and Monte Carlo sampling primitives.

---

## 18. Computational Neuroscience, Connectomics & Brain Simulation 🟢🟡

*(The founding scientific mission of large-scale neuromorphic engineering.)*

### 18.1 Whole-Connectome & Brain-Scale Simulation 🟡

- **Full *Drosophila* connectome on Loihi 2:** Mapping the complete **FlyWire fruit-fly connectome** onto 12 Intel Loihi 2 chips demonstrated sparse whole-brain simulation **>100x faster than conventional computing hardware**.
- **Billion-neuron research machines:** **Intel Hala Point** (1.15B neurons at Sandia), **Zhejiang University's Darwin Monkey / "Wukong"** (>2B neurons, ~100B synapses across 960 Darwin-III chips, Aug 2025),[^commercial2026] and multi-board **SpiNNaker2** clusters (Sandia NERL Braunfels, Jülich, UTSA THOR) enable multi-area cortical, hippocampal, and active-dendrite modeling at unprecedented speed and scale.

### 18.2 Accelerated Biological Plasticity Studies 🟢🟡

- **BrainScaleS-2 (Heidelberg / EBRAINS):** Mixed-signal analog wafer/chip architecture emulating multi-compartment biological neurons and STDP at **~1,000x biological real time**, compressing days of biological learning, sleep consolidation, and structural plasticity into seconds.

---

## 19. Energy Systems & Smart Grids 🟡

### 19.1 Decentralized Fault Protection for Renewable Microgrids 🟡

- **Communication-free DER protection:** High penetration of inverter-based Distributed Energy Resources (solar, wind, storage) produces bidirectional, low-magnitude fault currents that blind legacy relays. Directionally supervised SNN relays operating solely on local voltage/current measurements enable fast, communication-free microgrid fault protection.[^der2026]
- **Fast grid fault detection & allocation:** Bio-inspired neuromorphic + IoT controllers benchmarked on the IEEE 39-bus grid achieved **99.62% fault-detection accuracy in 8.17 ms** with 40% lower latency than deep reinforcement learning baselines (May 2026).

### 19.2 Grid Cyber-Physical Defense & Synchronization 🟡

- **False Data Injection (FDI) detection (SNNPG):** DOE-supported **SNNPG** (DOE ASCR CENATE) deploys temporal SNNs on embedded edge sensors to detect stealthy FDI cyberattacks across rural and distributed grid infrastructure.
- **Kuramoto synchronization & semantic microgrid comms:** Mapping synchronous-generator phase stability onto spiking oscillators enables sub-2 ms disturbance classification, paired with **neuromorphic event-driven semantic communication in microgrids**.

---

## 20. Hardware Security, Cryptography & Adversarial Edge Threats 🟡🔴

### 20.1 Neuromorphic Physical Unclonable Functions (PUFs) & TRNGs 🟡

- **Memristive / RRAM PUFs & TRNGs:** Intrinsic nanoscale conductance variability in RRAM crossbars (e.g., 16 Mb RRAM PUFs resilient to ML modeling attacks) and diffusive memristors (**true random number generators**)[^jiang2017] convert analog fabrication stochasticity into low-power cryptographic roots of trust.
- **Integrated photonic neuromorphic PUFs:** Silicon photonic neural accelerators exploit unavoidable waveguide process variation to act simultaneously as optical accelerators and physical-layer authentication PUFs (numerical cloning probability $\sim 10^{-15}$).

### 20.2 Neuromorphic-Specific Adversarial & Supply-Chain Threats 🔴🟡

As neuromorphic silicon enters edge and defense deployment, dedicated threat modeling has emerged:[^threats2026]

- **Energy-latency ("sponge") attacks:** Crafted event streams deliberately maximize internal spike rates to drain edge batteries and inflate latency without altering classification accuracy.
- **Hardware Trojans & Mimicry Attacks:** Supply-chain Trojans in eNVM accelerators can leak synaptic weights via transient power side-channels, input-gated SNN Trojan neurons activate on engineered spike sequences, and **Neuromorphic Mimicry Attacks (NMAs)** exploit chip non-determinism to cloak covert intrusions.[^threats2026]

---

## 21. Neuromorphic Photonics & Ultrafast Optical Signal Processing 🟡

Photonic neuromorphic architectures use light rather than electrons to achieve **sub-nanosecond latency**, **>30 GHz modulation bandwidth**, and **~10 fJ-scale nonlinear operations**.[^photonics2020]

- **Long-haul optical fiber nonlinearity compensation:** Silicon photonic neural networks equalize nonlinear Kerr/dispersion distortions directly in the optical domain without power-hungry O-E-O conversion,[^photonics2020] complemented by EU **SpikeHERO** optical-electrical SNN fiber chips (launched Oct 2025).[^eugrants2025]
- **Wideband RF photonics & optical networking:** Modulation-format recognition, optical packet-header recognition, optical CDMA interference removal, and microwave-photonic blind source separation,[^photonics2020] alongside 30 GHz RF-photonic processors.[^rfphotonic2024]

---

## 22. Geosciences, Civil Infrastructure & Ecological Conservation 🟡

### 22.1 Seismology & Geophysical Monitoring 🟡

- **Microseismic DAS detection & seismic denoising:** Directly trained SNNs classify microseismic events on Distributed Acoustic Sensing (DAS) fiber-optic streams at minimal edge power, while CNN-to-SNN conversion frameworks denoise seismic field waveforms (validated on Marmousi 2 and Sichuan Basin datasets, Jan 2025), supporting low-power induced-seismicity monitoring.

### 22.2 Civil Structural Health Monitoring (SHM) 🟡

- **Wireless bridge & building vibration nodes:** Battery-powered SHM sensor nodes running SNNs on Intel Loihi extract neural cepstral coefficients directly from operational vibrations to flag stiffness degradation without continuous waveform radio streaming.[^pmcshm2022][^fi2021shm]

### 22.3 Ecological & Biodiversity Monitoring 🟡

- **Event-camera insect monitoring traps:** Field-deployed DVS traps detect and classify flying insects at **>40x real time** (73–76% classification accuracy across 34,453 annotated appearances) with drastically lower storage and energy footprints than conventional camera traps.
- *(See also Section 3.2 for **BrainSat** orbital methane-plume detection.)*

---

## 23. Fundamental Physics Beyond Colliders: Radio Astronomy & Quantum Systems 🟡🔴

### 23.1 Radio Astronomy 🟡

- **Fast Radio Burst (FRB) detection:** *Spiking Neural Dedispersion (SND)* maps real-time millisecond radio-transient dedispersion pipelines onto Loihi 2 and SpiNNaker2 hardware.[^radioastro2026]
- **Radio Frequency Interference (RFI) mitigation:** Compact SNNs match large ANN baselines for real-time radio-telescope RFI flagging.[^radioastro2026]

### 23.2 Quantum Physics, Quantum Neuromorphics & Cryogenic Control 🔴🟡

- **Quantum many-body physics:** Analog in-memory computing architectures benchmarked for evaluating 2D quantum many-body ground states via neural-network wavefunctions.[^aplml2023]
- **Quantum neuromorphic & reservoir computing:** Hybrid quantum-neuromorphic architectures, including memory-augmented hybrid quantum reservoir computing, exploit quantum Hilbert-space dynamics for temporal signal processing.[^markovic2020][^ercim2026]
- **Cryogenic & superconducting spiking hardware:** Superconducting Josephson-junction and cryogenic spiking neurons are researched for ultra-low-dissipation control and readout directly inside dilution refrigerators alongside superconducting qubits.

---

## 24. Commercial High-Speed Imaging, Hearables & Assistive HCI 🟢🟡

### 24.1 Industrial Machine Vision, Sports Analytics & Computational Photography 🟢🟡

- **Commercial event cameras:** Stacked **Prophesee-Sony IMX636/IMX637** sensors ship in industrial camera lines (IDS Imaging uEye EVS, Lucid Vision Labs Triton) targeting high-speed vibration analysis, manufacturing metrology, and **sports performance motion capture** without motion blur.[^commercial2026]
- **Hybrid frame+event deblurring & 3D reconstruction:** Fusing event streams with RGB frames unlocks extreme motion deblurring, high-frame-rate interpolation, Event-NeRF, and Event 3D Gaussian Splatting (2025).

### 24.2 Always-On Hearables & Consumer Audio 🟢🟡

- Distinct from surgical cochlear implants (Section 1.4), **hearing aids, TWS earbuds, and headsets** leverage sub-milliwatt neuromorphic processors (**Innatera Pulsar**, **SynSense Xylo**, **BrainChip Akida**)[^commercial2026] and Loihi 2 denoising architectures (Intel N-DNS Challenge)[^timcheck2023][^shrestha2024] for all-day personalized speech enhancement and ambient awareness.

### 24.3 Smart Eyewear, Affective Computing & Assistive HCI 🟡

- **Commercial smart-glasses eye tracking:** Building on Speck2f wearable benchmarks (Section 8.2),[^paredesvalles2025] **Prophesee and Tobii** partnered (May 2025) to commercialize ultra-low-power event-based eye tracking for compact smart eyewear.[^commercial2026]
- **Microexpression & sign-language HCI:** Event cameras capture millisecond facial microexpressions missed by 30–60 fps video,[^adra2025] and Loihi SNNs have been demonstrated for low-power wearable **American Sign Language (ASL)** recognition.

---

## Boundary Sidebar: Synthetic Biological Intelligence (SBI) / Biohybrid Wetware 🔴

Commercial platforms interfacing **living neuronal cultures** (not 3D brain organoids) with silicon microelectrode arrays, such as **Cortical Labs' CL1** (launched March 2025, ~800,000 cultured neurons, evolving from *DishBrain*) and **FinalSpark's Neuroplatform**, represent an adjacent **biohybrid / wetware** computing paradigm explored for pharmaceutical screening, neurotoxicity assays, and closed-loop learning.[^commercial2026] While frequently grouped with neuromorphics in popular media, biohybrid wetware relies on living biological cells rather than engineered silicon, memristive, organic, or photonic substrates, and is intentionally tracked outside the core 24 silicon/physical neuromorphic verticals above.

---

## Summary Table: Maturity at a Glance (All 24 Verticals)

| # | Vertical | Most mature sub-applications | Earliest-stage sub-applications |
|---|---|---|---|
| 1 | **Medicine & Healthcare** | Retrospectively validated epilepsy/ECG SNNs (BioSpike-Net, DYNAP-SE HFO/chirp), OECT wearable prototypes | Implanted neuromorphic CL-DBS/seizure chips, psychiatric forecasting, drug-discovery simulation |
| 2 | **Robotics** | Loihi industrial arm force control (KUKA), 200 Hz Loihi drone flight | Large-scale autonomous swarm coordination |
| 3 | **Space & Aerospace** | Experimental ISS event-camera flight (**Falcon Neuro**, 2022–2024), ground SSA (**Astrosite**), SatCom R&D | Operational orbital debris constellations (**AstrAware**), deep-space rad-hard neuromorphic chips |
| 4 | **Automotive & AV** | Event-based DMS (EDDD), POLYN VibroSense in-tire engineering TPMS nodes (2026) | ISO 26262-certified primary autonomous driving control stacks |
| 5 | **Defense & Cybersecurity** | Network intrusion/anomaly prototypes (Cyber Microscope, Cyber-Neuro RT), video anomaly edge hybrids | 10,000+ agent swarm warfare, Neuromorphic Cyber-Twins |
| 6 | **Industrial & Manufacturing** | Vibration predictive maintenance (DYNAP-SE, Pulsar, AML100), nuclear ICS continual-learning SNNs (HAI) | Fully autonomous closed-loop smart-factory self-tuning |
| 7 | **Agriculture & Environment** | Electronic-nose crop/food-quality assessment | Production smart-farming sensor networks (explicitly early per field reviews) |
| 8 | **Novel & Event Sensing** | Commercial event cameras (IMX636/637, DVXplorer, Aeveon), Speck2f wearable pupil tracking | Polarimetric event sensing (PDAVIS), synthetic-biology hybrid olfaction |
| 9 | **Nuclear & Hazard Detection** | ORNL embedded gamma-ray SNNs, memristor LCA detectors | Wide-area urban/border autonomous radiological sensor grids |
| 10 | **Maritime & Underwater** | SpikeYOLO + EVK4 underwater detection (80% lower power) | Deep-sea bio-inspired multimodal AUV autonomy |
| 11 | **Audio, Speech & NLP** | Micropower KWS/VAD (Xylo, Pulsar, Akida), Loihi 2 audio denoising (N-DNS) | General spiking NLP (sentiment, reasoning, generation) |
| 12 | **Large-Scale AI & HPC** | LHC trigger benchmarks (MP-AIMC & ORNL Neuro-Spark FPGA SNN) | Neuromorphic LLM inference (Loihi 2, N-MDLM), green AI data-center integration, climate modeling |
| 13 | **Finance & BFSI** | Benchmarked explainable SNN fraud detection (CSNPC/RHOSS on BAF) | Live HFT deployment, PoSN blockchain consensus |
| 14 | **Logistics & Telecom** | NeuHH p-hub supply-chain routing, SpikeHERO optical-electrical SNNs, asynchronous event WSNs | Mainstream 6G semantic wireless infrastructure |
| 15 | **Consumer Electronics & IoT** | Commercial wake-word/audio/edge-anomaly silicon (Pulsar, Xylo, Akida, AML100) | Always-on multi-modal personal edge agents |
| 16 | **Smart Cities** | 24/7 event-based traffic monitoring (eTraM) | Verified city-scale neuromorphic cognitive deployments |
| 17 | **Non-Cognitive Math & Science** | Loihi 2 FEM/PDE solvers (*Nat. Mach. Intell.*, 2025), QUBO & Fowler-Nordheim Ising annealers | Multiphysics HPC replacement, compositional nuclear PDE foundation models (SCNO) |
| 18 | **Neuroscience & Connectomics** | BrainScaleS-2 accelerated plasticity (1,000x), *Drosophila* connectome on Loihi 2 | Whole-mammalian functional emulation (Hala Point, Darwin Monkey) |
| 19 | **Energy & Smart Grids** | IEEE 39-bus SNN fault relays, SNNPG FDI cyberattack detectors | Utility-certified field-deployed neuromorphic protection relays |
| 20 | **Hardware Security** | RRAM & silicon-photonic PUFs, diffusive-memristor TRNGs | Hardened edge defenses against sponge attacks & SNN Trojans |
| 21 | **Neuromorphic Photonics** | Lab fiber nonlinearity compensation, 30 GHz RF-photonic modulation classification | Commercial all-optical telecom transceivers |
| 22 | **Geosciences, SHM & Ecology** | Field DVS insect traps (>40x real time), Loihi SHM nodes, DAS seismic SNNs | Global autonomous geophysical/environmental neuromorphic arrays |
| 23 | **Radio Astronomy & Quantum** | SNN RFI/FRB pipelines (SND), 2D quantum many-body AIMC | Cryogenic superconducting neuromorphic qubit controllers |
| 24 | **High-Speed Imaging, Hearables & HCI** | Shipping Sony-Prophesee industrial/sports cameras, sub-mW hearable audio silicon | Commercial smart-eyewear eye tracking (Prophesee-Tobii), wearable ASL/microexpression HCI |

---

## Remaining Open Verification Queue (Next Research Sweep)

To reach a 100% primary-verified, open-licensed bibliography before moving this draft out of working-draft status, five narrow items remain queued for direct primary-DOI verification (or replacement with verified `CC BY 4.0` equivalents):

1. Triboelectric 64-sensor `t-SNN` and QB SoftHand proprioceptive SNN primary DOIs (Section 1.4).
2. Ambulatory ECG `2.4% FPR` and `91% SRNN-on-DYNAP` exact primary citation (Section 1.5, already complemented by `CC BY 4.0` BioSpike-Net and Wang et al. cv-OECT).
3. Starlink Constant-Turn EKF `<5 pixel` error primary academic paper (currently citing a secondary April 2026 technical write-up) and the unverified `1.7 Gbps to 16 Mbps / 1M debris` figure (Section 3.4).
4. Exact BrainChip Akida drowsiness paper (`92.01%`, `46.5 ms`, `16.2 mJ`) and the `"100% EDDD"` systematic review source (Section 4.1).
5. Confirming Gold Open Access `CC BY 4.0` status on the four IOP *Neuromorphic Computing and Engineering* papers, *APL Machine Learning* (2023), and *Int. J. Extrem. Manuf.* (2026) to promote them formally into verified open-license status.

## Explore Open Neuromorphic Resources

Use this applications map alongside our companion landscape article and community guides to explore the full stack:

- **[The Research Landscape of Neuromorphic Science](/blog/research-landscape-neuromorphic-science/):** Companion taxonomy map covering foundational disciplines, computational paradigms, and physical substrates.
- **[Neuromorphic Computing Guide](/neuromorphic-computing/):** Canonical overview comparing von Neumann, GPU, and neuromorphic architectures across the full stack.
- **[Neuromorphic Hardware Guide](/neuromorphic-computing/hardware/):** Compare specifications, publications, and availability across documented commercial and academic neuromorphic chips.
- **[Neuromorphic Software Guide](/neuromorphic-computing/software/):** Browse open-source SNN frameworks, simulators, compilers, event-based data tools, benchmarks, and FPGA implementations.
- **[Open Neuromorphic Initiatives](/neuromorphic-computing/initiatives/):** Explore active working groups, shared benchmarks, educational series, and community-led open research infrastructure.

## Development Note

This early v2.0 working draft was developed with support from AI tools for literature synthesis, structural organization, and open-license citation auditing as part of the Open Neuromorphic Content Taxonomy Initiative. Community review, primary-source verification, and domain-expert refinements are ongoing in **#taxonomy-dev** on the [Open Neuromorphic Discord](site-link:discord_invite).

## Selected References {#references}

*Access status and verified reuse licenses are listed individually for each reference below. Note that open-access availability does not automatically cover third-party figures or excerpts within an article; verify figure-level credit lines before reusing individual illustrations.*

[^kudithipudi2025]: Kudithipudi, D., Schuman, C., Vineyard, C. M., Aimone, J. B., Furber, S. et al. "Neuromorphic computing at scale." *Nature* 637, 801–812 (2025). [doi:10.1038/s41586-024-08253-8](https://doi.org/10.1038/s41586-024-08253-8) (open accepted manuscript: [NSF PAR](https://par.nsf.gov/biblio/10585263-neuromorphic-computing-scale)) | Access: Publisher Copyright (open accepted manuscript available).

[^pmc13714968]: "What is neuromorphic about neuromorphic computing?" *Frontiers / PMC* (PMC13714968, 2025/2026). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^muir2025]: Muir, D. R. & Sheik, S. "The road to commercial success for neuromorphic technologies." *Nature Communications* 16, 3586 (2025). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^davies2021]: Davies, M. et al. "Advancing neuromorphic computing with Loihi." *Proceedings of the IEEE* 109(5), 911–934 (2021). | Access: Publisher Copyright.

[^pedersen2024]: Pedersen, J. E., Abreu, S., Jobst, M., Lenz, G., Fra, V., Bauer, F. C., Muir, D. R. et al. "Neuromorphic intermediate representation: A unified instruction set for interoperable brain-inspired computing." *Nature Communications* 15(1), 8122 (2024). [doi:10.1038/s41467-024-52259-9](https://doi.org/10.1038/s41467-024-52259-9) (Zenodo: [doi:10.5281/zenodo.8105042](https://doi.org/10.5281/zenodo.8105042); Python library: MIT) | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^yik2025]: Yik, J. et al. "The NeuroBench framework for benchmarking neuromorphic computing algorithms and systems." *Nature Communications* 16(1), 1545 (2025). [doi:10.1038/s41467-025-56739-4](https://doi.org/10.1038/s41467-025-56739-4) | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^yang2023]: Yang, Y., Eshraghian, J. K., Truong, N. D., Nikpour, A. & Kavehei, O. *Neuromorphic Computing and Engineering* (2023). [doi:10.1088/2634-4386/acbab8](https://doi.org/10.1088/2634-4386/acbab8) | Access: Gold Open Access (verify individual CC BY 4.0 tag on IOPscience).

[^sharifshazileh2021]: Sharifshazileh, M., Burelo, K., Sarnthein, J. & Indiveri, G. "An electronic neuromorphic system for real-time detection of high frequency oscillations (HFO) in intracranial EEG." *Nature Communications* 12, 3095 (2021). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^davidhi2026]: Davidhi, F., Costa, F., Kiseleva, A., Sarnthein, J. et al. "Real-time chirp-based seizure detection in human iEEG with neuromorphic hardware." *Neuromorphic Computing and Engineering* (July 2026). | Access: Gold Open Access (verify individual CC BY 4.0 tag on IOPscience).

[^herbozo2025]: Herbozo Contreras, L., Kavehei, O. et al. "Towards Personalized Edge-AI for Medicine: Efficient Neuromorphic Frameworks for Seizure Detection and Prediction." *medRxiv* (Sept 2025 / Aug 2026; non-peer-reviewed preprint). [doi:10.1101/2025.09.22.25336341](https://doi.org/10.1101/2025.09.22.25336341) | Access: Open Preprint | License: Verify per-paper license.

[^dfg537857806]: DFG GEPRIS Project #537857806: *NESPreS: Neuromorphic Epileptic Seizure Prediction System* (University Medical Center Freiburg / BrainLinks-BrainTools, PI Prof. Dr. Andreas Schulze-Bonhage & PD Dr.-Ing. Matthias Dümpelmann). | Source Type: Research Grant Record.

[^chiappalone2022]: Chiappalone, M. et al. (2022) on closed-loop neurostimulation and motor neuroprosthetics; alongside RWTH neuromorphic neurotechnologies review (Nov 2026) and MDPI *Robotics* Special Issue on AI for Robotic Exoskeletons and Prostheses. | Access: Verify individual open-license status.

[^shi2022]: Shi, Y., Ananthakrishnan, A., Oh, S., Liu, X., Hota, G., Cauwenberghs, G. & Kuzum, D. "A Neuromorphic Brain Interface Based on RRAM Crossbar Arrays for High Throughput Real-Time Spike Sorting." *IEEE Transactions on Electron Devices* 69(4), 2137–2144 (2022). [doi:10.1109/TED.2021.3131116](https://doi.org/10.1109/TED.2021.3131116) (NIHPA manuscript: PMC10168101) | Access: Publisher Copyright (open author manuscript available).

[^akhoundi2025]: Akhoundi et al. (2025), 40 nm CMOS compressive wired-OR spike-sorting across 1,024 channels; alongside **NeuSort** Hebbian-learning adaptive neuromorphic spike sorting (*arXiv*). | Access: Verify per-paper license.

[^pmc7614138]: Near-sensor Send-on-Delta peripheral-nerve implant telemetry compression (PMC7614138). | Access: Open Manuscript (verify individual PMC journal CC-BY vs. CC-BY-NC tag).

[^dethier2013]: Dethier, J. et al. "Design and validation of a real-time spiking-neural-network decoder for brain-machine interfaces." *Journal of Neural Engineering* 10, 036008 (2013). | Access: Publisher Copyright.

[^boi2016]: Boi, F. et al. "A bidirectional brain-machine interface featuring a neuromorphic hardware decoder." *Frontiers in Neuroscience* 10, 563 (2016). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^osborn2018]: Osborn, L. E., Dragomir, A., Betthauser, J. L., Hunt, C. L., Nguyen, H. H., Kaliki, R. R. & Thakor, N. V. "Prosthesis with neuromorphic multilayered e-dermis perceives touch and pain." *Science Robotics* 3(19), eaat3818 (2018). | Access: Publisher Copyright.

[^yoon2018]: Yoon, J. H. et al. "An artificial nociceptor based on a diffusive memristor." *Nature Communications* 9(1), 417 (2018). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^zhang2020]: Zhang, X. et al. "An artificial spiking afferent nerve based on Mott memristors for neurorobotics." *Nature Communications* 11(1), 51 (2020). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^pmc12166701]: "Neuromorphic chips for biomedical engineering" (PMC12166701). | Access: Open Manuscript (verify individual PMC journal CC-BY vs. CC-BY-NC tag).

[^fnins2022cochlea]: Binaural auditory processing with cochlear implants. *Frontiers in Neuroscience* 16, 1021541 (2022). [doi:10.3389/fnins.2022.1021541](https://doi.org/10.3389/fnins.2022.1021541) | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^park2020]: Park, J. H., Tan, J. S. Y., Wu, H., Dong, Y. & Yoo, J. "1225-channel neuromorphic retinal-prosthesis SoC with localized temperature-regulation." *IEEE Transactions on Biomedical Circuits and Systems* 14, 1230–1240 (2020). | Access: Publisher Copyright.

[^ding2026]: Ding, C. & Tian, J. "Neuromorphic Cardiac Sensing: A Bio-Inspired Spiking Neural Network with Sensory-Adaptive Encoding for Energy-Efficient Arrhythmia Detection from ECG and PPG Signals" (BioSpike-Net). *Biomimetics* (MDPI) 11, 543 (Aug 2026; PMC13509974). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^wang2023]: Wang, S., Chen, X., Zhao, C., Kong, Y., Lin, B., Wu, Y., Bi, Z., Xuan, Z., Li, T., Li, Y., Zhang, W., Ma, E., Wang, Z. & Ma, W. "An organic electrochemical transistor for multi-modal sensing, memory and processing" (156x5 cv-OECT). *Nature Electronics* 6(4), 281–291 (2023). [doi:10.1038/s41928-023-00950-y](https://doi.org/10.1038/s41928-023-00950-y) | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^fu2026]: Fu, T. et al. "Stretchable neuromorphic electronics for future human-integrated intelligence." *International Journal of Extreme Manufacturing* 8, 042001 (2026). | Access: Verify Gold Open Access CC BY status.

[^mdpi2026cardiac]: "Neuromorphic Computing for Long-Term Cardiac Health: A Review of Spiking Neural Networks in Low-Power Wearable Electronics." *MDPI* (March 12, 2026). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^mdpi2026biomed]: "Nanoscale Switching Materials for Biomedical Neuromorphic Computing." *MDPI* (Dec 28, 2026). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^mdpi2025neuroimaging]: "Spiking Neural Networks for Multimodal Neuroimaging: A Comprehensive Review of Current Trends and the NeuCube Brain-Inspired Architecture." *MDPI* (June 9, 2025). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^parnas2024]: Parnas, M. et al. Honeybee olfactory circuitry for lung cancer biomarkers. *Biosensors and Bioelectronics* 261 (2024). | Access: Publisher Copyright.

[^bartolozzi2022]: Bartolozzi, C., Indiveri, G. & Donati, E. "Embodied neuromorphic intelligence." *Nature Communications* 13, 1024 (2022). [doi:10.1038/s41467-022-28487-2](https://doi.org/10.1038/s41467-022-28487-2) | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^amaya2024]: Amaya, C., Eames, Palinauskas, Perzylo, Sandamirskaya, Y. & von Arnim, A. "Neuromorphic force-control in an industrial task." *IEEE/RSJ IROS* (2024). | Access: Publisher Copyright.

[^dewolf2020]: DeWolf, T., Jaworski, P. & Eliasmith, C. "Nengo and low-power AI hardware for robust, embedded neurorobotics." *Frontiers in Neurorobotics* 14, 568359 (2020). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^youssef2020]: Youssef, I. et al. Visually guided robotic lamprey with event camera. *IEEE Robotics and Automation Letters* (2020). [doi:10.1109/LRA.2020.2972839](https://doi.org/10.1109/LRA.2020.2972839) | Access: Publisher Copyright.

[^garciasebastian2022]: García-Sebastián, L. M. et al. "Neuromorphic Signal Filter for Robot Sensoring." *Frontiers in Neurorobotics* 16, 911469 (2022). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^paredesvalles2024]: Paredes-Vallés, F., Hagenaars, J. J., Dupeyroux, J. D., Stroobants, S., Xu, Y. & de Croon, G. C. H. E. "Fully neuromorphic vision and control for autonomous drone flight." *Science Robotics* 9, eadi0591 (2024). | Access: Publisher Copyright.

[^dupeyroux2021]: Dupeyroux, J. et al. Optic-flow MAV landing on Loihi. *IEEE ICRA* (2021). | Access: Publisher Copyright.

[^salt2017]: Salt, L., Indiveri, G. & Sandamirskaya, Y. Locust LGMD UAV obstacle avoidance. *IEEE ISCAS* (2017). | Access: Publisher Copyright.

[^hopkins2026]: Hopkins, A., Patil, C., Di Caterina, G. & Perry, R. "Energy efficient neuromorphic sensing and computation for underwater object detection" (SpikeYOLO + EVK4). *SPIE* (Sept 16, 2026). | Access: Publisher Copyright.

[^doeafrl2024]: U.S. DOE ASCR, *2024 Neuromorphic Computing for Science Workshop Report* (Sept 2024; Adam, Kenyon, Potok, Pino); DOE review on neuromorphic ionic computing (May 2026; Aluru, Darling, Elam); & U.S. Air Force Research Laboratory (AFRL) *Neuromorphic Computing for Space* technical factsheet (NICS+ / FalconSAT-X ANTE). | Access: Open Access | License: U.S. Government Work / Public Domain (verify individual contractor clauses).

[^eappen2025]: Eappen, G., Skatchkovsky, N., Ortiz, F. et al. "Neuromorphic Models for Energy-Efficient Onboard Interference Detection in Satellite Systems." *IEEE Transactions on Aerospace and Electronic Systems* (Dec 2025). [doi:10.1109/TAES.2025.3608092](https://doi.org/10.1109/TAES.2025.3608092) | Access: Publisher Copyright.

[^mcharg2022]: McHarg, M. G. et al. "Falcon Neuro: an event-based sensor on the International Space Station." *Optical Engineering* (SPIE) 61(8), 085105 (2022). | Access: Publisher Copyright.

[^usafa2024]: USAFA & Western Sydney University. "Falcon Neuro space-based observations of lightning using event-based sensors." *Frontiers* (Sept 2024). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^cohen2019]: Cohen, G., Afshar, S., Morreale, B., Bessell, T., Wabnitz, A., Rutten, M. & van Schaik, A. "Event-based sensing for Space Situational Awareness." *Journal of the Astronautical Sciences* 66, 125–141 (2019). [doi:10.1007/s40295-018-00140-5](https://doi.org/10.1007/s40295-018-00140-5) | Access: Publisher Copyright.

[^afshar2019]: Afshar, S., Nicholson, A. P., van Schaik, A. & Cohen, G. "Event-based Object Detection and Tracking for Space Situational Awareness." *arXiv:1911.08730* (2019). [arXiv:1911.08730](https://arxiv.org/abs/1911.08730) | Access: Open Preprint | License: Verify per-paper license.

[^eugrants2025]: European space and telecom programs: EU EIC Pathfinder Grant 101221404 (*AstrAware*, Politecnico di Milano / Arcsec); EU Horizon / Fraunhofer IIS (*Project SpikeHERO*, launched Oct 1, 2025); & ESA RNC (*Neuro SatCom*, Ortiz et al., ICSSC 2022). | Source Type: Funded Program / Grant Record.

[^chen2020eddd]: Chen, G., Hong, L., Dong, J., Liu, P., Conradt, J. & Knoll, A. "EDDD: Event-Based Drowsiness Driving Detection Through Facial Motion Analysis With Neuromorphic Vision Sensor." *IEEE Sensors Journal* (2020). [doi:10.1109/JSEN.2020.2973049](https://doi.org/10.1109/JSEN.2020.2973049) | Access: Publisher Copyright.

[^shariff2024]: Shariff, W. et al. "Spiking-DD: Neuromorphic Event Camera based Driver Distraction Detection with Spiking Neural Network." *arXiv:2407.20633* (2024). [arXiv:2407.20633](https://arxiv.org/abs/2407.20633) | Access: Open Preprint | License: Verify per-paper license.

[^lopezrandulfe2021]: López-Randulfe, J. et al. "Spiking Neural Network for Fourier Transform and Object Detection for Automotive Radar." *Frontiers in Neurorobotics* 15, 688344 (2021). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^viale2021]: Viale, A. et al. "CarSNN" (*IJCNN 2021*) & "LaneSNNs" (*IEEE/RSJ IROS 2022*). | Access: Publisher Copyright.

[^chen2020spm]: Chen, G. et al. *IEEE Signal Processing Magazine* ([doi:10.1109/MSP.2020.2985815](https://doi.org/10.1109/MSP.2020.2985815)); *IEEE TIFS* (NeuroAED, [doi:10.1109/TIFS.2020.3023791](https://doi.org/10.1109/TIFS.2020.3023791)); & *IEEE Sensors Journal* (VLP, [doi:10.1109/JSEN.2020.2990752](https://doi.org/10.1109/JSEN.2020.2990752)) (2020–2021). | Access: Publisher Copyright.

[^cyberneuro2022]: Cyber-Neuro RT (*Procedia Computer Science* 213, 536–545, 2022) & Zahm, W., Nishibuchi, G., Chelian, S. & Vasan, S. (*ACM ICONS 2023*); alongside Quantum Ventura / CSIAC Journal evaluations. | Access: Publisher Copyright (Procedia CS typically CC BY-NC-ND).

[^navysbir2026]: U.S. Navy SBIR `DON27BZ02-NV009` (Nov 2026): *MINSC* (Multispectral Integrated Neuromorphic Sensing and Communications). | Source Type: Government Solicitation.

[^rfphotonic2024]: "RF-Photonic Deep Learning Processor with Shannon-Limited Data Movement." *arXiv* (June 2024); alongside UGA Lightwave Neuromorphic Signal Processing. | Access: Open Preprint | License: Verify per-paper license.

[^vasilache2025]: Vasilache, A., Nitzsche, S., Kneidl, C. & Becker, J. "Spiking Neural Networks for Low-Power Vibration-Based Predictive Maintenance." *arXiv* (2025/2026). | Access: Open Preprint | License: Verify per-paper license.

[^dennler2021]: Dennler, N., Indiveri, G. et al. Online vibration anomaly detection on DYNAP-SE. *IEEE AICAS* (2021). | Access: Publisher Copyright.

[^roy2026]: Roy, S., Talukder, S. & Alam, S. B. "Neuromorphic Continual Learning for Sequential Deployment of Nuclear Plant Monitoring Systems." *arXiv:2604.18611* (April 2026; submitted to ACM ICONS 2026). [arXiv:2604.18611](https://arxiv.org/abs/2604.18611) | Access: Open Preprint | License: Verify per-paper license.

[^lu2024]: Lu, S. & Xiao, X. "Neuromorphic Computing for Smart Agriculture." *Agriculture* (MDPI) 14(11), 1977 (Nov 2024). [doi:10.3390/agriculture14111977](https://doi.org/10.3390/agriculture14111977) | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^mdpi2026ag5]: "Agriculture 5.0: A Comprehensive Review of Enabling Technologies." *MDPI* (Dec 7, 2026). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^tayarani2021]: Tayarani-Najaran, M.-H. & Schmuker, M. "Event-based sensing and signal processing in the visual, auditory, and olfactory domain: A review." *Frontiers in Neural Circuits* 15, 610446 (2021). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^gallego2022]: Gallego, G. et al. "Event-Based Vision: A Survey." *IEEE Transactions on Pattern Analysis and Machine Intelligence* 44(1), 154–180 (2022). [doi:10.1109/TPAMI.2020.3008413](https://doi.org/10.1109/TPAMI.2020.3008413) (open preprint: [arXiv:1904.08405](https://arxiv.org/abs/1904.08405)) | Access: Publisher Copyright (open archival copy available).

[^adra2025]: Adra, M., Melcarne, S., Mirabet-Herranz, N. & Dugelay, J.-L. "Event-based Solutions for Human-centered Applications: A Comprehensive Review." *arXiv:2502.18490* (2025). [arXiv:2502.18490](https://arxiv.org/abs/2502.18490) | Access: Open Preprint | License: Verify per-paper license.

[^paredesvalles2025]: Paredes-Vallés, F., Miyatani, Y. & Scheper, K. Y. W. "Realizing Fully-Integrated, Low-Power, Event-Based Pupil Tracking with Neuromorphic Hardware." *arXiv:2511.20175* (Nov 2025). [arXiv:2511.20175](https://arxiv.org/abs/2511.20175) | Access: Open Preprint | License: Verify per-paper license.

[^imam2020]: Imam, N. & Cleland, T. A. "Rapid online learning and robust recall in a neuromorphic olfactory circuit." *Nature Machine Intelligence* 2(3), 181–191 (2020). | Access: Publisher Copyright.

[^olfaction2024]: "Efficient Hybrid Neuromorphic-Bayesian Model for Olfaction Sensing: Detection and Classification." *arXiv* (June 2024). | Access: Open Preprint | License: Verify per-paper license.

[^pmcrad2024]: "Energy-Efficient Neuromorphic Architectures for Nuclear Radiation Detection." *PMC* (March 2024). | Access: Open Manuscript (verify individual PMC journal CC-BY vs. CC-BY-NC tag).

[^ghawaly2023]: Ghawaly, J., Young, A., Nicholson, A., Schuman, C. et al. Neuromorphic radiation anomaly detection. *ACM ICONS 2023* & *IEEE Transactions on Nuclear Science* (Jan 2026). | Access: Publisher Copyright.

[^scno2026]: "SCNO: Spiking Compositional Neural Operator — Towards a Neuromorphic Foundation Model for Nuclear PDE Solving." *arXiv* (April 2026). | Access: Open Preprint | License: Verify per-paper license.

[^addy2026]: Addy, S., Calle Ortiz, E., Shenoy, P. & Nguyen, P. "HyVox: Rethinking Low-Power Voice Intelligence towards Neuromorphic-von Neumann Edge Computing." *arXiv* (Nov 2026). | Access: Open Preprint | License: Verify per-paper license.

[^timcheck2023]: Timcheck, J. et al. "The Intel Neuromorphic DNS Challenge." *Neuromorphic Computing and Engineering* 3(3), 034005 (2023). | Access: Gold Open Access (verify individual CC BY 4.0 tag on IOPscience).

[^shrestha2024]: Shrestha, S. B., Timcheck, J. et al. "Efficient video and audio processing with Loihi 2." *IEEE ICASSP* (2024). | Access: Publisher Copyright.

[^abreu2025]: Abreu, S., Shrestha, S. B., Zhu, R.-J. & Eshraghian, J. "Neuromorphic Principles for Efficient Large Language Models on Intel Loihi 2." *ICLR 2025 SCOPE Workshop* (2025). | Access: Open Preprint | License: Verify per-paper license.

[^nmdlm2026]: "Neuromorphic Diffusion Language Models" (N-MDLM). *arXiv:2607.24841* (July 2026). [arXiv:2607.24841](https://arxiv.org/abs/2607.24841) | Access: Open Preprint | License: Verify per-paper license.

[^aplml2023]: Benchmarking MP-AIMC for LHC anomaly detection and 2D quantum many-body ground states. *APL Machine Learning* (Feb 2023). | Access: Verify AIP Gold Open Access CC BY status.

[^nasif2025]: Nasif, S. M., Jahin, M. A. & Mridha, M. F. "Reinforcement-Guided Hyper-Heuristic Hyperparameter Optimization for Fair and Explainable Spiking Neural Network-Based Financial Fraud Detection." *arXiv* (2025/2026). | Access: Open Preprint | License: Verify per-paper license.

[^dauda2026]: Dauda, M. "Governance-Aware Neuromorphic AI for Financial Fraud Detection Using AMK–HACE NeuroGov." *Preprints.org* (Dec 9, 2026; non-peer-reviewed preprint). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^posn2025]: "Proof-of-Spiking-Neurons (PoSN): Neuromorphic Consensus for Next-Generation Blockchains." *arXiv* (Nov 2025). | Access: Open Preprint | License: Verify per-paper license.

[^mdpi2025neuhh]: "NeuHH: A Neuromorphic-Inspired Hyper-Heuristic Framework for Solving the Capacitated Single-Allocation p-Hub Location Routing Problem." *MDPI* (June 17, 2025). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^chen2023nwc]: Chen, J., Skatchkovsky, N. & Simeone, O. "Neuromorphic Wireless Cognition" (*IEEE TCCN* 9(2), 252–265, 2023) & "Neuromorphic Integrated Sensing and Communications" (*IEEE WCL* 12(3), 476–480, 2023). | Access: Publisher Copyright.

[^lee2024wsn]: Lee, J. et al. "An asynchronous wireless network for capturing event-driven data from large populations of autonomous sensors." *Nature Electronics* 7, 313–324 (May 2024). | Access: Publisher Copyright.

[^verma2024]: Verma et al. "eTraM: Event-based Traffic Monitoring." *CVPR* (2024). | Access: Publisher Copyright.

[^aimone2022]: Aimone, J. B. et al. "A review of non-cognitive applications for neuromorphic computing." *Neuromorphic Computing and Engineering* 2(3), 032003 (2022). | Access: Gold Open Access (verify individual CC BY 4.0 tag on IOPscience).

[^theilman2025]: Theilman, B. H. & Aimone, J. B. "Solving sparse finite element problems on neuromorphic hardware." *Nature Machine Intelligence* 7(11), 1845–1857 (Nov 2025). [doi:10.1038/s42256-025-01143-2](https://doi.org/10.1038/s42256-025-01143-2) (preprint: [arXiv:2501.10526](https://arxiv.org/abs/2501.10526)) | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^pierro2024]: Pierro, A. et al. Solving QUBO on Intel Loihi 2. *arXiv:2408.03076* (2024). [arXiv:2408.03076](https://arxiv.org/abs/2408.03076) | Access: Open Preprint | License: Verify per-paper license.

[^fonsecaguerra2017]: Fonseca Guerra, G. A. & Furber, S. B. "Using stochastic spiking neural networks on SpiNNaker to solve constraint satisfaction problems." *Frontiers in Neuroscience* 11, 714 (2017). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^cai2020]: Cai, F. et al. Memristor Hopfield combinatorial optimization. *Nature Electronics* (2020). | Access: Publisher Copyright.

[^shi2024fe]: Shi et al. Ferroelectric compute-in-memory annealer. *Nature Communications* (2024). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^chen2025ising]: Chen et al. "ON-OFF neuromorphic Ising machines using Fowler-Nordheim annealers." *Nature Communications* 16, 3086 (2025). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^mangalore2024]: Mangalore et al. Neuromorphic quadratic programming for MPC. *IEEE Robotics & Automation Magazine* (2024). | Access: Publisher Copyright.

[^der2026]: Directionally Supervised Neuromorphic Protection for DER Microgrids. *arXiv* (Nov 2026). | Access: Open Preprint | License: Verify per-paper license.

[^jiang2017]: Jiang, H. et al. "A novel true random number generator based on a stochastic diffusive memristor." *Nature Communications* 8(1), 882 (2017). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^threats2026]: "Emerging Threats and Countermeasures in Neuromorphic Systems: A Survey" & "Neuromorphic Mimicry Attacks." *arXiv* (Jan 2026). | Access: Open Preprint | License: Verify per-paper license.

[^photonics2020]: Prucnal, P. R. & Shastri, B. J. (2017); Huang, C. et al. (*OFC 2020*); & Ma et al. (*Optics Letters*, 2020) on neuromorphic photonics for fiber nonlinearity compensation and blind source separation. | Access: Publisher Copyright.

[^pmcshm2022]: Loihi structural health monitoring sensor nodes. *PMC* (Nov 2022). | Access: Open Manuscript (verify individual PMC journal CC-BY vs. CC-BY-NC tag).

[^fi2021shm]: Near-sensor SNN structural health monitoring. *Future Internet* (2021). [doi:10.3390/fi13080219](https://doi.org/10.3390/fi13080219) | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^radioastro2026]: "Spiking Neural Dedispersion (SND)" (*arXiv*, June 2026) & SNN RFI mitigation (*arXiv*, Oct 2025). | Access: Open Preprint | License: Verify per-paper license.

[^markovic2020]: Marković, D. & Grollier, J. "Quantum neuromorphic computing." *Applied Physics Letters* 117, 150501 (2020). [doi:10.1063/5.0020014](https://doi.org/10.1063/5.0020014) (open preprint: [arXiv:2006.15111](https://arxiv.org/abs/2006.15111)) | Access: Publisher Copyright (open preprint available).

[^ercim2026]: "Quantum Neuromorphic Computing." *ERCIM News* (Sept 24, 2026), summarizing Settino et al. (*Phys. Rev. Applied*, 2025). | Access: Open Access | License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[^commercial2026]: Commercial hardware & platform disclosures (2025–2026): POLYN Technology *VibroSense TMS* (GlobalFoundries tapeout April 2026; TPMS engineering samples Sept 2026); Innatera *Pulsar* (DigiKey Developer Program Nov 2026); BrainChip *Akida AKD1500* (UTSA NSCC 120 W to 9 W benchmark; DMS/hearables briefs); Prophesee-Sony IMX636/IMX637 & Tobii smart-eyewear partnership (May 2025); SynSense *Aeveon* (2026); Zhejiang University *Darwin Monkey* (Aug 2025); Cortical Labs *CL1* (March 2025). | Source Type: Vendor / Industry Disclosure.

[^market2026]: Secondary market & technical commentary: *Neuromorphic Computing & Sensing Market Report 2026–2036*; DataIntelo *Neuromorphic Vision Sensor Market Report 2025–2034*; & NeuromorphicCore.ai Starlink EKF tracker summary (April 2026). | Source Type: Market / Secondary Commentary (corroborate with primary peer-reviewed sources).
