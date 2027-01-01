---
date: "2026-12-23"
draft: false
title: "AI didn't start a new direction. It sped up the one already going"
tags: ["ai", "stack-overflow", "engineering", "product", "security"]
description: "AI did not start a new direction. It sped up the one already going. Stack Overflow was already losing questions for eight years before ChatGPT, and the same push shows up in code review, product decisions and security."
url: "/ai-didnt-start-a-new-direction"
---

AI did not start a new direction. It sped up the one already going.

On October 29 a post hit the top of Hacker News. Stack Overflow was getting fewer than a thousand questions a month. The draft I wrote that day for LinkedIn opened with one line. AI didn't kill Stack Overflow. It only gave the last push.

I still think that, and the numbers since then made the case stronger. They also made it bigger than one website. The same push shows up in code review, in product decisions and in security.

## A curve that was already falling

Stack Overflow peaked in March 2014, with [207,169 new questions](https://marked-as-duplicate.surge.sh/so-questions/) that month. In November 2022, the month ChatGPT launched, it got 109,117. That is already 47% below the peak, eight years before ChatGPT existed.

In November 2026 it got 800.

The easy version of this story starts in November 2022. The honest one starts in 2014. Between those two dates the site lost almost half of its monthly questions, and none of that loss came from AI. In May 2025, Gergely Orosz wrote about it in [The Pragmatic Engineer](https://blog.pragmaticengineer.com/stack-overflow-is-almost-dead/). He places the start of the decline in 2014. That is the same year Stack Overflow made moderation much more efficient. His own conclusion was close to mine. Even without LLMs, he wrote, the site might have faded anyway, and LLMs had certainly accelerated its fall. In the Hacker News thread, most people didn't blame ChatGPT either. They remembered questions closed as duplicates when they weren't, moderators answering with contempt, and answers from 2012 that nobody was allowed to update. One comment said it was a site about helping people where nobody seemed interested in helping people.

There is a second piece of evidence that the fall was faster than the general trend. John Pospisil published a [pre-registered analysis](https://johnpospisil.github.io/stackoverflow-decline/) in October 2026. He compared Stack Overflow with 15 non-technical Stack Exchange sites. From December 2022 to September 2026, new questions on Stack Overflow averaged 72% below what those sites predicted. The gap grew every year, from 34% below in 2023 to 92% below in 2026.

Readers didn't disappear at the same speed as questions. A [Growtika analysis](https://growtika.com/blog/stackoverflow-research) of Ahrefs data for the US found that the keywords Stack Overflow ranked for fell 87% between February 2022 and early 2026. Estimated organic traffic stayed close to the 2022 level. About 1% of its ranked pages, 6,988 of 700,797, carried 59% of that traffic, mostly git commands and Python basics. People still came to read. They stopped coming to ask.

The company tells a different story from the site. Prosus reported record Stack Overflow revenue of $129 million for the fiscal year that ended in March 2026. That year also brought its first positive adjusted operating profit, $1 million. In the half year from April to September 2026, revenue fell 12% in dollars, to $57 million. Over the years Prosus also wrote down about $1.46 billion of goodwill from the acquisition. The archive became something to license to AI companies. The place where people produced that archive kept shrinking.

## Why friction decides the speed

Every product, process or habit runs on two things. One is the value it gives you. The other is the cost of getting that value somewhere else, or of skipping it. That cost is friction. It can be a queue, a form, a login, the fear of looking dumb in public, or simply not knowing a better way.

While friction is high, a weak experience survives. People put up with a rude comment because the answer was still the best one on the internet. A slow review process survives because writing the code took longer anyway. A security hole survives because finding it took a skilled person a week.

When the friction drops, the value is all that's left to judge. AI dropped a lot of friction at once. Asking a model is faster than searching, and the model doesn't close your question as a duplicate. Writing code got cheap. Writing a security report got cheap. So anything that lived mostly on friction started losing people at the speed the friction disappeared.

This is why I say AI accelerates instead of creating. The direction was already there. The decline of Stack Overflow had a cause before 2022, and that cause kept working. AI removed the reason to tolerate it.

The same works in the other direction. If something already gave real value, lower friction brings more of it. More people send pull requests, more users report bugs, more teams try an idea that used to be too expensive to try. The speed goes up either way. The direction comes from before.

## The same push in engineering, product and security

Code is the one I feel every week. I wrote in June that [reviewing is not understanding](https://avelino.run/reviewing-is-not-understanding/), because writing builds the theory of the program and reviewing only recognizes its shape. That gap existed long before AI. Code written by someone else always arrived without the theory in your head. What AI changed is the volume. An agent writes in an afternoon what used to take a week. So the gap between the code in the repo and the understanding in the team grows much faster. The gap was always there. AI just widens it faster.

On [awesome-go](https://avelino.run/i-was-the-bottleneck-on-awesome-go/), which I've maintained since 2014, the queue was never short on code. It was short on people allowed to say yes. I went almost three years without answering a contributor who asked what my plans for the repo were. By October 2026 around 200 pull requests were open. When writing code gets cheap, more people send more pull requests. A maintainer who was already the bottleneck becomes a bigger one. In the year in review I also mentioned that [Knuth paused error reports on his books](https://avelino.run/2026-was-the-year-building-got-cheap/). Readers using LLMs were sending them faster than he could check. The reports got cheaper to write. Checking them didn't.

Product has the same shape. [Building got cheap this year](https://avelino.run/2026-was-the-year-building-got-cheap/). Deciding what to build, answering the people who use it and getting someone to pay for it didn't. A team that shipped features nobody asked for could hide it for a while when each feature took a month. Now the same team ships the wrong thing in a week, and does it again the next week. AI didn't make that team worse at product. It made the cost of being bad at product arrive sooner.

The same push lands on the product person. When building a feature took weeks, there was room for someone who turned requests into tickets and kept the backlog moving. That person could write long specs without using the product or talking to a customer. The wait for engineering hid the difference. A queue that moved slowly looked a lot like product work.

When building gets cheap, that wait disappears, and the difference shows up in days. Someone whose job was to carry requests from one side to the other loses the friction that made the role look necessary. The person who was already doing real product work becomes more decisive. That person understands the business and uses the product every day. They talk to the people who use it, cut what doesn't create value and know how to say no. In 2022 I wrote that [code is the means, not the end](https://avelino.run/code-is-still-the-means-six-habits-for-the-end/). I still think that. A request is the user's best guess at a solution, and someone has to find the problem under it. In May I wrote that [the bottleneck was never the speed of writing code](https://avelino.run/pm-builder-kills-bad-prioritization/). It was the speed of finding out what's worth coding. AI made writing faster. It didn't make that judgment for anyone.

Security is where the push is easiest to measure. Every non-trivial system has holes, and [I wrote in November](https://avelino.run/every-app-has-a-hole-the-reports-got-better/) that AI made them cheaper to find. The bugs were there before. What changed is that a capable student with a model can turn ordinary recon into a writeup you can act on in an afternoon. Daniel Stenberg, who maintains curl, described the later stage as high volume and high quality. The attacker has the same tools and doesn't file a report. A team that postponed security because finding holes was expensive lost that protection.

## What I'd do with this

The useful question is which way this was already going, and what was holding it in place. Asking what AI will change here comes after that.

For anything you own, a product, a process, a community or a codebase, I'd ask three things.

What was the trend before 2023? If questions, usage, contributors or quality were already sliding, AI is probably speeding up that slide, and fixing the AI symptom won't fix the cause.

What friction kept people here? If the answer is a queue, a lack of alternatives or the effort of switching, assume it is going away. Then the only thing left is the value.

Where does the speed land on a person? More pull requests, more reports and more code all end up in someone's queue. That queue was often the real bottleneck before, and it gets worse when everything around it gets faster.

For Stack Overflow, the cause worth fixing was never the chatbot. It was the experience of asking. The last line of that October draft still holds for any community. A technical community dies the day a newcomer feels dumb for asking.

That draft had one more worry, and the numbers since then didn't answer it. The models learned from millions of answers that people wrote for free, in public. If nobody asks in public anymore, the next generation of models learns from what? And where does a junior developer see two people disagree about the best solution?

---

AI didn't give Stack Overflow a new direction. The site had been walking that way since 2014. AI made the walk a lot shorter.

The next time something breaks fast after AI arrives, look at the years before it arrived. The direction is usually already there.

More on AI and agents in [Don't make the LLM the classifier](/dont-make-the-llm-the-classifier/), [Most AI agents don't need AI in the loop](/most-ai-agents-dont-need-ai-in-the-loop/), [I retired the agent that lived on my laptop](/retired-the-agent-on-my-laptop/), [AI tools have a cost problem](/ai-cost-discipline/) and [Developer resistance to AI in programming](/developer-resistance-ai-programming-psychology-data/). The list is on the [AI and agents topic page](/topics/ai-and-agents/).
