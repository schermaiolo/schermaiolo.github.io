---
layout: activity
nav: activity
title: "TinySR-Jetson – Online Presence and Community Outreach"
date: 2026-12-05
kind: ACTIVITY
activity_type: COMMUNITY
project: tinysr-jetson
summary: "Sharing TinySR-Jetson through NVIDIA Developer Forums, Reddit and Hackster.io, alongside a submitted Jetson AI Lab Community Projects PR."
image: /assets/images/projects/tinysr-jetson/output.png
---

After publishing **[TinySR-Jetson](https://github.com/schermaiolo/TinySR-Jetson)**, I started sharing the native **C++17/CUDA/TensorRT** port of TinySR with developers working on Jetson, GPU inference and image super-resolution.

The project runs the converted TinySR pipeline on an **NVIDIA Jetson Orin Nano 8 GB**, without Python at inference time. These posts share the implementation, a 4× super-resolution example and validation results, while inviting technical feedback.

## Community posts and project write-ups

- [NVIDIA Developer Forums — TinySR-Jetson on Jetson Orin Nano](https://forums.developer.nvidia.com/t/tinysr-jetson-native-c-cuda-tensorrt-image-super-resolution-on-jetson-orin-nano/391220)
- [Hackster.io — TinySR-Jetson: Super Resolution on Jetson Orin Nano](https://www.hackster.io/schermaiolo/tinysr-jetson-super-resolution-on-jetson-orin-nano-d262e6)
- [Reddit — r/JetsonNano](https://www.reddit.com/r/JetsonNano/comments/1ydoi0f/i_ported_a_diffusionbased_superresolution_model/)
- [Reddit — r/CUDA](https://www.reddit.com/r/CUDA/comments/1ydoi8d/i_ported_a_diffusionbased_superresolution_model/)

## Open-source directory submission

I also submitted **[NVIDIA Jetson AI Lab Community Projects PR #484](https://github.com/NVIDIA-AI-IOT/jetson-ai-lab/pull/484)** to propose adding TinySR-Jetson to the project's Community Projects showcase.

The PR includes project metadata and a thumbnail. The production build completed successfully, and the proposed listing was verified locally. **The PR is open and awaiting review; this is a submission, not an accepted or merged listing.**

[See the TinySR-Jetson project page]({{ '/prj/tinysr-jetson/' | relative_url }}) for details of the pipeline, measurements and input/output comparison.
