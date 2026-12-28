#!/usr/bin/env node
/*
 * Which companies mention something in their job ads?
 *
 *   node tools/ads.js "zoominfo, apollo.io"
 *   node tools/ads.js "own our airflow, upgrade airflow" --csv buyers.csv
 *   node tools/ads.js "zoominfo, apollo.io" --never clay      companies that never name Clay in any ad
 *   node tools/ads.js "sage 300" --boards my-boards.txt       your own list of companies
 *   node tools/ads.js --add "stripe, some-company"            find which board a company uses
 *
 * It reads the public job feeds of Greenhouse, Ashby and Lever. No account, no key, nothing to install.
 */
"use strict";
const fs = require("fs");
const path = require("path");

const FEEDS = {
  greenhouse: {
    url: (name) => `https://boards-api.greenhouse.io/v1/boards/${name}/jobs?content=true`,
    ads: (data) => data.jobs.map((j) => ({ title: j.title, text: j.content, link: j.absolute_url, date: j.first_published || j.updated_at })),
  },
  ashby: {
    url: (name) => `https://api.ashbyhq.com/posting-api/job-board/${name}`,
    ads: (data) => data.jobs.map((j) => ({ title: j.title, text: j.descriptionPlain || j.descriptionHtml, link: j.jobUrl, date: j.publishedAt })),
  },
  lever: {
    url: (name) => `https://api.lever.co/v0/postings/${name}?mode=json`,
    ads: (data) => data.map((j) => ({ title: j.text, text: [j.descriptionPlain, ...(j.lists || []).map((l) => `${l.text} ${l.content}`), j.additionalPlain].join(" "), link: j.hostedUrl, date: j.createdAt })),
  },
};

const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', nbsp: " ", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", ndash: "–", mdash: "—", bull: "•" };
const decode = (s) => s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (whole, code) => {
  if (code[0] !== "#") return NAMED[code.toLowerCase()] ?? whole;
  const n = /^#x/i.test(code) ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
  return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : whole;
});
/** Greenhouse escapes its HTML once more than the others, so tags are taken out after decoding, then what was inside them is decoded. */
const plain = (html) => decode(decode(String(html || "")).replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();

const words = (list) => String(list || "").split(",").map((w) => w.trim()).filter(Boolean);
/** Whole words only: "sage" doesn't match "message", and "apollo.io" keeps its dot. */
const matcher = (list) => {
  const parts = words(list).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+"));
  return parts.length ? new RegExp(`(?<![\\p{L}\\p{N}])(?:${parts.join("|")})(?![\\p{L}\\p{N}])`, "iu") : null;
};
/** The words around the match, so you can see whether it means what you hoped. */
function around(text, re, room = 90) {
  const m = re.exec(text);
  if (!m) return "";
  const from = Math.max(0, m.index - room), to = Math.min(text.length, m.index + m[0].length + room);
  return `${from ? "…" : ""}${text.slice(from, to).trim()}${to < text.length ? "…" : ""}`;
}

/** One company's ads against the words. `never` is about the company: one ad that names it is enough to leave them out. */
function search(company, ads, want, never) {
  const read = ads.map((ad) => ({ ...ad, text: `${ad.title}. ${plain(ad.text)}` }));
  if (never && read.some((ad) => never.test(ad.text))) return [];
  return read.filter((ad) => want.test(ad.text)).map((ad) => ({ company, title: ad.title, link: ad.link, date: day(ad.date), words: around(ad.text, want) }));
}
const day = (value) => (value && !isNaN(new Date(value)) ? new Date(value).toISOString().slice(0, 10) : "");
// A cell that starts with = + - or @ runs as a formula in a spreadsheet, and these come from other people's pages
const cell = (v) => `"${String(v ?? "").replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
const toCsv = (rows) => [["Company", "Job", "Posted", "What it says", "Link", "Would your product have helped?", "What they use or pay for now"],
  ...rows.map((r) => [r.company, r.title, r.date, r.words, r.link, "", ""])].map((r) => r.map(cell).join(",")).join("\r\n") + "\r\n";

/** A board that can't be read is reported. Counting it as "no match" would be a wrong answer. */
async function read({ feed, name }, tries = 2) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(FEEDS[feed].url(encodeURIComponent(name)), { signal: AbortSignal.timeout(25000) });
      if (res.status === 404) return { missing: true };
      if (!res.ok) throw new Error(`answered ${res.status}`);
      return { ads: FEEDS[feed].ads(await res.json()) };
    } catch (e) {
      if (i >= tries) return { failed: e.name === "TimeoutError" ? "took too long" : e.message };
    }
  }
}
async function each(items, run, atOnce = 8) {
  const left = [...items.entries()], out = [];
  await Promise.all(Array.from({ length: atOnce }, async () => { for (let next; (next = left.shift());) out[next[0]] = await run(next[1]); }));
  return out;
}
const boardsFrom = (text) => text.split("\n").map((l) => l.replace(/#.*/, "").trim()).filter(Boolean).map((line) => {
  const [feed, name] = line.split(/\s+/);
  if (!FEEDS[feed] || !name) throw new Error(`"${line}" isn't a board. Write it as: greenhouse companyname`);
  return { feed, name };
});

