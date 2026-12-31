import fs from "node:fs";
import yaml from "js-yaml";
import markdownIt from "markdown-it";
import katex from "markdown-it-katex";
import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";

const lastName = (name) => name.split(" ").at(-1);
const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

// Stop the build on a typo instead of publishing a page with a hole in it.
export function checkPaper({ fileSlug, data }) {
  const fail = (msg) => { throw new Error(`content/papers/${fileSlug}.md: ${msg}`); };
  if (!data.title) fail("needs a title");
  if (!Array.isArray(data.authors) || !data.authors.length) fail("needs a list of authors");
  if (!data.venues[data.venue]) fail(`venue "${data.venue}" is not in _data/venues.yaml`);
  if (data.theme && !data.themes.some((t) => t.id === data.theme)) fail(`theme "${data.theme}" is not in _data/themes.yaml`);
  if (data.figure && !fs.existsSync(`assets/figures/${data.figure}`)) fail(`assets/figures/${data.figure} does not exist`);
  if (data.figure && !data.figureAlt) fail("needs a figureAlt describing the figure");
}

export function shortAuthors(authors) {
  if (authors.length === 1) return lastName(authors[0]);
  if (authors.length === 2) return authors.map(lastName).join(" and ");
  return `${lastName(authors[0])} et al.`;
}

export function bibtex(data, slug) {
  const v = data.venues[data.venue];
  const fields = {
    author: data.authors.join(" and "),
    title: `{${data.title}}`,
    [v.journal ? "journal" : "booktitle"]: v.journal || v.name,
    volume: v.volume,
    number: v.number,
    pages: data.pages?.replace(/(\d)-(\d)/, "$1--$2"),
    year: String(v.date).slice(0, 4),
    doi: data.doi,
  };
  const body = Object.entries(fields).filter(([, x]) => x).map(([k, x]) => `  ${k} = {${x}},`);
  return `@${v.journal ? "article" : "inproceedings"}{${slug},\n${body.join("\n")}\n}`;
}

// [[2026, [items]], [2025, [items]], ...], keeping the order the items came in.
export const byYear = (items, venues) => [...Map.groupBy(items, (x) =>
  venues ? String(venues[x.data.venue].date).slice(0, 4) : new Date(x.date).toISOString().slice(0, 4))];

// Announced papers and the entries of _data/news.yaml as one list, newest first.
export const withNews = (papers, news) =>
  [...papers.filter((p) => p.data.announced).map((p) => ({ date: p.data.announced, paper: p })), ...news]
    .sort((a, b) => new Date(b.date) - new Date(a.date));

export default function (eleventyConfig) {
  eleventyConfig.addDataExtension("yaml", (text) => yaml.load(text));
  eleventyConfig.addPlugin(syntaxHighlight);
  eleventyConfig.amendLibrary("md", (md) => md.use(katex.default ?? katex));

  // The footer's "Last updated": the day the site was built, in Boulder.
  eleventyConfig.addGlobalData("updated", () =>
    new Date().toLocaleDateString("en-US", { dateStyle: "long", timeZone: "America/Denver" }));

  eleventyConfig.addPassthroughCopy("assets");
  // Paper PDFs and older project pages, at the addresses they have always had.
  eleventyConfig.addPassthroughCopy({ public: "/" });
  eleventyConfig.addPassthroughCopy({
    "assets/logo/favicon.ico": "favicon.ico",
    "node_modules/katex/dist/katex.min.css": "assets/katex/katex.min.css",
    "node_modules/katex/dist/fonts/*.woff2": "assets/katex/fonts",
  });

  eleventyConfig.addCollection("papers", (api) => {
    const papers = api.getFilteredByGlob("content/papers/*.md");
    papers.forEach(checkPaper);
    const date = (p) => String(p.data.venues[p.data.venue].date);
    return papers.sort((a, b) => date(b).localeCompare(date(a)));
  });

  eleventyConfig.addFilter("inlineMarkdown", (text) => markdownIt().renderInline(text));
  eleventyConfig.addFilter("shortAuthors", shortAuthors);
  eleventyConfig.addFilter("bibtex", bibtex);
  eleventyConfig.addFilter("withTheme", (papers, id) => papers.filter((p) => p.data.theme === id));
  eleventyConfig.addFilter("announced", (papers) =>
    papers.filter((p) => p.data.announced).sort((a, b) => new Date(b.data.announced) - new Date(a.data.announced)));
  eleventyConfig.addFilter("members", (authors, people) => authors.map((name) => people.find((p) => p.name === name)).filter(Boolean));
  eleventyConfig.addFilter("names", (people) => people.map((p) => p.name));
  eleventyConfig.addFilter("inGroup", (people, group) => people.filter((p) => p.group === group));
  eleventyConfig.addFilter("authorLinks", (authors, people, others = []) =>
    authors.map((name) => {
      const url = [...people, ...others].find((p) => p.name === name)?.url;
      return url ? `<a href="${escape(url)}">${escape(name)}</a>` : escape(name);
    }).join(", "));
  eleventyConfig.addFilter("onHome", (news) => news.filter((n) => n.home));
  eleventyConfig.addFilter("byYear", byYear);
  eleventyConfig.addFilter("withNews", withNews);
  eleventyConfig.addFilter("markdown", (text) => markdownIt({ html: true }).render(text));
  eleventyConfig.addFilter("monthYear", (date) =>
    new Date(date).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" }));
  eleventyConfig.addFilter("isoDay", (date) => new Date(date).toISOString().slice(0, 10));
}

export const config = {
  dir: { input: "content", includes: "../_includes", data: "../_data", output: "_site" },
  // Papers contain LaTeX braces, which a template engine would try to run.
  markdownTemplateEngine: false,
  htmlTemplateEngine: "njk",
};
