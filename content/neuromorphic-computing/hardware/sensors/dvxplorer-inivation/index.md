---
title: "DVXplorer - iniVation"
product_name: "iniVation DVXplorer"
description: "iniVation DVXplorer event camera specs: 640x480 VGA resolution, 9 um pixel pitch, 110 dB dynamic range, up to 165 Meps, based on Samsung DVS silicon."
summary: "The DVXplorer is a VGA-resolution (640x480) pure event camera from iniVation built around Samsung's stacked DVS sensor silicon, supporting up to 165 Meps event throughput and compact Lite, Mini, and Micro variants."
image: "dvxplorer.webp"
draft: false
org_slug: "inivation"
software_tags:
  - "neuromorphic-drivers"
  - "faery"
  - "aestream"
  - "aedat"
  - "tonic"
development_note: "AI-assisted draft compiled from iniVation public documentation and PR #503 assets; pending domain review by Alexandre Marcireau."

organization:
  product_page_link: "https://inivation.com/"

product:
  announced_date: "2020-01-01"
  release_date: "2020-01-01"
  release_year: 2020
  availability: "commercial"
  availability_note: "Commercial event camera family from iniVation (acquired by SynSense in 2024)"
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
    retired: false
  interfaces: "USB 3.0 Type-C"
  output_format: "AEDAT 4.0"
  software: "DV, dv-processing, libcaer, neuromorphic-drivers"
  applications: "Robotics, high-speed tracking, autonomous drones, industrial inspection, computer vision research"
  resolution: "640 × 480 (VGA)"
  pixel_size: "9 µm"
  dynamic_range: "110 dB (typical)"
  max_event_rate: "165 Meps"
---

## Overview

The **DVXplorer** is a VGA-resolution (640 × 480) pure event camera line from iniVation (acquired by SynSense in 2024), built around stacked back-illuminated DVS sensor silicon supplied by Samsung Electronics. Unlike the hybrid [DAVIS346](/neuromorphic-computing/hardware/sensors/davis346-inivation/), DVXplorer omits APS frames to prioritize higher event-only spatial resolution, higher peak event rate (up to 165 Meps), and smaller pixel pitch (9 µm).

For general operating principles, see the [Event Cameras Guide](/neuromorphic-computing/hardware/sensors/event-cameras/).

## Family Variants

The DVXplorer architecture spans multiple enclosure and resolution configurations targeting lab prototyping, drones, and embedded vision:

| Variant | Resolution | Notes |
| --- | --- | --- |
| **DVXplorer** | 640 × 480 (VGA) | Standard industrial/research USB 3.0 housing with IMU and sync ports |
| **DVXplorer Lite** | 320 × 240 (QVGA) | Lower-resolution binned readout variant of the DVXplorer platform |
| **DVXplorer Mini** | 640 × 480 (VGA) | Compact, lightweight form factor for drones and mobile robotics |
| **DVXplorer Micro** | 640 × 480 (VGA) | Ultra-compact board-level / miniature housing |

## Software and Tools

- **[neuromorphic-drivers](/neuromorphic-computing/software/data-tools/neuromorphic-drivers/):** Cross-platform open-source Python and Rust drivers without vendor SDK dependencies.
- **[Faery](/neuromorphic-computing/software/data-tools/faery/) & [AEStream](/neuromorphic-computing/software/data-tools/aestream/):** Open-source real-time streaming and processing tools.
- **[AEDAT](/neuromorphic-computing/software/data-tools/aedat/) & [Tonic](/neuromorphic-computing/software/data-tools/tonic/):** Recording format decoders and dataset loaders.
- **DV / dv-processing:** iniVation's native software framework.
