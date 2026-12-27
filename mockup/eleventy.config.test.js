import test from "node:test";
import assert from "node:assert/strict";
import { bibtex, checkPaper, shortAuthors } from "./eleventy.config.js";

const data = {
  title: "A Paper", authors: ["Ada Lovelace", "Alan M. Turing"], venue: "v", theme: "t", pages: "1-9",
  venues: { v: { name: "Conf", date: "2026-01" } }, themes: [{ id: "t" }],
};

test("shortAuthors", () => {
  assert.equal(shortAuthors(["Ada Lovelace"]), "Lovelace");
  assert.equal(shortAuthors(data.authors), "Lovelace and Turing");
  assert.equal(shortAuthors([...data.authors, "X Y"]), "Lovelace et al.");
});

test("bibtex picks the entry type and drops empty fields", () => {
  const conf = bibtex(data, "key");
  assert.match(conf, /^@inproceedings\{key,/);
  assert.match(conf, /pages = \{1--9\}/);
  assert.doesNotMatch(conf, /doi|volume/);
  assert.match(bibtex({ ...data, venues: { v: { name: "C", journal: "J", date: "2026-01" } } }, "k"), /^@article.*journal = \{J\}/s);
});

test("checkPaper rejects typos", () => {
  checkPaper({ fileSlug: "p", data });
  assert.throws(() => checkPaper({ fileSlug: "p", data: { ...data, venue: "nope" } }), /venue "nope"/);
  assert.throws(() => checkPaper({ fileSlug: "p", data: { ...data, theme: "nope" } }), /theme "nope"/);
  assert.throws(() => checkPaper({ fileSlug: "p", data: { ...data, authors: [] } }), /authors/);
  assert.throws(() => checkPaper({ fileSlug: "p", data: { ...data, figure: "nope.webp" } }), /does not exist/);
});
