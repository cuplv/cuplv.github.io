# CUPLV website

The source of [plv.colorado.edu](https://plv.colorado.edu/).

Built with [11ty](https://www.11ty.dev/). Needs Node 22 or later.

    npm install
    npm start        # preview at http://localhost:8080, reloads as you edit
    npm run build    # writes _site/
    npm test

## Publish

Open a pull request into `master`. GitHub tests and builds it, and merging publishes it (`.github/workflows/site.yml`).
This needs Settings > Pages > Source set to "GitHub Actions".

## Add a paper

Create `content/papers/<key>.md`. The file name becomes the URL and the BibTeX key.

    ---
    title: "Ravencheck: Effectively-Propositional Reasoning for Rust"
    authors:
      - Kunha Kim
      - Bor-Yuh Evan Chang
    venue: soap26            # an entry in _data/venues.yaml
    theme: logic             # optional from here down: an id in _data/themes.yaml
    announced: 2026-04-15    # adds it to the news box and News
    pages: "8-14"
    doi: 10.1145/3814987.3814991  # the HTML button leads here
    html: https://...        # the publisher's page, if there is no DOI
    arxiv: "2512.10861"
    pdf: https://...
    code: https://...
    note: Distinguished paper award
    links:                   # anything else, such as slides
      - { name: Slides, url: https://... }
    figure: soap26.webp      # a file in assets/figures/
    figureAlt: "What the figure shows"
    ---
    The abstract, in Markdown. Math like $\alpha(S) \sqsubseteq a$ and code blocks work.

That one file updates the research theme, Recent publications, News, Papers, the paper's page and its BibTeX.
A new venue also needs an entry in `_data/venues.yaml`. Outside coauthors need no entry; to link one's homepage, add it to `_data/collaborators.yaml`.
The build stops with a message if a venue, theme or figure is misspelled.

## Change something else

| What | Where |
|---|---|
| People and photos | `_data/people.yaml`, `assets/people/` |
| News that is not a paper | `_data/news.yaml` (`home: true` also shows it on the home page) |
| Alumni | change the person's `group` in `_data/people.yaml`, e.g. to `PhD alumni` |
| Projects | `_data/projects.yaml` |
| Visiting | `content/visiting.md` |
| Job ads | `content/ads/` |
| Paper PDFs | put `<key>.pdf` in `public/papers/`; it appears at `https://plv.colorado.edu/papers/<key>.pdf` |
| Older project pages | `public/projects/` |
| Renamed paper pages | `content/redirects.njk` |
| Menu | `_includes/base.njk` |
| Research themes | `_data/themes.yaml` |
| Mission, page layout | `content/index.njk` |
| Colors, type | `assets/site.css` |

The font is Computer Modern Sans (`assets/fonts/OFL.txt`).
