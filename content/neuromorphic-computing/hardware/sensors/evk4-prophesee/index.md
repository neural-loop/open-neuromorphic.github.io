---
title: "EVK4 - Prophesee and Sony"
product_name: "Prophesee EVK4"
description: "Explore the Prophesee EVK4 evaluation kit featuring the Sony IMX636 HD event-based vision sensor: 1280x720 resolution, 4.86 um pixel pitch, and microsecond response."
summary: "The EVK4 is an industrial-grade evaluation kit housing the Sony IMX636 event-based sensor co-developed with Prophesee. It provides 1280x720 HD event streaming with a 4.86 um pixel pitch, USB 3.0 Type-C connectivity, and open-source driver support for low-latency computer vision."
image: "evk4-prophesee.webp"
draft: false
org_slug: "prophesee"
math: true
software_tags:
  - "neuromorphic-drivers"
  - "faery"
  - "aestream"
  - "tonic"
development_note: "Migrated from PR #503 (event-cameras branch by Alexandre Marcireau and Justin Riddiough) onto the v2.0 hardware/sensors schema. Please verify sensor datasheet figures when updating third-party camera kits."

organization:
  org_logo: "prophesee.png"
  product_page_link: "https://www.prophesee.ai/event-camera-evk4/"

product:
  announced_date: "2021-09-09"
  release_date: "2021-10-01"
  release_year: 2021
  availability: "commercial"
  availability_note: "Commercial evaluation kit available directly from Prophesee and distribution partners"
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
  output_format: "EVT 2.0 / EVT 3.0"
  software: "Metavision SDK, neuromorphic-drivers"
  applications: "High-speed tracking, dynamic machine vision, robotics, automotive monitoring, low-latency edge inspection"
  power: "~3 W (camera kit)"
  resolution: "1280 × 720 (HD)"
  pixel_size: "4.86 µm"
  dynamic_range: ">86 dB (IMX636) / >110 dB (IMX646)"
  latency: "<200 µs (bright) / <1 ms (5 lux)"
  min_illumination: "5 lux (IMX636) / 0.3 lux (IMX646)"
---

## Overview

The Prophesee EVK4 (Evaluation Kit 4) is an evaluation platform built around the Sony IMX636 event-based vision sensor, co-developed by Sony Semiconductor Solutions and Prophesee. Combining Sony's 3D stacked CMOS image sensor technology with Prophesee's Metavision event-based sensing architecture, the EVK4 delivers a 1280 × 720 (0.92 megapixel) asynchronous event stream in a compact industrial housing.

For a general introduction to how asynchronous contrast-detection pixels work, see the [Event Cameras Guide](/neuromorphic-computing/hardware/sensors/event-cameras/).

## Sensor Architecture & Operation

The IMX636 sensor uses a two-layer, vertically stacked back-illuminated (BSI) CMOS process with copper-to-copper direct bonding between the pixel detector array and readout logic:

- **Photodiode Layer:** Back-illuminated photodiodes designed for compact 4.86 µm pixel pitch.
- **Asynchronous Readout Logic:** Each pixel performs logarithmic photoreception, continuous-time amplification, and differential comparison independently.
- **Event Output:** When local log-intensity variation crosses a programmable contrast threshold, an event tuple $(x, y, t, p)$ is emitted immediately with pixel coordinates, microsecond timestamp $t$, and polarity $p$ (+1 for increasing brightness, -1 for decreasing brightness).

## Software and Tools

The EVK4 is supported across both open-source and commercial software toolchains:

- **[neuromorphic-drivers](/neuromorphic-computing/software/data-tools/neuromorphic-drivers/):** Open-source Python and Rust drivers (MIT license) for cross-platform real-time stream decoding without vendor SDK dependencies.
- **Event Processing Pipelines:** Streams integrate with open tools including [Faery](/neuromorphic-computing/software/data-tools/faery/), [AEStream](/neuromorphic-computing/software/data-tools/aestream/), and [Tonic](/neuromorphic-computing/software/data-tools/tonic/).
- **Metavision Intelligence Suite:** Prophesee's commercial software stack providing camera control, calibration utilities, spatial/temporal filters, and machine learning modules.

## Sensor Family Variants

| Feature | Sony IMX636 | Sony IMX637 | Sony IMX646 | Sony IMX647 |
| --- | --- | --- | --- | --- |
| **Effective Pixels** | 1280 (H) × 720 (V) | 640 (H) × 512 (V) | 1280 (H) × 720 (V) | 640 (H) × 512 (V) |
| **Resolution** | ~0.92 megapixels | ~0.32 megapixels | ~0.92 megapixels | ~0.32 megapixels |
| **Optical Format** | 1/2.5-type | 1/4.5-type | 1/2.5-type | 1/4.5-type |
| **Pixel Pitch** | 4.86 µm | 4.86 µm | 4.86 µm | 4.86 µm |
| **Minimum Illuminance** | 5 lux | 5 lux | 0.3 lux | 0.3 lux |
| **Dynamic Range** | > 86 dB | > 86 dB | > 110 dB | > 110 dB |
| **Low-Light Latency** | < 1,000 µs @ 5 lux | < 1,000 µs @ 5 lux | < 9,000 µs @ 0.3 lux | < 9,000 µs @ 0.3 lux |

## Third-Party Cameras & MIPI Evaluation Kits

Several camera manufacturers package the IMX636 and IMX646 sensors into industrial USB or Ethernet enclosures:

| Name | Manufacturer | Sensor | Interface | Link |
| --- | --- | --- | --- | --- |
| EVK4 | Prophesee | IMX636 | USB 3.0 Type-C | https://www.prophesee.ai/event-camera-evk4/ |
| SilkyEvCam | Century Arks | IMX636 | USB 3.0 Type-C | https://centuryarks.com/en/silkyevcam-hd/ |
| Triton2 EVS | LUCID Vision Labs | IMX636 | 2.5GigE Ethernet | https://thinklucid.com/triton2-evs/ |
| SE1-S4-USB | SENSING | IMX646 | USB 3.0 Type-A | https://sensing-world.com/h-col-133.html |
| uEye XCP-E / XLS-E | IDS Imaging | IMX636 | USB 3.0 Micro-B | https://en.ids-imaging.com/ueye-evs-cameras.html |

MIPI evaluation kits pairing the IMX636 with embedded processing boards include:

| Manufacturer | Sensor | Processing Board | Link |
| --- | --- | --- | --- |
| Prophesee | IMX636 | AMD Kria KV260 | https://www.prophesee.ai/event-based-metavision-amd-kria-starter-kit/ |
| FRAMOS | IMX636 | NVIDIA Jetson | https://framos.com/products/modules/framos-sensor-modules/fsm-imx636e-txa-devkit-single-v1a-27302/ |
