# CUPLV site mockup

Built with [11ty](https://www.11ty.dev/). Needs Node 18 or later.

    npm install
    npm start        # preview at http://localhost:8080, reloads as you edit
    npm run build    # writes _site/
    npm test

## Add a paper

Create `content/papers/<key>.md`. The file name becomes the URL and the BibTeX key.

    ---
    title: "Ravencheck: Effectively-Propositional Reasoning for Rust"
    authors:
      - Kunha Kim
      - Bor-Yuh Evan Chang
    venue: soap26            # an entry in _data/venues.yaml
    theme: logic             # an id in _data/themes.yaml
    announced: 2026-04-15    # optional, adds a line to Updates
    pages: "8-14"            # this and everything below is optional
    doi: 10.1145/3814987.3814991
    arxiv: "2512.10861"
    pdf: https://...
    code: https://...
    figure: soap26.webp      # a file in assets/figures/
    figureAlt: "What the figure shows"
    ---
    The abstract, in Markdown. Math like $\alpha(S) \sqsubseteq a$ and code blocks work.

That one file updates the research theme, Recent publications, Updates, the paper's page and its BibTeX.
A new venue also needs an entry in `_data/venues.yaml`. Outside coauthors need no entry anywhere.
The build stops with a message if a venue, theme or figure is misspelled.

## Change something else

| What | Where |
|---|---|
| People and photos | `_data/people.yaml`, `assets/people/` |
| News that is not a paper | `_data/news.yaml` |
| Research themes | `_data/themes.yaml` |
| Mission, page layout | `content/index.njk` |
| Colors, type | `assets/site.css` |

The font is Computer Modern Sans (`assets/fonts/OFL.txt`).
