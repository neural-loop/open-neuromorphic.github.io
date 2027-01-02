---
title: "ATIS - AIT Austrian Institute of Technology"
product_name: "ATIS"
description: "ATIS event camera historical specs: 304x240 QVGA sensor pairing temporal contrast change detection with asynchronous grayscale exposure measurement."
summary: "ATIS (Asynchronous Time-Based Image Sensor) was developed at AIT Vienna and commercialized through Chronocam (now Prophesee). Each 304x240 pixel pairs change-detection events with asynchronous time-based intensity measurement."
image: "atis.webp"
draft: false
org_slug: "ait-austrian-institute-of-technology"
software_tags:
  - "neuromorphic-drivers"
  - "tonic"
development_note: "AI-assisted draft compiled from Posch et al. IEEE JSSC 2011 and PR #503 assets; pending domain review by Alexandre Marcireau."

organization:
  product_page_link: "https://www.ait.ac.at/"

product:
  announced_date: "2011-01-01"
  release_date: "2011-01-01"
  release_year: 2011
  availability: "discontinued"
  availability_note: "Historical sensor architecture (lineage continued by Chronocam / Prophesee Gen3–EVK4)"
  openness: "proprietary"
  open_hardware: false
  license: "Proprietary"
  realization: "sensor-module"
  hardware_class: "sensor"
  sensor_modality: "vision"
  sensor_type: "Event Camera (ATIS)"
  chip_type: "Mixed-signal"
  status:
    announced: true
    released: true
    retired: true
  interfaces: "USB 2.0 / USB 3.0"
  output_format: "AER / TD + EM events"
  applications: "High-dynamic-range imaging, automotive vision research, academic neuromorphic vision benchmarks"
  power: "~50–175 mW (sensor chip)"
  resolution: "304 × 240 (QVGA)"
  pixel_size: "30 µm"
  dynamic_range: "125 dB (EM) / >120 dB (TD)"
---

## Overview

The **ATIS** (Asynchronous Time-Based Image Sensor) was developed by Christoph Posch and colleagues at the AIT Austrian Institute of Technology in Vienna and laid the technical foundation for Chronocam (founded 2014, renamed [Prophesee](https://www.prophesee.ai/) in 2018).[^posch2011]

For general event-camera principles, see the [Event Cameras Guide](/neuromorphic-computing/hardware/sensors/event-cameras/).

## Architecture & Significance

Each ATIS pixel contains two asynchronous sub-circuits: a temporal difference (TD) change-detection unit similar to a DVS pixel, and an exposure measurement (EM) unit that triggers a time-to-first-threshold grayscale measurement whenever a change event occurs. This design enabled asynchronous absolute intensity reconstruction with over 125 dB dynamic range without conventional frame readout.[^posch2011] The ATIS also powered widely used neuromorphic datasets such as N-MNIST, N-Caltech101, and Prophesee's early automotive datasets.

## Selected References

[^posch2011]: Posch, C., Matolin, D., & Wohlgenannt, R. (2011). A QVGA 143 dB Dynamic Range Frame-Free PWM Image Sensor With Lossless Pixel-Level Video Compression and Time-Domain CDS. *IEEE Journal of Solid-State Circuits*, 46(1), 259–275. https://doi.org/10.1109/JSSC.2010.2085952
