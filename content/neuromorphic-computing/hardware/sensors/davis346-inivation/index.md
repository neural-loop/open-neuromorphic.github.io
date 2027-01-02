---
title: "DAVIS346 - iniVation"
product_name: "iniVation DAVIS346"
description: "iniVation DAVIS346 hybrid event and frame camera specs: 346x260 resolution, 18.5 um pixel pitch, 120 dB dynamic range, DVS events plus APS frames and IMU."
summary: "The DAVIS346 is a commercial hybrid vision camera combining 346x260 asynchronous DVS events with co-located Active Pixel Sensor (APS) frames (grayscale or RGB variants) and an integrated 6-axis IMU."
image: "davis346.webp"
draft: false
org_slug: "inivation"
software_tags:
  - "neuromorphic-drivers"
  - "faery"
  - "aestream"
  - "aedat"
  - "tonic"
development_note: "AI-assisted draft compiled from iniVation documentation and Taverni et al. 2018; pending domain review by Alexandre Marcireau."

organization:
  product_page_link: "https://inivation.com/"

product:
  announced_date: "2018-01-01"
  release_date: "2018-01-01"
  release_year: 2018
  availability: "commercial"
  availability_note: "Commercial research camera line from iniVation (acquired by SynSense in 2024)"
  openness: "proprietary"
  open_hardware: false
  license: "Proprietary"
  realization: "sensor-module"
  hardware_class: "sensor"
  sensor_modality: "vision"
  sensor_type: "Hybrid Event + Frame Camera (DAVIS)"
  chip_type: "Mixed-signal"
  status:
    announced: true
    released: true
    retired: false
  interfaces: "USB 3.0"
  output_format: "AEDAT 4.0"
  software: "DV, dv-processing, libcaer, neuromorphic-drivers"
  applications: "Robotics, SLAM, high-speed vision, multimodal frame-event fusion, academic research"
  power: "~10–170 mW (sensor chip)"
  resolution: "346 × 260"
  pixel_size: "18.5 µm"
  dynamic_range: "120 dB (DVS) / 56.7 dB (APS)"
  max_event_rate: "12 Meps"
---

## Overview

The **DAVIS346** is a widely adopted hybrid event and frame camera from iniVation (acquired by SynSense in 2024). Building on the [DAVIS240](/neuromorphic-computing/hardware/sensors/davis240-inivation/) architecture, it increases resolution to 346 × 260 pixels while pairing asynchronous DVS contrast events with synchronized APS frames (monochrome or RGB) and an onboard 6-axis IMU.[^taverni2018]

For an overview of event-based sensing fundamentals, see the [Event Cameras Guide](/neuromorphic-computing/hardware/sensors/event-cameras/).

## Architecture & Key Variants

The DAVIS346 chip adds a programmable region of interest (ROI), multi-camera hardware synchronization, and USB 3.0 bandwidth. Because DVS and APS share the same pixel array, users can combine absolute intensity information (for static textures and conventional computer vision models) with microsecond temporal contrast events without external stereo calibration. Both monochrome and color (Bayer RGB) variants have been produced.

## Software and Tools

- **[neuromorphic-drivers](/neuromorphic-computing/software/data-tools/neuromorphic-drivers/):** Cross-platform open-source Python and Rust drivers.
- **[Faery](/neuromorphic-computing/software/data-tools/faery/) & [AEStream](/neuromorphic-computing/software/data-tools/aestream/):** Open-source real-time streaming and processing tools.
- **[AEDAT](/neuromorphic-computing/software/data-tools/aedat/) & [Tonic](/neuromorphic-computing/software/data-tools/tonic/):** Recording format decoders and dataset loaders.
- **DV / dv-processing:** iniVation's software framework for camera control and stream processing.

## Selected References

[^taverni2018]: Taverni, G., Moeys, D. P., Li, C., Cavaco, C., Motsnyi, V., Bello, D. S. S., & Delbruck, T. (2018). Front and Back Illuminated Dynamic and Active Pixel Vision Sensors Comparison. *IEEE Transactions on Circuits and Systems II: Express Briefs*, 65(5), 677–681. https://doi.org/10.1109/TCSII.2018.2824899
