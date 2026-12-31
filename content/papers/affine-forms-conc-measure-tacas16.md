---
title: "Uncertainty Propagation using Probabilistic Affine Forms and Concentration of Measure Inequalities"
authors:
  - Olivier Bouissou
  - Eric Goubault
  - Sylvie Putot
  - Aleksandar Chakarov
  - Sriram Sankaranarayanan
venue: tacas16
pages: "225-243"
doi: 10.1007/978-3-662-49674-9_13
pdf: https://plv.colorado.edu/papers/affine-forms-conc-measure-tacas16.pdf
---
We consider the problem of reasoning about the probability of assertion violations in straight-line, nonlinear computations involving uncertain quantities modeled as random variables. Such computations are quite common in many areas such as cyber-physical systems and numerical computation. Our approach extends probabilistic affine forms, an interval-based calculus for precisely tracking how the distribution of a given program variable depends on uncertain inputs modeled as noise symbols. We extend probabilistic affine forms using the precise tracking of dependencies between noise symbols combined with the expectations and higher order moments of the noise symbols. Next, we show how to prove bounds on the probabilities that program variables take on specific values by using concentration of measure inequalities. Thus, we enable a new approach to this problem that explicitly avoids subdividing the domain of inputs, as is commonly done in the related work. We illustrate the approach in this paper on a variety of challenging benchmark examples, and thus study its applicability to uncertainty propagation.
