---
title: "DVS128 - Institute of Neuroinformatics"
product_name: "DVS128"
description: "DVS128 historical event camera specs: 128x128 asynchronous temporal contrast sensor, 40 um pixel pitch, 120 dB dynamic range, and 15 us latency."
summary: "The DVS128 was the first commercially available event camera (Dynamic Vision Sensor), originating from the Institute of Neuroinformatics (UZH and ETH Zurich). It combines a 128x128 asynchronous pixel array with >120 dB dynamic range and 15 us latency."
image: "dvs128.webp"
draft: false
org_slug: "institute-of-neuroinformatics"
software_tags:
  - "neuromorphic-drivers"
  - "aedat"
  - "tonic"
development_note: "AI-assisted draft compiled from published IEEE JSSC specifications and PR #503 assets; pending domain review by Alexandre Marcireau."

organization:
  product_page_link: "https://inivation.com/"

product:
  announced_date: "2008-02-01"
  release_date: "2008-02-01"
  release_year: 2008
  availability: "discontinued"
  availability_note: "Historical commercial event camera (superseded by DAVIS and DVXplorer lines)"
  openness: "proprietary"
  open_hardware: false
  license: "Proprietary"
  realization: "sensor-module"
  hardware_class: "sensor"
  sensor_modality: "vision"
  sensor_type: "Event Camera (DVS)"
  chip_type: "Mixed-signal"
  status:
    announced: true
    released: true
    retired: true
  interfaces: "USB 2.0 (AER)"
  output_format: "AEDAT"
  software: "jAER, libcaer, neuromorphic-drivers"
  applications: "Academic research, high-speed tracking, robotics, early neuromorphic vision benchmarks"
  power: "~23 mW (sensor chip)"
  resolution: "128 × 128"
  pixel_size: "40 µm"
  dynamic_range: "120 dB"
  latency: "15 µs (bright illumination)"
  min_illumination: "0.1 lux (scene illumination)"
---

## Overview

The **DVS128** is widely recognized as the first commercially distributed Dynamic Vision Sensor (event camera), developed by researchers at the Institute of Neuroinformatics (University of Zurich and ETH Zurich) and later distributed by iniLabs (subsequently renamed iniVation).[^lichtsteiner2008] It established the standard Address-Event Representation (AER) change-detection paradigm used across modern event-based vision systems.

For background on how contrast-detection pixels work, see the [Event Cameras Guide](/neuromorphic-computing/hardware/sensors/event-cameras/).

## Architecture & Significance

Fabricated in a 0.35 µm standard CMOS process, each 40 × 40 µm pixel integrates a logarithmic photoreceptor, a differencing amplifier, and two comparators that emit asynchronous ON or OFF events whenever local relative intensity crosses a threshold. The DVS128 demonstrated that continuous-time, frame-free vision could achieve 120 dB dynamic range and 15 µs response latency at roughly 23 mW chip power.[^lichtsteiner2008]

Although discontinued and superseded by higher-resolution sensors (such as [DAVIS240](/neuromorphic-computing/hardware/sensors/davis240-inivation/), [DAVIS346](/neuromorphic-computing/hardware/sensors/davis346-inivation/), and [DVXplorer](/neuromorphic-computing/hardware/sensors/dvxplorer-inivation/)), the DVS128 remains central to foundational neuromorphic vision datasets, including the IBM DVS128 Gesture benchmark.

## Software and Tools

- **[AEDAT](/neuromorphic-computing/software/data-tools/aedat/):** Legacy and modern event recording format decoders.
- **[Tonic](/neuromorphic-computing/software/data-tools/tonic/):** Python dataset loader including DVS128 Gesture.
- **[neuromorphic-drivers](/neuromorphic-computing/software/data-tools/neuromorphic-drivers/):** Cross-platform open-source Python and Rust drivers for USB event cameras.

## Selected References

[^lichtsteiner2008]: Lichtsteiner, P., Posch, C., & Delbruck, T. (2008). A 128×128 120 dB 15 μs Latency Asynchronous Temporal Contrast Vision Sensor. *IEEE Journal of Solid-State Circuits*, 43(2), 566–576. https://doi.org/10.1109/JSSC.2007.914337
