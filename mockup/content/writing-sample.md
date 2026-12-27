---
title: Math and code sample
layout: prose.njk
permalink: writing-sample.html
---
This page only shows that papers and posts can contain math and code. It is plain Markdown.

## Math

An abstraction $\alpha$ and a concretization $\gamma$ form a Galois connection when

$$
\alpha(S) \sqsubseteq a \iff S \subseteq \gamma(a)
$$

and a Hoare triple composes with the usual rule:

$$
\frac{\vdash \{P\}\; c_1 \;\{Q\} \qquad \vdash \{Q\}\; c_2 \;\{R\}}{\vdash \{P\}\; c_1; c_2 \;\{R\}}
$$

## Code

```ocaml
type interval = Bot | Range of int * int

let join a b =
  match a, b with
  | Bot, x | x, Bot -> x
  | Range (l1, h1), Range (l2, h2) -> Range (min l1 l2, max h1 h2)
```
