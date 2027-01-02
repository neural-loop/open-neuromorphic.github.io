---
title: "DAVIS240 - iniVation"
product_name: "iniVation DAVIS240"
description: "DAVIS240 hybrid event and frame camera specs: 240x180 DVS + APS resolution, 18.5 um pixel pitch, 120 dB dynamic range, and integrated IMU."
summary: "The DAVIS240 combines asynchronous Dynamic Vision Sensor (DVS) events with conventional Active Pixel Sensor (APS) grayscale frames on the same 240x180 pixel array, alongside an integrated inertial measurement unit (IMU)."
image: "davis240.webp"
draft: false
org_slug: "inivation"
software_tags:
  - "neuromorphic-drivers"
  - "aedat"
  - "tonic"
development_note: "AI-assisted draft compiled from Brandli et al. IEEE JSSC 2014 and PR #503 assets; pending domain review by Alexandre Marcireau."

organization:
  product_page_link: "https://docs.inivation.com/"

product:
  announced_date: "2014-10-01"
  release_date: "2014-10-01"
  release_year: 2014
  availability: "discontinued"
  availability_note: "Discontinued historical camera (succeeded by DAVIS346)"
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
    retired: true
  interfaces: "USB 2.0 / USB 3.0"
  output_format: "AEDAT"
  software: "DV, libcaer, neuromorphic-drivers"
  applications: "Visual-inertial odometry, SLAM, robotics, high-speed tracking, academic benchmarks"
  power: "~5–14 mW (sensor chip)"
  resolution: "240 × 180"
  pixel_size: "18.5 µm"
  dynamic_range: "120 dB (DVS) / 51 dB (APS)"
  latency: "3 µs (bright illumination)"
---

## Overview

The **DAVIS240** (Dynamic and Active-pixel Vision Sensor) was developed by iniLabs (later renamed iniVation, acquired by SynSense in 2024) in collaboration with the Institute of Neuroinformatics (UZH and ETH Zurich).[^brandli2014] It introduced the hybrid pixel design that shares a single photodiode between asynchronous DVS event readout and synchronous Active Pixel Sensor (APS) grayscale frames.

For general event-camera principles, see the [Event Cameras Guide](/neuromorphic-computing/hardware/sensors/event-cameras/).

## Architecture & Significance

By sharing one photoreceptor across both event and frame paths, the DAVIS240 eliminated the optical parallax and calibration overhead of dual-camera rigs while reducing pixel pitch from 40 µm (on [DVS128](/neuromorphic-computing/hardware/sensors/dvs128/)) to 18.5 µm in a 0.18 µm CMOS process.[^brandli2014] The camera package also integrated a 6-axis IMU, making it a widely cited benchmark platform for event-based SLAM, visual odometry, and optical flow (including the DAVIS 240C Event-Camera Dataset).

## Software and Tools

- **[neuromorphic-drivers](/neuromorphic-computing/software/data-tools/neuromorphic-drivers/):** Open-source Python and Rust drivers for cross-platform USB camera streaming.
- **[AEDAT](/neuromorphic-computing/software/data-tools/aedat/):** File format tools for reading DAVIS event, frame, and IMU streams.
- **[Tonic](/neuromorphic-computing/software/data-tools/tonic/):** Python data loading utilities for DAVIS benchmarks.

## Selected References

[^brandli2014]: Brandli, C., Berner, R., Yang, M., Liu, S.-C., & Delbruck, T. (2014). A 240×180 130 dB 3 μs Latency Global Shutter Spatiotemporal Vision Sensor. *IEEE Journal of Solid-State Circuits*, 49(10), 2333–2341. https://doi.org/10.1109/JSSC.2014.2342715
