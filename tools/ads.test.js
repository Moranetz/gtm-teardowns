"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { plain, matcher, around, search, toCsv, boardsFrom, FEEDS } = require("./ads.js");

test("whole words only", () => {
  const sage = matcher("sage, apollo.io");
  assert(sage.test("Experience with Sage, please"));
  assert(!sage.test("Answer every message"));
  assert(!sage.test("the Apollo program"));
  assert(sage.test("Apollo.io or similar"));
  assert(matcher("sage 300").test("Sage\n300"));
  assert(matcher("c++").test("C++ and Go"));
  assert.equal(matcher(" , "), null);
});
test("Greenhouse's doubly escaped HTML and the others read the same", () => {
  assert.equal(plain("&lt;p&gt;Sales &amp;amp; Ops&lt;/p&gt;&lt;li&gt;ZoomInfo&lt;/li&gt;"), "Sales & Ops ZoomInfo");
  assert.equal(plain("<p>Sales &amp; Ops</p>"), "Sales & Ops");
  assert.equal(plain(null), "");
});
test("--never is about the company, across all of its ads", () => {
  const ads = [{ title: "SDR", text: "ZoomInfo", link: "a", date: "2026-12-01T00:00:00Z" }, { title: "RevOps", text: "Clay", link: "b" }];
  assert.equal(search("x", ads, matcher("zoominfo"), matcher("clay")).length, 0);
  assert.deepEqual(search("x", ads, matcher("zoominfo"), null), [{ company: "x", title: "SDR", link: "a", date: "2026-12-01", words: "SDR. ZoomInfo" }]);
});
test("the words around a match", () => assert.equal(around("a".repeat(200) + " Sage " + "b".repeat(200), /sage/i, 3), "…aa Sage bb…"));
test("a spreadsheet can't be made to run what an ad says", () => {
  const csv = toCsv([{ company: "=cmd()", title: 'The "best" job', date: "", words: "-1", link: "https://x" }]);
  assert.match(csv, /"'=cmd\(\)","The ""best"" job","","'-1"/);
});
test("each feed's shape", () => {
  assert.equal(FEEDS.greenhouse.ads({ jobs: [{ title: "A", content: "b", absolute_url: "u", first_published: "2026-01-01" }] })[0].text, "b");
  assert.equal(FEEDS.ashby.ads({ jobs: [{ title: "A", descriptionPlain: "b", jobUrl: "u" }] })[0].link, "u");
  assert.match(FEEDS.lever.ads([{ text: "A", descriptionPlain: "b", lists: [{ text: "Need", content: "<li>c</li>" }], hostedUrl: "u" }])[0].text, /b Need <li>c/);
});
test("the board list says which line is wrong", () => {
  assert.deepEqual(boardsFrom("# mine\ngreenhouse stripe # note\n\n"), [{ feed: "greenhouse", name: "stripe" }]);
  assert.throws(() => boardsFrom("workday stripe"), /workday stripe/);
  assert(boardsFrom(require("fs").readFileSync(__dirname + "/boards.txt", "utf8")).length > 100);
});
