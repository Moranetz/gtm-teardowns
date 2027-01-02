# Stripe: the payment may be the least valuable thing it sells you

> Stripe takes card payments for internet businesses, and sells billing, tax and a lot else on top. Written in mid-2026 and rewritten on December 28, 2026. What I got wrong is at the end.

Take a startup that bills $100,000 a month, in $50 subscriptions. That's 2,000 charges. At [Stripe's published US prices](https://stripe.com/pricing):

| What it uses | What it pays Stripe each month |
|---|---|
| Card payments, 2.9% + 30¢ | $3,500 |
| Subscription billing, 0.7% | $700 |
| Sales tax, 0.5% | $500 |

The card fee looks like the business. Most of it goes to the banks and card networks. [Sacra estimates](https://sacra.com/c/stripe) that Stripe keeps about 0.40% of what it processes, which here would be $400. Billing and tax bring in $1,200, and I'd expect Stripe to keep most of that.

So the two add-ons could be worth about three times the payment. Two things make that shaky. The 0.40% is an outside estimate across all of Stripe's customers, and a small startup on standard prices probably leaves it more. I've also assumed the add-ons cost Stripe little to run.

Stripe says its billing, invoicing and tax products together were [on track for $1 billion a year](https://stripe.com/newsroom/news/stripe-2025-update) in 2026.

## The part that doesn't fit together

AI companies often charge by use, and Stripe bought [Metronome](https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition) in January 2026 to handle that. It [now recommends Metronome](https://docs.stripe.com/billing/subscriptions/usage-based) to anyone adding usage pricing to existing subscriptions.

[Its own comparison page](https://docs.stripe.com/billing/subscriptions/usage-based/compare-metronome) says there are gaps between Metronome and other Stripe products. Connect and the Stripe Dashboard are among those marked as not supported. So a founder who picked Stripe to have everything in one place can end up running two systems from the same company.

In July [Adyen finished buying Orb](https://www.adyen.com/en_GB/knowledge-hub/why-adyen-acquired-orb), another tool for billing by use. A startup choosing one of these is now also leaning toward a payments company. [Lago](https://getlago.com/pricing) still sells on its own.

## Where the buyer gives themselves away

A company that's rebuilding its billing says so when it hires. I had the job boards of 148 startups searched on December 28, and six ads said it outright.

| Company | What the ad says |
|---|---|
| [Deepgram](https://jobs.ashbyhq.com/Deepgram/ea7228e9-02ec-4d6f-876c-17ad8ffec8bc) | "Lead the choice of billing platform" |
| [n8n](https://jobs.ashbyhq.com/n8n/163162f1-9873-45b4-932e-aff27beea78a) | "Lead the migration off Paddle Classic" |
| [E2B](https://jobs.ashbyhq.com/e2b/efc5fc81-83b7-40f6-8c00-a5a8bf508fe5) | Take over billing "end to end and redesign it" |
| [ElevenLabs](https://web.archive.org/web/20261023104446/https://jobs.ashbyhq.com/elevenlabs/e4e0450f-d139-4f8e-b210-2f326a680d90) | Move enterprise pricing and usage, and support "new payment providers" |
| [Suno](https://jobs.ashbyhq.com/suno/16c7d5bf-e43c-4319-bdfc-6a7dbdf58e43) | An "in-progress migration" of its billing |
| [Railway](https://jobs.ashbyhq.com/Railway/5f51771e-339f-49f9-8da2-e3c7179c7bad) | "Re-architect billing end-to-end" |

This is the best sign in the nine studies. The ad names the company, the problem costs money, and nobody writes it unless they have it. Timing is the weak spot. Suno's ad went up in March and says the move is under way, so that choice may already be made. Deepgram's is the one I'd call first, because it says the choice hasn't been made.

It also shows I had the buyer wrong. I'd described a founder with a handful of staff. The person choosing a billing system is somebody hired to own it, at a company that has grown past its first one.

## What an investor would ask

How big is it? Businesses ran $1.9 trillion through Stripe in 2025. Staff sold shares at [a $159 billion valuation](https://stripe.com/newsroom/news/stripe-2025-update) in February 2026.

Where is it putting its money? On AI companies. After Metronome it agreed to buy [OpenRouter](https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter), which sends requests to different AI models.

What could go wrong? The fastest-growing customers want more than one payment company. ElevenLabs is hiring for exactly that.

## What would prove me wrong

Stripe usually publishes a yearly letter in February. If the next one says those extra products missed $1 billion, or stops giving the number, I've made too much of them.

For the job ads, look at the six companies again at the end of June 2027. If most of them kept the billing system they had, the ads didn't show a buyer.

## What I got wrong

- I called Stripe's products a coherent stack. Its own documentation lists the gaps.
- I named Orb as an independent rival. Adyen's purchase was about to close.
- I said the homepage doesn't show what each customer uses. It does, for several of them.
- I said salespeople should know one particular technical event by name. It belongs to an older way of building that Stripe now points most people away from.
