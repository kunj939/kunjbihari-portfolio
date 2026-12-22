import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
const html = readFileSync("dist/index.html", "utf8");
test("local links and assets resolve", () => {
  const css = readFileSync("dist/style.css", "utf8");
  for (const [, url] of (html + css).matchAll(
    /(?:href="|src="|url\()([^")]+)/g,
  )) {
    if (url.startsWith("#"))
      assert.ok(html.includes('id="' + url.slice(1) + '"'), url);
    else if (!url.includes(":")) assert.ok(statSync("dist/" + url).size > 0);
  }
});
test("each project has a case study", () => {
  const projects = html.match(/<article[\s\S]+?<\/article>/g);
  assert.equal(projects.length, 3);
  for (const project of projects) assert.match(project, /<details>/);
  assert.match(html, /Research \/ In preparation/i);
});
test("contact address and PDF", () => {
  assert.match(html, /href="mailto:Kunj07382@gmail\.com"/);
  assert.equal(
    readFileSync("dist/Kunjbihari-Resume.pdf", "ascii").slice(0, 5),
    "%PDF-",
  );
});
