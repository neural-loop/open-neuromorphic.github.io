---
title: "Event Cameras (Dynamic Vision Sensors)"
meta_title: "Event Cameras Guide: Compare DVS, DAVIS & Prophesee Sensors"
description: "Compare commercial event cameras and Dynamic Vision Sensors (DVS, DAVIS, ATIS, Sony-Prophesee IMX636, CeleX) by resolution, pixel pitch, dynamic range, and latency."
hardware_view_mode: "event-cameras"
maintainers:
  - "justin-riddiough"
  - "alexandre-marcireau"
cascade:
  type: "neuromorphic-hardware"
---

## Operating Principle

Event cameras (Dynamic Vision Sensors, or DVS) are the most widely deployed type of neuromorphic sensor. Instead of capturing entire frames at fixed intervals, each pixel contains dedicated analog circuitry that detects relative changes in logarithmic illuminance asynchronously. Whenever a pixel's brightness crosses a contrast threshold, it immediately emits a sparse event containing its `(x, y)` coordinate, microsecond timestamp, and **polarity** (ON when illuminance increases, OFF when illuminance decreases).[^gallego2022]

Because static backgrounds generate minimal output, event cameras deliver microsecond temporal resolution, high dynamic range, and low motion blur while avoiding frame-rate redundancy. The first commercial event camera was the **DVS128**, introduced following the 2008 asynchronous temporal contrast vision sensor design by Lichtsteiner, Posch, and Delbruck.[^lichtsteiner2008]

Looking for open-source USB drivers, file decoders, or dataset loaders? Browse [Event Data Tools & Drivers](/neuromorphic-computing/software/data-tools/) (`neuromorphic-drivers`, `Faery`, `AEStream`, `Tonic`, `AEDAT`, and `Expelliarmus`).

## Selected References

[^lichtsteiner2008]: Lichtsteiner, P., Posch, C., & Delbruck, T. (2008). A 128×128 120 dB 15 μs Latency Asynchronous Temporal Contrast Vision Sensor. *IEEE Journal of Solid-State Circuits*, 43(2), 566–576. https://doi.org/10.1109/JSSC.2007.914337
[^gallego2022]: Gallego, G., Delbruck, T., Orchard, G., Bartolozzi, C., Taba, B., Censi, A., Leutenegger, S., Davison, A. J., Conradt, J., Daniilidis, K., & Scaramuzza, D. (2022). Event-Based Vision: A Survey. *IEEE Transactions on Pattern Analysis and Machine Intelligence*, 44(1), 154–180. https://doi.org/10.1109/TPAMI.2020.3008413