async function main(args) {
  const option = (name) => { const i = args.indexOf(name); return i < 0 ? null : args.splice(i, 2)[1] ?? ""; };
  const adding = option("--add"), never = option("--never"), csv = option("--csv"), file = option("--boards") || path.join(__dirname, "boards.txt");
  if (adding !== null) {
    const names = words(adding).map((n) => n.toLowerCase().replace(/\s+/g, ""));
    await each(names, async (name) => {
      const found = [];
      for (const feed of Object.keys(FEEDS)) { const r = await read({ feed, name }); if (r.ads?.length) found.push(`${feed} ${name}   # ${r.ads.length} ads. Open one to check it's the right company`); }
      console.log(found.join("\n") || `# ${name}: no ads found on these three. The name in their job links may be spelled differently`);
    });
    return 0;
  }
  const want = matcher(args[0]);
  if (!want || args[0].startsWith("--")) { console.log(fs.readFileSync(__filename, "utf8").split("*/")[0].replace(/^.*\n\/\*\n?/, "").replace(/^ \* ?/gm, "")); return 1; }
  const boards = boardsFrom(fs.readFileSync(file, "utf8"));
  const results = await each(boards, async (b) => ({ ...b, ...(await read(b)) }));
  const good = results.filter((r) => r.ads), bad = results.filter((r) => !r.ads);
  const rows = good.flatMap((r) => search(r.name, r.ads, want, matcher(never)));
  const companies = [...new Set(rows.map((r) => r.company))];
  for (const name of companies) {
    const mine = rows.filter((r) => r.company === name);
    console.log(`\n${name}, ${mine.length} ad${mine.length === 1 ? "" : "s"}`);
    for (const r of mine.slice(0, 2)) console.log(`  ${r.title} (${r.date || "no date"})\n  ${r.words}\n  ${r.link}`);
  }
  console.log(`\n${companies.length} of ${good.length} companies, in ${rows.length} of ${good.reduce((n, r) => n + r.ads.length, 0)} ads. Searched ${day(Date.now())}.`);
  if (bad.length) console.log(`Not searched: ${bad.map((b) => `${b.name} (${b.missing ? "no board there now" : b.failed})`).join(", ")}.`);
  console.log("Read the ads before you count anyone. A name in a list ending \"or similar\" says very little.");
  if (csv) { fs.writeFileSync(csv, "\ufeff" + toCsv(rows)); console.log(`Saved to ${csv}`); }
  return 0;
}

if (require.main === module) main(process.argv.slice(2)).then((code) => { process.exitCode = code; }, (e) => { console.error(e.message); process.exitCode = 1; });
module.exports = { plain, matcher, around, search, toCsv, boardsFrom, FEEDS };
