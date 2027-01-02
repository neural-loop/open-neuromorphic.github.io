---
title: "Prophesee Gen3 - Prophesee"
product_name: "Prophesee Gen3"
description: "Prophesee Gen3 VGA event camera specs: 640x480 resolution, 15 um pixel pitch, over 120 dB dynamic range, used in earlier EVK1–EVK3 evaluation kits."
summary: "Prophesee Gen3 is a VGA-resolution (640x480) event-based vision sensor that bridged ATIS research sensors and the stacked Sony-Prophesee IMX636 (EVK4). It was shipped in earlier Prophesee evaluation kits."
image: "gen3.webp"
draft: false
org_slug: "prophesee"
software_tags:
  - "neuromorphic-drivers"
  - "faery"
  - "aestream"
  - "tonic"
development_note: "AI-assisted draft compiled from Prophesee public documentation and PR #503 assets; pending lineage expansion (EVK1–EVK3 variants) with community contributor ArtiomTch and Alexandre Marcireau."

organization:
  product_page_link: "https://docs.prophesee.ai/"

product:
  announced_date: "2018-01-01"
  release_date: "2018-01-01"
  release_year: 2018
  availability: "discontinued"
  availability_note: "Previous-generation Prophesee sensor (superseded by IMX636 / EVK4 and GenX320)"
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
  interfaces: "USB 3.0"
  output_format: "EVT 2.0"
  software: "Metavision SDK, neuromorphic-drivers"
  applications: "Automotive perception datasets, industrial monitoring, robotics research"
  resolution: "640 × 480 (VGA)"
  pixel_size: "15 µm"
  dynamic_range: ">120 dB"
---

## Overview

**Prophesee Gen3** (VGA, 640 × 480) marked the transition from the earlier [ATIS](/neuromorphic-computing/hardware/sensors/atis-ait/) architecture toward Prophesee's modern Metavision event-based vision product line. It reduced pixel pitch from 30 µm (ATIS) to 15 µm and was distributed in earlier Prophesee evaluation kits prior to the stacked back-illuminated Sony-Prophesee IMX636 ([EVK4](/neuromorphic-computing/hardware/sensors/evk4-prophesee/)).

For general event-camera principles, see the [Event Cameras Guide](/neuromorphic-computing/hardware/sensors/event-cameras/).

## Lineage & Variants

Prophesee's evaluation kit lineage spanned **EVK1**, **EVK2**, and **EVK3**, with EVK3 supporting multiple sensor configurations (including VGA and HD variants). The Gen3 sensor is also notable for recording widely used event-based vision datasets such as Prophesee's 1 Megapixel / Gen1 & Gen3 automotive detection benchmarks.

## Software and Tools

- **[neuromorphic-drivers](/neuromorphic-computing/software/data-tools/neuromorphic-drivers/):** Cross-platform open-source Python and Rust drivers.
- **[Faery](/neuromorphic-computing/software/data-tools/faery/) & [AEStream](/neuromorphic-computing/software/data-tools/aestream/):** Open-source real-time event streaming and processing tools.
- **Metavision SDK:** Prophesee's commercial software stack.
