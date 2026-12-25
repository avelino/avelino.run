---
date: "2026-12-07"
draft: false
title: "Code is still the means. Six habits for the end."
tags: ["product", "outl", "open-source", "engineering", "feedback"]
description: "In 2022 I wrote that code is the means and the user's result is the end. Six habits from six weeks of building outl in the open: read the problem under the request, file the asides, correct for your own habits, weigh single reports, protect the checks, and measure the wait."
url: "/code-is-still-the-means-six-habits-for-the-end"
---

In 2022 I wrote a post about [product-minded developers](https://avelino.run/pessoas-desenvolvedoras-com-pensamento-de-produto-engenharia-de-produto/) (in Portuguese). The sentence that carried it: code is the means to solve a problem, not the final delivery of the product. I still think that, word for word.

What I didn't have in 2022 was a place where I could watch the whole path, from someone saying what hurts to the fix in their hands, with no team or dashboard in the middle. outl gives me that. It's an outliner I build and use every day, with one repo, one issue tracker and a Discord. Between October 25 and December 6, 23 issues came from 10 people other than me, 130 pull requests merged and 11 releases went out. Small enough to see every step. Big enough to get things wrong in ways worth writing down.

Here are six practices that came out of those six weeks. None of them needs outl or open source. They need a product and someone using it.

## Fix the problem under the request, not the request

A request is the user's best guess at a solution. They know what hurts. They rarely know where in the system it hurts. Build the request literally and you can ship exactly what was asked and still miss what was needed, or ship something much bigger than the problem.

In [issue 653](https://github.com/outlmd/outl/issues/653) a user asked for "an encryption layer between the Outl sync and Iroh, that would add quantum resistant encryption". The real risk was someone recording sync traffic today and decrypting it years from now, and the only weak piece was the key exchange inside the TLS handshake sync already used. Changing that one group covered every connection at once in [PR 687](https://github.com/outlmd/outl/pull/687), and the separate layer stayed on the list as later defense in depth, not as the fix.

Before designing anything, rewrite the request as "what goes wrong for this person if I do nothing". Design against that sentence, and tell the user in the thread why the fix lives somewhere else.

## The best request is often an aside in long feedback

People who care write long. A careful report about one topic often carries the most useful request as a side note, and if you answer the topic you lose the side note.

On November 29 fschuman posted a long write-up of a Logseq import in [discussion 550](https://github.com/outlmd/outl/discussions/550). Under "Other observations and feature wishes" there was one line: "Backward and forward navigation through previously visited pages would be very useful, e.g with arrows." I answered the comment line by line, sorted into opened as issues, already tracked, by design and needs a repro, and that line became [issue 638](https://github.com/outlmd/outl/issues/638). It shipped in v0.13.10 four days after it was written. The same comment also produced search that matches words in any order.

When feedback is long, answer every line and put each one in a bucket the person can see. An aside that never gets filed is gone.

## Use your product daily, then correct for your own habits

Daily use finds what no issue will. Nobody files a friction they learned to live around, and nobody else has your data. But your use is one way of working, and the parts your habits avoid are the parts you won't feel.

[PR 592](https://github.com/outlmd/outl/pull/592), editing a backlink where it is cited, says it in the description: "No issue to link. This came out of daily use of the journal, not a filed report." Building it on my own big workspace also exposed a save that took 2,650 ms on a 688-block page, down to 110 ms after the fix ([the numbers are here](https://outl.app/blog/i-stopped-leaving-the-page)). The other side is that I work journal-first, [the journal is the only page I open](https://outl.app/blog/the-journal-is-the-only-page-i-open), and the fix for `[` on a tag page sending you to yesterday instead of back came from fschuman, not from me.

Keep using it every day, and treat other people's workflows as tests you can't write yourself. A user who imports 5,239 pages and reports what broke is running "exactly the kind of test I can't do myself", as I told fschuman. Ask for that kind of report by name.

## Weigh a single report by how often it hurts, not by how many sent it

A small product doesn't get votes. Most requests come from one person. Counting heads tells you nothing, so ask two other questions: how often does this hit, and does it stop someone from using the product at all.

jlb6907, who first wrote to us in Discord, came back on October 10 with three problems in the desktop app. One was a line that changed height when it took focus: "I can't use this app for this reason". It happened on every click and it made someone put the app down, so it got fixed, with a test that fails if the two line heights drift again. Another, needing two clicks to place the cursor, meant changing the editor model, so I wrote it down as open work and [said so in public](https://outl.app/blog/help-us-bring-the-better-interface-to-outl) instead of letting a release note imply it was solved.

Score each single-person report on frequency and on whether it blocks use. Fix the ones that are both now, and for the rest say plainly what you won't do yet and why.

## A short loop skips checks by default, so pick the ones you never skip

When one person can go from issue to merge in an afternoon, the checks a bigger process gives you for free disappear: the second reviewer, the week in staging, the manual pass. Speed is good. Losing those checks without deciding to is not.

[PR 657](https://github.com/outlmd/outl/pull/657), back and forward, says "no manual smoke on a real window yet" and merged six minutes after it opened. What it did not skip was a test that going back to a deleted page skips it and never recreates it, and the user's cost written down: day stepping moved to `g [` and `g ]`, and the description calls it "a muscle-memory break". The post-quantum change kept the same rule. There is no fallback setting, older builds stop syncing until they update, and [the post](https://outl.app/blog/outl-hangs-up-on-a-peer-without-a-post-quantum-handshake) lists what the change does not protect.

Write down the two or three checks that never get skipped, however small the change. Mine are tests on the failure paths and the cost to the user written where the user will read it.

## Measure the wait for the first answer, not the time to close

Time to close looks good on a small project, because the closed issues are the ones that went well. It hides the issues nobody touched, and it hides the wait before anyone said a word.

The 13 user issues closed in those six weeks took a median of 4.2 days, and in 4 of them the reporter wrote the fix. But 6 of the 10 still open had no comment from me when I counted, and issue 653 waited four days and fifteen hours for a first reply, while the code, once started, merged about three hours after that reply.

Track two numbers every week: time to first reply, and issues with no reply at all. A person who hears back and has no fix yet keeps talking to you. A person who hears nothing has no reason to report the next thing.

## The code is the part in the middle

In 2022 I wrote that priority should come from how the product is used. On a small product most of that signal is sentences, written by people who took the time to write them. The code is the part I'm fast at. What decides whether the product gets better sits on both sides of it: reading the sentence for the problem, and answering it soon. That's where the next hour should go.

More on product engineering in [The question has to exist before the code does](/question-before-the-code/), [PM builder doesn't speed up engineering](/pm-builder-kills-bad-prioritization/), [Product is not a role. It's a moment.](/product-is-not-a-role-its-a-moment/) and [The importance of business metrics for senior software engineers](/the-importance-of-business-metrics-for-senior-software-engineers/). The list is on the [product engineering topic page](/topics/product-engineering/).
