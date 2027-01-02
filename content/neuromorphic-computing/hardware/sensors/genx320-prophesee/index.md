---
title: "Prophesee GenX320 - Prophesee"
product_name: "Prophesee GenX320"
description: "Prophesee GenX320 ultra-low-power event vision sensor specs: 320x320 resolution, 6.3 um pixel pitch, over 140 dB dynamic range, designed for wearables and edge AI."
summary: "The GenX320 is Prophesee's ultra-low-power 320x320 stacked event-based vision sensor engineered for battery-powered edge AI, wearables, smart eyewear, and always-on IoT devices."
image: "genx320.webp"
draft: false
org_slug: "prophesee"
software_tags:
  - "neuromorphic-drivers"
  - "faery"
  - "aestream"
development_note: "AI-assisted draft compiled from Prophesee GenX320 public product documentation and PR #503 assets; pending domain review by Alexandre Marcireau."

organization:
  product_page_link: "https://www.prophesee.ai/event-based-sensor-genx320/"

product:
  announced_date: "2023-10-01"
  release_date: "2023-10-01"
  release_year: 2023
  availability: "commercial"
  availability_note: "Commercial stacked edge sensor and evaluation kit from Prophesee"
  openness: "proprietary"
  open_hardware: false
  license: "Proprietary"
  realization: "sensor-asic"
  hardware_class: "sensor"
  sensor_modality: "vision"
  sensor_type: "Event Camera (DVS)"
  chip_type: "Mixed-signal"
  status:
    announced: true
    released: true
    retired: false
  interfaces: "MIPI CSI-2, CPI (parallel)"
  output_format: "EVT 2.1 / EVT 3.0"
  software: "Metavision SDK, neuromorphic-drivers"
  applications: "Smart eyewear, eye tracking, always-on edge AI, wearables, IoT presence and gesture sensing"
  power: "3–36 mW (operating mode dependent)"
  resolution: "320 × 320"
  pixel_size: "6.3 µm"
  dynamic_range: ">140 dB"
  min_illumination: "0.05 lux"
---

## Overview

The **GenX320** is Prophesee's fifth-generation stacked back-illuminated event-based vision sensor, built specifically for ultra-low-power embedded and wearable systems rather than high-definition industrial inspection (which is targeted by the [EVK4 / IMX636](/neuromorphic-computing/hardware/sensors/evk4-prophesee/)). It integrates a 320 × 320 pixel array with low-power digital event filtering and flexible microcontroller/SoC interfaces (MIPI CSI-2 and parallel CPI).

For general event-camera principles, see the [Event Cameras Guide](/neuromorphic-computing/hardware/sensors/event-cameras/).

## Key Features

- **Low-Power Edge Envelope:** Designed to operate in the single-digit to tens of milliwatts range depending on activity and operating mode.
- **High Dynamic Range:** Greater than 140 dB dynamic range with operation down to 0.05 lux.
- **On-Sensor Filtering:** Includes integrated event-rate control, anti-flicker filtering, and region-of-interest gating to reduce downstream host wake-ups.

## Software and Tools

- **[neuromorphic-drivers](/neuromorphic-computing/software/data-tools/neuromorphic-drivers/):** Open-source cross-platform driver support (Python and Rust).
- **Metavision SDK:** Prophesee's software suite and embedded starter kits.
