---
date: "2026-12-21"
draft: false
title: "2026 was the year building got cheap"
tags: ["year-in-review", "outl", "awesome-go", "ai-agents", "open-source", "vinellu", "calblend"]
description: "2026 was the year building got cheap for me. Deciding what to build, answering the people who use it and getting someone to pay for it didn't. What outl, awesome-go, agents, vinellu and calblend taught me about the part that stayed expensive."
url: "/2026-was-the-year-building-got-cheap"
---

2026 was the year building got cheap for me. An agent writes in an afternoon what used to take me a week, and I shipped more projects this year than in any year I can remember. outl, jbundle, an MCP CLI, calblend. The code was rarely the part that held things up.

What held things up was deciding what to build, answering the people who use it, and getting someone to pay for it. Those three didn't get cheaper. They got more expensive, because now every decision has more code waiting behind it.

This is what 2026 looked like from the projects I work on, and what each one taught me about the part that stayed expensive.

## outl, or why I only trust a product I use every day

[outl](https://outl.app) is a local-first outliner that keeps notes as plain Markdown. The repo went up on [May 24](https://github.com/outlmd/outl). Five days later I wrote about [building it on the Kleppmann paper](https://avelino.run/from-paper-to-outliner/) about highly available tree moves. In June I [replaced iCloud Drive with peer-to-peer sync](https://avelino.run/from-icloud-to-peers/) over iroh. In September [a page I deleted on my laptop came back on my phone](https://avelino.run/the-page-i-deleted-came-back/), and the bug was in how the tree got rebuilt from a log that had lost nothing.

By today the repo has 1,174 commits this year, 335 merged pull requests from 17 authors and 301 stars. The latest stable release, v0.14.0, went out on December 7.

The number I care about is smaller. Between October 25 and December 6, 23 issues came from 10 people other than me. I wrote about [what those six weeks taught me](https://avelino.run/code-is-still-the-means-six-habits-for-the-end/). Most of it comes down to one thing. A request is the user's best guess at a solution. They know what hurts. They rarely know where in the system it hurts.

In [issue 653](https://github.com/outlmd/outl/issues/653) a user asked for an encryption layer between the outl sync and iroh, with quantum resistant encryption. The real risk was someone recording sync traffic today and decrypting it years later. The only weak piece was the key exchange inside the TLS handshake that sync already used. Changing that one piece covered every connection, and it shipped in [PR 687](https://github.com/outlmd/outl/pull/687). If I had built the request as written, I would have shipped a new layer and left the weak piece where it was.

Using the product every day finds things no issue will, because nobody files a friction they learned to live around. It also has a blind spot. I work from the daily journal, and the fix for a key that sent you to yesterday instead of back from a tag page came from a user, not from me. Daily use is one way of working. Other people's workflows are tests you can't write yourself.

The habit I'd pass on is to measure the wait for the first answer, not the time to close. The 13 user issues closed in those six weeks took a median of 4.2 days. But 6 of the 10 still open had no comment from me. Issue 653 waited four days and fifteen hours for a first reply, and the code merged about three hours after that reply. Time to close only counts the issues that went well. The wait before anyone says a word is what decides if the person comes back with the next problem.

On December 13 I published the structure of my workspace as a template, [avelino/avelino-outl](https://github.com/avelino/avelino-outl), with none of my notes in it. Publishing it [found a bug](https://avelino.run/questions-as-todos-tasks-as-queries/) in outl itself. The 17 TODO lines of the interview template were showing up in my task list as if I owed myself 17 things. Showing your setup to other people is also a way of testing it.

## awesome-go, or answering even when the answer is no

awesome-go passed 200,000 stars on GitHub on December 17. I've maintained the list since 2014, and [I wrote about the milestone](https://avelino.run/we-are-200000-people-on-awesome-go-it-still-isnt-easy/) the same day.

The part of the year I'm less proud of came before that. In December 2023 I closed an issue without writing a word. The next day a contributor opened a discussion saying it was disappointing, and asked what my plans for the repo were. I didn't answer for almost three years. By October 2026 around 200 pull requests were open, some waiting since 2025 and a few for years. [I wrote about it](https://avelino.run/i-was-the-bottleneck-on-awesome-go/) and answered that discussion. He was right.

None of that was a hard technical problem. The list is a Markdown file. What broke was a maintainer not showing up, and that maintainer was mostly me.

Since October the rule is that every pull request gets an answer. Merge it, ask for a change, or close it with a reason. Since October 4, 175 pull requests were merged, from 124 authors. When I wrote the 200,000 post, 73 were still open, and four of them had been open since 2022. On [PR 4629](https://github.com/avelino/awesome-go/pull/4629) the author asked "are we good?" on October 19, and nobody had answered. So the rule is working better than the silence before it, and it isn't fully kept yet.

Three things from those twelve years apply to any project people depend on.

A pull request that sits for a year is still a decision. It just wasn't written down. Closing with a reason respects the author's time more than leaving it open, and the reason matters as much as the decision. Closing with "doesn't follow the standard" takes ten seconds. Explaining why takes five minutes, and those five minutes are what makes someone come back.

Give the mechanical checks to a machine. Alphabetical order, duplicated links, whether the repo exists. What stays with a person is the judgment of whether a library is good, maintained and belongs on the list.

Make sure more than one person can say yes. On awesome-go the queue was never short on code. It was short on people allowed to say yes. When every decision waits for one maintainer, that maintainer becomes the limit of the project. I was that limit for years.

When writing code gets cheap, more people send more pull requests. Knuth paused error reports on his books because readers using LLMs were sending them faster than he could check. The reports got cheaper to write. Checking them didn't. Maintainers are living the same thing.

## Agents, or keeping the decision with a person

For months my schedule ran through a daemon I built for myself, [dotagent](https://github.com/avelino/dotagent). A launchd agent on the Mac read a folder of manifests and fired twenty-one jobs, with retries, heartbeats and Telegram alerts.

The status said everything was fine. The audit log disagreed. One cost job had been failing since July and still reported ok. Meeting prep had stopped writing anything useful months earlier because the people map was empty. Closing the lid froze writes that depended on the laptop. The daemon was honest about individual runs and dishonest about the system.

In November [I retired it](https://avelino.run/retired-the-agent-on-my-laptop/) and moved the jobs to a desk of specialized bots I talk to in plain language. Each bot has a short scope and a short list of things it refuses. The writer drafts posts and never publishes. The FOSS bot opens pull requests and does the first review. Nobody merges but me, and I still approve anything that sends a message, spends money or deletes something.

The upgrade was ownership, not more autonomy. One process that runs everything has no owner for each job, so a silent failure can sit for months behind a green status. A named owner with a narrow scope makes the failure somebody's problem.

The same logic applies to where the model sits in a pipeline. In [Don't make the LLM the classifier](https://avelino.run/dont-make-the-llm-the-classifier/) I wrote about Amazon replacing Claude Sonnet 4.6 with a decision model for labeling tickets. Same quality, and about $500 per million tickets instead of $22,200. It reminded me of a ticket classifier prompt I wrote in January 2025, where the labels kept coming back wrong. The fix wasn't a bigger model. Someone sat down with the support team and reviewed the list of tags we were feeding the prompt. In both cases the hard part was the list of labels, which is a decision a person makes.

If you run agents, write down who owns each job, what each one is not allowed to do, and which steps always wait for you. Mine are sending, spending, deleting and merging.

## vinellu and calblend, or launching is not selling

In October I wrote that [I said I'd never start a company again, and I was wrong](https://avelino.run/start-a-company-again/). vinellu started as a list of wines my wife and I wanted to drink again. Samara is the CEO and the founder. I'm the founder advisor who writes the code.

Writing the code was the easy part. On December 17 [I opened our numbers](https://thesamba.capital/with-founders/gmv-is-not-revenue-vinellu-2026-12/) on The Samba Capital. The stores on vinellu.shop sell about R$ 80,000 a month. That's GMV, not vinellu's revenue. vinellu earns a payment processing fee of 7% to 15% when a store sells, which comes to R$ 5,600 to R$ 12,000 a month.

November was our biggest month of Google Ads spend, R$ 26,042.51. Conversions were going up on the dashboard, and most of them were app installs, not purchases. Spreading ad spend over every sale, November came to about R$ 146.31 per sale, more than twice the top of the fee one sale brings in. In November we put in between R$ 17,661.06 and R$ 24,061.06.

What I took from that is a habit for any technical founder. Separate GMV from revenue from day one. Compare the cost of acquiring a sale with what you earn per sale, not with the ticket. And decide what counts as a conversion before you look at the dashboard. We're putting money in on purpose, because a business needs sales, and sales need time and investment. The deploy only makes the product available.

[calblend](https://calblend.app) reached the App Store on December 13. It puts work, family and client calendars in one week, reads them straight from the device, and has no calblend account and no server in the middle. It's free with one calendar, with 30 days of Pro to try. I built it for myself, because the same invite kept landing in different calendars. Getting it into the store took the engineering. Whether people keep it after the 30 days is a different question, and the changelog won't answer it.

## What I'm taking into 2027

I published 54 posts on avelino.run this year. On December 14 and 15 the site moved to a new reading theme, built in the repo, with the home and the archive split into essays and notes. Writing is where I find out if I understood what I did, and most of the lessons above showed up while I was writing about them.

For 2027 I want to keep three rules.

Write down the decision, including the no. A pull request, an issue or a feature nobody answered is a decision too, and the person waiting can't see it.

Keep a person on the judgment. Give the mechanical checks to machines and agents, and keep the call on what belongs, what ships and what gets merged.

Count what you keep, not what you shipped. A deploy, a star count and a dashboard conversion all look like progress. The question is what the work left behind for the people using it.

Building got cheap this year. Deciding, answering and selling didn't.
