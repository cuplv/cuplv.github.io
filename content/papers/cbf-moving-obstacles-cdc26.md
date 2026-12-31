---
title: "Control Barrier Functions for Moving Obstacles Via Translational Symmetry"
authors:
  - Rameez Wajid
  - Georgios Fainekos
  - Bardh Hoxha
  - Hideki Okamoto
  - Sriram Sankaranarayanan
venue: cdc26
html: https://css.paperplaza.net/conferences/conferences/CDC26/program/CDC26_ContentListWeb_5.html#frbt4_06
theme: ai
note: "To appear."
announced: 2026-12-01 # stand-in, the acceptance date is not known
figure: cdc26.webp
figureAlt: "Snapshots of a moving obstacle, each shifted back to the origin"
---
We present a framework for synthesizing control barrier functions for nonlinear dynamical systems for avoiding moving obstacles with non-deterministic motion under periodic measurement. Our approach relies on the system being controlled exhibiting translational symmetry over some of the state-variables that are part of the system's workspace. Furthermore, the obstacle position in the workspace is known only through periodic measurements that may be subject to bounded errors. Between these measurements, the obstacles are assumed to move non-deterministically under constraints that allow for a large class of possible obstacle motions. The key insight behind our work lies in using the translational symmetry to model each periodic measurement of the obstacle position as a jump by translating the origin of the workspace coordinate frame to the currently measured obstacle position. We propose a special class of “repulsive” control barrier functions (RCBFs) that maintain safety under these measurement-induced discrete jumps. At the same time, RCBFs satisfy a controlled decrease condition between measurements to account for the unknown obstacle motion during these time intervals. We use Sum-of-Squares (SOS) techniques to synthesize these barrier functions and demonstrate the effectiveness of this approach on some interesting nonlinear dynamical systems.
