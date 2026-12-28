# Find where your buyers give themselves away

People with a problem often write it down in public, for somebody who isn't you. This page helps you find that place and check whether it means anything before you build a sales plan on it.

## Look here first

| Where | Who it was written for | What it can tell you |
|---|---|---|
| Job ads | Applicants | Which software a company runs, and which team is short of hands |
| Public registries and filings | A regulator, or the public | Who has started something and hasn't finished |
| Help forums and issue trackers | Other users | How far someone has got with a product, and where they're stuck |
| Review sites | Other buyers | What people put up with, and what made them leave |
| Pricing and security pages | Buyers | What a company charges extra for, so what its customers ask for |

Which one fits depends on what your buyer does. A food maker's mistakes end up in [the FDA's recall list](https://www.fda.gov/safety/recalls-market-withdrawals-safety-alerts). A software team's don't, so you'd start with job ads. For those, [this search](tools/README.md) reads the ads of 200 or so companies at once, or a list you give it.

Search for the work before you search for a product. An ad that names a tool is often listing examples. An ad for someone to do a job by hand tells you a company has that job.

## Five questions to ask about it

1. **Can you tell who wrote it?** Many job ads come from recruiters who hide the employer. If you can't get to a name, you have a statistic and no list.
2. **Is it about now?** Look for the day the thing happened, which may not be the day it was posted. One food recall in the FDA's November 2026 reports had [started in January 2025](https://api.fda.gov/food/enforcement.json?search=recalling_firm:%22Ever+Fresh+Fruit+Company%22).
3. **Would someone without the problem write it too?** Plenty of companies name their software in an ad because it's normal to, and their books are fine.
4. **Does it touch money?** Being stuck on something that's free to fix isn't a reason to pay you. The strongest sign names what they pay for today, even if it's a rival. Then your first question is why they'd move.
5. **Would your product have fixed it?** Open the page and read what happened. If you check labels against recipes, a label that left out soy is yours. A box packed with the wrong sweets isn't, even though both are on the recall list.

## Test it by hand

Before you buy a tool or write a sequence:

1. Write down one sentence: "Companies that do ___ in public probably spent money or lost a week on ___ this year." The second half has to be something you can only learn by asking. "Companies that recalled food have a labelling problem" is true before you call anyone, so it can't fail.
2. Find ten that do it, and ten similar ones that don't. The second ten are harder. Look for a list that has nothing to do with the problem, like an awards page or a trade group's members, and check that none of them show the sign.
3. Talk to people at both. Ask for whoever would do the work, and send both groups the same message, or you'll be testing your message. Ask what they did about the problem last time, and what it cost them. You'll have to write to far more than twenty to get twenty conversations.
4. If both groups say the same thing, the signal tells you nothing. Drop it, even if it was clever.

Twenty conversations won't prove a signal works. They're enough to notice a bad one early. Even a useless signal can look good: if half of all companies have the problem anyway, your ten will come out ahead by three or more about one time in eight, by luck. Being ahead by five happens about one time in fifty. So before you believe it, look for a gap this big:

| Of the ten without the sign, this many have the problem | You'd want at least this many of the ten with it |
|---|---|
| 0 | 4 |
| 1 | 6 |
| 2 | 7 |
| 3 | 8 |

A useless sign clears that bar less than one time in twenty, as long as you decide on ten and ten first and don't stop early because it's going well.

The bar is strict, so a good sign often misses it too. If five in ten companies with the sign really have the problem and only two in ten without it do, you'd clear it about one time in four. Landing in between means you don't know yet. And if four or more of the second ten have the problem, stop looking for signs: most of the market has it, so call anyone.

"Send me some information" isn't a yes. Count people who paid, sent you something or agreed to a day.

## How mine have held up

I haven't tested any of these on a buyer. In December 2026 I only checked whether the public part was still true.

| Study | The signal | On second look |
|---|---|---|
| [Stripe](teardowns/01-stripe.md) | Ads for someone to rebuild or choose the billing system | The best of these. Six clear examples on 148 job boards, with names, dates and money involved. Some have already chosen |
| [Agave](teardowns/09-agave.md) | Accounting ads that name a system Agave connects to | Weak. The two systems may already be connected. Ads that describe fixing the connection are better and rarer: three of the 12 contractors I found |
| [Offstream](teardowns/04-offstream.md) | Carbon projects registered with no credits issued yet | Mostly fails. One registry names 26 biochar companies still waiting. Their own filings show 18 already had a vendor or their own system, and eight of those had Offstream |
| [Onyx](teardowns/08-onyx.md) | Users asking how to set up single sign-on | Wrong. The code went free in October 2025 while the pricing page still charged for it. Check both |
| [Onyx](teardowns/08-onyx.md) | Users asking about permissions across departments | It's in the paid plan, but only eight outsiders have put it in a title, among 1,646 issues. Too few to build a list from, and at least three were complaining that the paid feature was broken, so they'd probably already bought it |
| [Linear](teardowns/03-linear.md) | Job ads that name both Jira and Linear | Fails. Eight real matches in 207 companies, and only one ad described both as part of the work |
| [Domu](teardowns/07-domu.md) | Lenders hiring someone to put AI into collections | Clear when you find it, but rare. Two examples in 50 job boards, and one of those plans to build its own |
| [JustAI](teardowns/06-justwords.md) | Marketing ads that name Braze or Iterable and ask for A/B testing | Fails question 3. Of 17 companies hiring for this work, 15 mention testing, so it separates nobody |
| [Clay](teardowns/02-clay.md) | Sales ads that name ZoomInfo or Apollo and never Clay | Fails. 24 of the 205 companies I searched fit, and at least two of them are already Clay customers. An ad can't show that a company doesn't have something |
| [Willow](teardowns/05-willow.md) | Job ads that name a dictation app | Too rare. One company in 207, and it named a rival. The useful list is in Willow's own usage data |
