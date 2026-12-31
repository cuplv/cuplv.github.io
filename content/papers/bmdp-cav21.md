---
title: "Model-Free Reinforcement Learning for Branching Markov Decision Processes"
authors:
  - Ernst Moritz Hahn
  - Mateo Perez
  - Sven Schewe
  - Fabio Somenzi
  - Ashutosh Trivedi
  - Dominik Wojtczak
venue: cav21
theme: ai
pages: "651-673"
doi: 10.1007/978-3-030-81688-9_30
announced: 2021-04-18
---
We study reinforcement learning for the optimal control of Branching Markov Decision Processes (BMDPs), a natural extension of (multitype) Branching Markov Chains (BMCs). The state of a (discrete-time) BMCs is a collection of entities of various types that, while spawning other entities, generate a payoff. In comparison with BMCs, where the evolution of a each entity of the same type follows the same probabilistic pattern, BMDPs allow an external controller to pick from a range of options. This permits us to study the best/worst behaviour of the system. We generalise model-free reinforcement learning techniques to compute an optimal control strategy of an unknown BMDP in the limit. We present results of an implementation that demonstrate the practicality of the approach.
