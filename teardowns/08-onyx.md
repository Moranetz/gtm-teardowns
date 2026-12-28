# Onyx: the people complaining in public had often already paid

> Onyx is an AI search tool companies can run on their own servers. The basic version is free. Zoom bought the company in September 2026. I wrote this in June 2026, when it was still independent, and rewrote it on December 28. What I got wrong is at the end.

Onyx's users ask for help in public, on GitHub. In June I thought that was a sales list. Someone asking how to control who can see what has outgrown the free version, so call them.

In December I counted. The project had about 34,000 stars and more than 1,600 issues. Eight people from outside the company had put "permission" or "RBAC", the usual word for access by role, in an issue title. Three of the eight name an employer on their profile. That's two and a half years of issues.

Then I read what the eight had written. At least three were reporting that copying permissions over from another system was broken: [from Box](https://github.com/onyx-dot-app/onyx/issues/17052), [from Outlook](https://github.com/onyx-dot-app/onyx/issues/16311) and [from Slack](https://github.com/onyx-dot-app/onyx/issues/9664). Onyx [sells that feature](https://docs.onyx.app/deployment/enterprise_edition). The Box one says it runs on a business license.

Somebody complaining that a paid feature is broken has probably already paid, or is trying it out. I'd been about to call customers and offer them what they had.

## Where I'd start instead

The company had already named some of its free users. [Its ad for a first salesperson](https://web.archive.org/web/20260820002912/https://www.ycombinator.com/companies/onyx/jobs/Gm0Hw6L-founding-account-executive) lists Netflix, Ramp and Applied Intuition as customers. In the next sentence it lists Roku, Zendesk and L3Harris as open-source users. The ad was written to impress applicants. The second list is three large companies that use the product and, going by the wording, don't pay for it.

I don't know whether anyone at Onyx called them.

## Check the code as well as the pricing page

I'd also graded a question about single sign-on as a sign that someone was ready to pay. Onyx had [moved that into the free code](https://github.com/onyx-dot-app/onyx/pull/5739) in October 2025. Its pricing page [still listed it under Enterprise](https://web.archive.org/web/20261114033604/https://onyx.app/pricing) in November 2026. One of them was out of date, and a buyer who read the code would have known which.

## What an investor would ask

Who paid? Companies that want AI search and won't let their documents leave their own servers. Until at least November there was a plan at $20 a person a month. [Today](https://onyx.app/pricing) there's a free version and a price you have to ask for.

Who backed it? Khosla Ventures and First Round led [a $10M seed round](https://onyx.app/blog/seed-round) in March 2025. The same post says Netflix rolled it out to more than 14,000 employees.

How did it end? [Zoom bought it](https://dealroom.co/news/156435-zoom-buys-ai-search-startup-onyx-to-win-data-sovereignty-customers/) for a price nobody has published. The founders say it [stays open source](https://onyx.app/blog/onyx-joins-zoom).

Was my idea new? No. [Common Room](https://www.commonroom.io/solutions/open-source/) sells software that finds the companies behind GitHub activity. Zoom [agreed to buy that too](https://www.zoom.com/en/blog/zoom-to-acquire-common-room/), in July. I found nothing connecting the two deals.

## What would prove me wrong

By the end of June 2027, at least 25 different named companies have asked in Onyx's public issues for something that needs a paid license, without already having one. Then the list was there and I counted it badly.

## What I got wrong

- I said the free users were the sales team and no cold call would be needed. Eight people is not a sales team.
- I treated single sign-on as a paid feature. The code had been free for eight months.
- I said the job ad didn't say who was using the free version. It named three.
- I said Netflix wasn't on Onyx's site. It's in the funding post.
- I wrote 20,000 stars, copied from an old badge on their site.
