# Onyx's first sales motion

> A one-page look at how Onyx (onyx.app) could sell, by Marion Moranetz. Built from public surfaces — the site, the GitHub repo, the YC
> posting (live 2026-06-12) and company page. Where I'm inferring I say so.
> No inside data; this is how it looks from outside.

---

## The situation, stated plainly

Twenty thousand GitHub stars, a one-line self-host script, Ramp answering
"thousands of questions a week," Netflix named in the hiring post, $10M
raised, twenty people, zero salespeople. The commission structure (15% of
new ARR, to 22.5% with overages) says the founders know exactly what they're
buying: someone to convert an open-source install base into contracts. The
question the job ad doesn't answer is *which* installs, and that is what
decides whether this works.

## The asymmetric move: the repo is the territory

A closed-source competitor buys intent data. Onyx's intent data is public and
self-reporting: every GitHub issue, discussion thread, and community
question is a company telling you they run Onyx in production — and *what
stage* they've reached. The tells are graded (these questions
are examples I wrote, not quotes from real users):

- "How do I configure the Slack connector" = team deployment, early.
- "Okta/SAML SSO setup" = IT is now involved. Enterprise-readiness moment.
- "Granular permissions across departments" = the deployment outgrew its
  champion. This is the call to make this week, not this quarter.

The day-30 job is to build that graded map from public repo + community
activity (work emails and org memberships are often right there), then sell
the managed/enterprise layer to people who already chose the product. No
cold pitch would be needed; the first conversations would be
"you're already running us — here's what the version with SSO, support,
and SOC 2 paperwork costs." The open-source funnel is the SDR.

## The second move: sell with evals, because the homepage already does

Onyx's homepage leads with a benchmark wall — 64% win rate vs ChatGPT,
68.1% vs Claude, 76% vs Notion AI on 99 workplace questions. Comparative
claims that aggressive invite a "prove it" from every technical buyer. So
productize the proof: the standard POC is *reproducing the leaderboard on
the prospect's own corpus* — their 99 questions, their docs, scored the
same way. ML founders built this company (Alation NLP; transformers work);
a seller who closes with evals instead of slideware sells the way the
founders think, and turns the riskiest part of the deal (does it work on
OUR mess?) into the close itself.

## What the public surface gets right

1. **Proof density is unusually high.** Benchmarks with numbers, a named
   case study with a quantified claim (30x ROI at Ramp), 20K stars,
   "1,000+ teams." Most seed-stage decks wish for one of these.
2. **The open-source framing is commercially honest** — "complete
   transparency into what is going on with your team's documents" converts
   the scariest enterprise objection (our data, your AI) into the pitch.
3. **SOC 2 Type II + GDPR already done.** The compliance homework that
   stalls most AI deals at this stage is pre-cleared.

## The gaps I see

1. **The license line takes work to find.** What exactly does a self-hoster not get? I first wrote that this was invisible, which was wrong. The repository's license puts the paid code in its own "ee" folders, and the pricing page lists what each plan adds. A buyer still has to read both.
2. **Netflix is in the job post but not on the site.** Logo rights asymmetry
   is normal, but sales should know exactly which names it can use, and where,
   before the first deck goes out.
3. **The benchmark invites methodology attacks.** 99 questions, self-scored.
   The eval-as-POC motion (above) is also the defense: stop defending the
   public number, start generating the prospect's own.

## What this teardown is not

Inside knowledge, an endorsement, or a promise the idea survives contact
with non-public reality. It is what I could see from outside, taken
seriously.

## Checked again, December 2026

Onyx announced on October 21, 2026 that it's joining Zoom. It says the product stays open source and separate, with the same team. The question of a first salesperson is mostly history now.

One of my graded signals was also too generous. Single sign-on (SAML) is in the free version today, so a question about setting it up doesn't mean someone needs to pay. Permissions by role and inherited permissions are in the paid plan, so the third signal is the one I'd keep.

Then I counted. On December 27 the repository had about 34,000 stars and 1,646 issues. Only eight people from outside the company had put "permission" or "RBAC" in an issue title, and some of those were reporting bugs. Three of the eight name an employer on their profile. So the signal is there, but it gives you a handful of names in about two and a half years. It can tell you what to say to someone who writes in. It can't fill a salesperson's week.
