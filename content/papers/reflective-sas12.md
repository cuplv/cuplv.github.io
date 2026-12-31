---
title: "Invariant Generation for Parametrized Systems using Self-Reflection"
authors:
  - Alejandro Sánchez
  - Sriram Sankaranarayanan
  - César Sánchez
  - Bor-Yuh Evan Chang
venue: sas12
pages: "146-163"
doi: 10.1007/978-3-642-33125-1_12
pdf: https://plv.colorado.edu/papers/sas12-reflective.pdf
note: "Extended version: Technical Report CU-CS-1094-12, University of Colorado Boulder, 31 pages."
links:
  - name: Extended version
    url: https://plv.colorado.edu/papers/CU-CS-1094-12-reflective.pdf
---
We examine the problem of inferring invariants for parametrized systems. Parametrized systems are concurrent systems consisting of an a priori unbounded number of process instances running the same program. Such systems are commonly encountered in many situations including device drivers, distributed systems, and robotic swarms. In this paper we describe a technique that enables leveraging off-the-shelf invariant generators designed for sequential programs to infer invariants of parametrized systems. The central challenge in invariant inference for parametrized systems is that näıvely exploding the transition system with all interleavings is not just impractical but impossible. In our approach, the key enabler is the notion of a reﬂective abstraction that we prove has an important correspondence with inductive invariants. This correspondence naturally gives rise to an iterative invariant generation procedure that alternates between computing candidate invariants and creating reﬂective abstractions.
