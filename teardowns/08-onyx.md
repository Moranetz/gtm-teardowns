# Where I'd take Onyx's first sales motion

> A one-page teardown of the Founding AE seat at Onyx (onyx.app), by Marion
> Moranetz. Built from public surfaces — the site, the GitHub repo, the YC
> posting (live 2026-06-12) and company page. Where I'm inferring I say so.
> No inside data; this is how I'd think about it on day one.

---

## The situation, stated plainly

Twenty thousand GitHub stars, a one-line self-host script, Ramp answering
"thousands of questions a week," Netflix named in the hiring post, $10M
raised, twenty people, zero salespeople. The commission structure (15% of
new ARR, to 22.5% with overages) says the founders know exactly what they're
buying: someone to convert an open-source install base into contracts. The
question the posting doesn't answer is *which* installs, and that is where
the seat is won or lost.

## The asymmetric move: the repo is the territory

A closed-source AE buys intent data. Onyx's intent data is public and
self-reporting: every GitHub issue, discussion thread, and community
question is a company telling you they run Onyx in production — and *what
stage* they've reached. The tells are graded:

- "How do I configure the Slack connector" = team deployment, early.
- "Okta/SAML SSO setup" = IT is now involved. Enterprise-readiness moment.
- "Granular permissions across departments" = the deployment outgrew its
  champion. This is the call to make this week, not this quarter.

The day-30 job is to build that graded map from public repo + community
activity (work emails and org memberships are often right there), then sell
the managed/enterprise layer to people who already chose the product. No
cold pitch ever needs to happen; the first hundred conversations are
"you're already running us — here's what the version with SSO, support,
and SOC 2 paperwork costs." The open-source funnel is the SDR.

## The second move: sell with evals, because the homepage already does

Onyx's homepage leads with a benchmark wall — 64% win rate vs ChatGPT,
68.1% vs Claude, 76% vs Notion AI on 99 workplace questions. Comparative
claims that aggressive invite a "prove it" from every technical buyer. So
productize the proof: the standard POC is *reproducing the leaderboard on
the prospect's own corpus* — their 99 questions, their docs, scored the
same way. ML founders built this company (Alation NLP; transformers work);
an AE who closes with evals instead of slideware sells the way the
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

## The gaps I'd inherit

1. **The license/paywall line is invisible.** What exactly does a
   self-hoster NOT get? If the answer isn't crisp and public, every
   conversion conversation begins with the prospect suspecting a rug-pull.
   Open-source-to-paid motions live or die on a clean, stable line — I'd
   want it written, published, and founder-blessed in week one.
2. **Netflix is in the job post but not on the site.** Logo rights asymmetry
   is normal, but the AE should know precisely which names are usable in
   which rooms before the first deck goes out.
3. **The benchmark invites methodology attacks.** 99 questions, self-scored.
   The eval-as-POC motion (above) is also the defense: stop defending the
   public number, start generating the prospect's own.

## 30-60-90

- **Days 0–30** — Build the graded install-base map from repo/community
  signals. Write the self-host vs. cloud vs. enterprise line with the
  founders. Sit every inbound demo; log objections verbatim.
- **Days 31–60** — Run the "you already run us" sequence on the top 20
  graded accounts. Stand up the eval-as-POC kit (prospect corpus, 99
  questions, scoring harness) with an engineer.
- **Days 61–90** — First conversions closed from the map; the eval kit has
  closed at least one deal a slide deck couldn't; deal stages + objection
  doc written so hire #2 inherits a system, not anecdotes.

## What this teardown is not

Inside knowledge, an endorsement, or a promise the plan survives contact
with non-public reality. It is what I could see from outside, taken
seriously.
