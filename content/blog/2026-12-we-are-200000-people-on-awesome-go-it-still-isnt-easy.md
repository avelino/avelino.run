---
date: "2026-12-17"
draft: false
title: "We are 200,000 people on awesome-go. It still isn't easy"
tags: ["open-source", "awesome-go", "golang", "maintainers", "community"]
description: "awesome-go passed 200,000 stars. Getting here wasn't easy, and it still isn't, with 73 pull requests open. What twelve years of maintaining the list taught me about answering people, saying no and sharing the right to say yes."
url: "/we-are-200000-people-on-awesome-go-it-still-isnt-easy"
---

awesome-go passed 200,000 stars on GitHub today. When we passed 75,000 in February 2022, [I wrote](https://avelino.run/we-are-more-than-75000-people-awesome-go/) that I had meant to write that post since we reached 10,000. I kept putting it off because the number kept growing. I never wrote the 10,000 post. This is the 200,000 one.

The latest change on `main` is [PR 7000](https://github.com/avelino/awesome-go/pull/7000), which adds river to the Messaging section. It was opened today by Zacarias-thequimo and merged a few hours ago. That's a normal day on the list. Someone sends a library, someone checks it, the README gets one more line. It's been like that since 2014, and the counter says 200,000.

Getting here wasn't easy, and it still isn't. Even so, it's possible to keep delivering good work for the community.

## The fun passes, the responsibility stays

[In 2018](https://avelino.run/keeping-open-source-projects-awesome-go/) I wrote that the beginning of any project, especially an open source one, is extremely fun for a developer. Over the years the fun passes, and what's left is the responsibility of keeping it going.

awesome-go started on July 6, 2014, inspired by awesome-python. I looked for a list like that for Go, didn't find one, and made it. The first commit had three categories. Then I messaged a few friends who used Go at work and asked which libraries they used day to day. It was a Markdown file. In 2022 I called it a "no code" project, and I was still surprised that more than 2,000 people had contributed to it.

The volume of pull requests grew until reviewing them by hand was impossible. That's when we wrote tests for the README: alphabetical order, no duplicated links, a dash between the link and the description. Work the maintainers used to do by eye went to CI, on every open pull request.

In the same 2018 post I said I had always thought the hard part of keeping an open source project alive was writing code. I had been wrong about that for years. The hard part is building a community, training new leaders and writing documentation so new people can join. I still agree. I'd add one thing I learned later: the hard part is also answering people when you don't feel like it.

In 2017 I emailed the Go team proposing to move the repository to the golang organization. After a few exchanges they explained the problem. Under golang, awesome-go would stop being a community list and start looking like a list of packages approved by the core team. That was never the point of the project, so it stayed where it was.

In May 2024 I wrote in my notes that awesome-go is a project I'm proud of for the community it built. I also wrote that it's not easy to motivate engineers to help maintain it. Reviewing PRs that change text, and checking by hand whether a project meets rules written years ago, is tedious work. What kept the maintainers motivated, I wrote, was looking at the impact on the Go community.

## The years I stopped answering

[In October this year](https://avelino.run/i-was-the-bottleneck-on-awesome-go/) I wrote about what those years looked like from outside.

In December 2023 I closed an issue without writing a word. The day after, Alex Bozhenko opened a discussion. He wrote that it was disappointing to see the issue closed without a word, and asked what my plans for the repo were. I didn't answer for almost three years.

By October 2026 around 200 pull requests were open, some waiting since 2025, a few for years. The `MAINTAINERS` file listed six people who no longer had access. `main` was red. None of that was a hard technical problem. It was a maintainer not showing up, and that maintainer was mostly me.

That week I went through the backlog one PR at a time. 14 were merged, 108 were closed with the reason written, and 8 went back to their authors with the exact change needed. 66 issues and discussions with no reply from a maintainer got an answer. The rule since then is that every PR gets an answer: merge, ask for a change, or close with a reason.

## Two months later, the queue is shorter and still there

Before writing this I looked at the open pull requests, because a milestone post that only celebrates would skip the part that is still hard.

Since October 4, 175 pull requests were merged, coming from 124 different authors. 121 of those merges were done by me, and 54 by the auto-merge workflow, which only merges a README-only PR after a maintainer approves it. 73 pull requests are open right now. 28 of them were opened since October 4. The other 45 are older, and four have been open since 2022.

Some of those older ones are waiting on the author. On October 4 I went back to [PR 4561](https://github.com/avelino/awesome-go/pull/4561), "Add genjector to the list", opened in October 2022. I apologized for the wait and asked for a rebase, because the branch conflicted with `main`. It's still open. Others are waiting on us. On [PR 4629](https://github.com/avelino/awesome-go/pull/4629) I asked for a rebase on October 4 and said I'd merge once the checks passed. The quality check failed that evening because the description had no repo link, and on October 19 the author asked "are we good?". Nobody has answered since.

The `MAINTAINERS` file lists eight current maintainers, me included, and they are the same eight people who have write access today.

So the rule from October is working better than the silence before it, and it isn't fully kept yet. That's what I mean when I say it still isn't easy. The queue never ends. What changes is whether the person at the end of it hears back.

## What twelve years taught me about keeping a project alive

Answer, even when the answer is no. A PR that sits for a year is still a decision, it just wasn't written down. Closing with a reason respects the author's time more than leaving it open. And the reason matters as much as the decision. On October 29 I wrote in my notes that closing a PR with "doesn't follow the standard" takes ten seconds. Explaining why takes five minutes, and those five minutes are what makes someone come back as a contributor.

Give away the mechanical checks. Alphabetical order, duplicated links, whether the repo exists and has a release. A machine checks those the same way every time, and it doesn't get tired in October, when Hacktoberfest brings a wave of PRs. What stays with a person is the judgment of whether the library is good, maintained, and belongs on the list. Automating the boring part is what made it possible to keep curating at all.

Say no more often than feels comfortable. A list that accepts everything stops being curated, and curation is the only reason people use it. On December 8 I wrote that awesome-go has thousands of forks. People still come to the original because of more than ten years of maintainers reviewing every PR. The forks copy the text. They don't copy the review.

Make sure more than one person can say yes. On December 14 I wrote that on awesome-go the queue was never short on code, it was short on people allowed to say yes. When every decision waits for one maintainer, that maintainer becomes the limit of the project. I was that limit for years. A project lasts longer when the right to decide is shared, and when the list of who decides matches who does the work.

Accept that maintaining is a contract. On October 28 I wrote that the hard part was never accepting the code, it was accepting the maintenance that comes with it. While a project is only yours, experimenting straight on `main` is freedom. Once people depend on it, it becomes a contract nobody signed. Stars are people who bookmarked the list, and some of them come back to it every time they pick a library. That's the contract.

## If you're a few years into a project and tired of it

If you maintain something small and wonder whether it's worth staying for years, here's what I'd say.

There will be years when you're the one not showing up. I had those, and I wrote about them in public because hiding them didn't help anyone. Coming back is still possible after that. The people who opened PRs and waited are owed an answer, and giving it late is better than never.

Don't measure the project only by the counter. 200,000 is a nice number, and I never imagined the list would get here. But the number moved on days I was paying attention and on days I wasn't. What made the list worth using was the review behind each line, done by maintainers and contributors over twelve years.

And it doesn't have to be easy to be good work. It wasn't easy to get here, and it isn't easy now, with 73 PRs open and a few answers I still owe. The work is still worth doing, because someone looking for a Go library finds a list that people checked.

---

Thank you to everyone who starred the list, sent a library, reviewed a submission or maintained it along the way. That includes the years I wasn't paying enough attention.

If you maintain an open source project and it's hard right now, keep going. Answer the next PR, even if the answer is no.

More on open source in [Reporting a bug is contributing to open source](/reporting-problem-in-open-source-project-is-important-contributing-code/), [Why open source projects stop being used](/the-challenge-of-maintaining-open-source-projects-why-your-project-might-not-be-used-in-the-future/), [Contribute what you use](/contribute-what-you-use/) and [Open source governance as a reference for leading engineering teams](/open-source-governance-reference-leading-engineering-teams/). The list is on the [Go and open source topic page](/topics/go-and-open-source/).
