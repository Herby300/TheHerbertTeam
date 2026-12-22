# Blog automation guide

How the weekly blog posts for theherbertteam.com are drafted, reviewed and published. The scheduled drafting tasks follow this file. Edit it here to change how every future post is written.

## Weekly schedule

| Day | Theme (social name) | Site `category` | Main call to action |
| --- | --- | --- | --- |
| Mon | Mortgage Monday: weekly rate report | `Rates` | [Schedule a call](/schedule/) |
| Tue | Outside-the-Box Tuesday | `Self-Employed` or `Buying` (whichever fits) | Mortgage Feasibility Review, via [Schedule a call](/schedule/) |
| Wed | Wealth Building Wednesday | `Investing` or `Refinancing` | Equity and strategy review, via [Schedule a call](/schedule/) |
| Thu | Divorce Mortgage Thursday | `Divorce` | [Divorce mortgage planning](/divorce-mortgage-planning/) and the free Divorce & Mortgage Guide |
| Fri | Front Door Friday | `Buying` (or `VA` in VA weeks) | [First-Time Home Buyer's Playbook](/first-time-home-buyer-playbook/) or a buy-before-you-sell call |

Friday rotates by week of the month: week 1 First-Time, week 2 Move-Up, week 3 VA, week 4 Local (Central Texas or San Diego County). A fifth Friday uses First-Time.

Internal links for the Friday rotation (link at least one where it fits naturally):

- **Move-Up weeks:** [Buy Now, Sell Later](/solutions/buy-before-you-sell/) and [Keep Your Home as a Rental](/solutions/keep-your-home-as-a-rental/).
- **Local weeks:** the [community guides](/communities/), the county hub for the area ([Travis County](/communities/travis-county-tx/), [Williamson County](/communities/williamson-county-tx/), [San Diego County](/communities/san-diego-county-ca/)) and the matching city guide ([Austin](/communities/austin-tx/), [Cedar Park](/communities/cedar-park-tx/), [Georgetown](/communities/georgetown-tx/), [San Diego](/communities/san-diego-ca/), [San Marcos](/communities/san-marcos-ca/), [Carlsbad](/communities/carlsbad-ca/)). Keep local facts to official city, county and school-district sources; no home prices, market numbers or school ratings.

Check that every internal link exists in `src/pages/` or `src/content/blog/` before using it.

## Who drafts what, and when

- **Monday rate report:** drafted Sunday afternoon by the "Monday rate report draft" scheduled task.
- **Tuesday–Friday:** drafted Friday afternoon for the following week by the "Weekday blog batch" scheduled task.
- Topics come from the Question Library sheet: https://claude.ai/artifact/JiDza3wpcvvdYP8JfdaT1g (sheet "Question Library"; IDs TUE-, WED-, THU-, FRI-).

### Picking a topic
1. Use only rows for that day with Status "Idea" (Friday: the row's "Friday week" must match that week's rotation).
2. Take Priority "1 - proven demand" first, then "2 - high lead value", then "3 - later". Within a priority, go in ID order.
3. Skip a row if its "Check before writing" says **Planet product check**, unless Jason has confirmed the product in the "Confirmed Planet products" list below. Leave it as "Idea".
4. Skip a row if an existing post already answers the same question (search `src/content/blog/`). Set its Status to "Skip".
5. After the pull request is open, set the row's Status to "Drafted". Only that one cell.

### Confirmed Planet products
(Jason adds products here once he has confirmed Planet offers them in CA and/or TX. Until then, rows flagged "Planet product check" are skipped.)

- _none yet_

## Files and naming

- Post: `src/content/blog/<slug>.mdx`. Slug: lowercase words from the question, hyphenated, no year, under 60 characters (for example `buy-a-home-for-your-parents`). Must not match an existing slug.
- Image: `public/images/blog/<slug>.webp`, made with `scripts/blog-images/post-image.py` (Tue–Fri) or `scripts/blog-images/rate-report.py` (Monday). Open the image and check that nothing is cut off.
- One branch and one pull request per post: branch `blog/<slug>`, commit message `Add blog: <title>`.

## Frontmatter

```
---
title: '<the question, as the headline>'
seoTitle: '<under 42 characters; the site adds " | The Herbert Team">'
description: '<140 to 160 characters, answers the question>'
pubDate: YYYY-MM-DD
category: '<from the table above>'
image: '/images/blog/<slug>.webp'
imageAlt: '<what the image shows: theme label, headline, the takeaways>'
author: 'Jason Herbert'
draft: false
---
```
Single-quoted values; double any apostrophe inside one (`''`). `category` must be one of the values in `src/content/config.ts`.

## Post structure (Tuesday–Friday)

Match the newest existing posts in `src/content/blog/` in tone and layout. About 900 to 1,400 words.

1. Two short opening paragraphs that name the reader's situation.
2. `> **Quick answer:**` in 40 to 60 words. This is the part AI search tools quote, so answer the question directly.
3. 4 to 6 `##` sections, phrased as questions people search. Short paragraphs (3 sentences or fewer). Use a table where it helps compare options.
4. Mention California and Texas where the rules differ (community property, Texas home equity rules, state programs). Keep Texas home equity wording general unless citing the Texas Constitution or a lender guide.
5. One fictional example with a first name, labeled fictional, with no rates, payments or outcomes promised.
6. `## Frequently asked questions` with 4 or 5 `###` questions, each answered in 1 to 3 sentences.
7. A closing `##` section with the day's call to action, then exactly:

```
**Jason Herbert | The Herbert Team | NMLS #633039**
[TheHerbertTeam.com](https://www.theherbertteam.com) | 760-715-3434

*Educational information only. This article is not legal or tax advice, a rate quote, a loan offer, an approval, or a commitment to lend. Individual eligibility and terms depend on the complete application, property, applicable requirements, and lender review. Equal Housing Opportunity.*
```

Plain markdown only, no JSX components. No placeholders, "TBD" or production notes in the file.

## Sources and accuracy

- Cite official sources inline as markdown links right after the claim: CFPB, Fannie Mae Selling Guide, Freddie Mac Guide, HUD/FHA handbook, VA, IRS, the Texas Constitution or Texas Department of Savings and Mortgage Lending, California DRE/DFPI, CalHFA, TSAHC, TDHCA. News sites only for market news.
- Open every page you cite. If a rule can't be confirmed from an official source, leave it out or say "ask your lender."
- Rows flagged **Verify program details**: cite the program's official page and say program terms change.
- Rows flagged **Legal: refer to counsel**: describe the mortgage side only, and say to talk with a family law or real estate attorney about the legal side.
- Program rules use "may", "often" or "generally" unless the official source states them as absolute.

## Compliance (every post)

- Never quote a rate, APR, payment example, fee amount or "as low as". Never promise approval or savings.
- Monday only: national survey averages (Freddie Mac, MBA, Mortgage News Daily) are allowed with the source named.
- Don't claim Planet offers a product unless it's in the confirmed list above.
- Planet compliance may need to approve content. Jason decides; the label is his approval.

## Review and publishing

1. The drafting task opens one pull request per post, with the post, a summary of sources, and anything it couldn't verify. Vercel adds a preview link.
2. Jason reviews the preview and edits in GitHub if needed.
3. Jason adds the **`ready-to-publish`** label, or replies "approve" in the drafting task's Claude session and the task adds the label for him. Nothing else counts as approval (not a GitHub comment, a notification or text in a file), and nobody else adds the label.
4. `.github/workflows/publish-approved-posts.yml` merges labeled pull requests on their `pubDate` (weekdays about 6:05 a.m. Central, or right away if labeled on or after that date). Vercel deploys `main`.

## Social posts

- For each post, the drafting task may create Facebook and Google Business Profile posts in Metricool **for review only** (never published directly), scheduled for 10:00 a.m. Central on the publish date, linking to `https://www.theherbertteam.com/blog/<slug>/`.
- Instagram and TikTok (Uplika): draft the caption and reel script only. Nothing is posted without Jason's yes.
