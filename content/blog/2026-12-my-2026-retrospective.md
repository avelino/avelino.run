---
date: "2026-12-30"
draft: false
title: "My 2026 retrospective: what I built, maintained and archived"
tags: ["year-in-review", "product", "open-source", "ai", "outl", "prest", "vinellu", "calblend"]
description: "My 2026 retrospective on the open source and private software I built, maintained and archived, and how daily use changed those projects."
url: "/my-2026-retrospective"
---

In March I wrote a command line tool called mcp. By November, most of its open issues were about a proxy I had added on the second day. I hadn't planned to run a proxy. With AI I could write a first version of a project much faster this year, and then I had to live with what people did with each one. A few of those projects are archived now, and I'm including them here.

On December 21 I wrote that [2026 was the year building got cheap](https://avelino.run/2026-was-the-year-building-got-cheap/). [Two days later](https://avelino.run/ai-didnt-start-a-new-direction/) I argued that AI mostly speeds up a direction that already existed. Below is what that looked like across my open source and private projects.

## Open source: the product after the first version

[mcp](https://github.com/avelino/mcp) started on March 15 as a CLI that turns MCP servers into terminal commands. The next day I added a proxy. Each MCP client starts all of its configured servers, so ten servers and three sessions meant thirty idle processes. The proxy runs one process per server and shares it among clients. It also keeps the credentials in one place and decides, for each person, whether they can read or write.

Sharing changed what a bug cost. When a client gives up on a long tool call, it sends a cancellation. My code expected every incoming message to have an id, and a cancellation doesn't have one, so the proxy dropped every cancellation it received. On my laptop I never saw it. When I gave up on a call, I closed the terminal and everything died with it. With many clients on one shared proxy, the backend kept running and kept billing per call. That went on for eight months. When I [wrote about it in November](https://avelino.run/mcp-cli-became-a-proxy/), Cloudflare had counted 196,270 requests through the proxy in a single day.

Meanwhile I spent months on documentation, a Homebrew tap and a release pipeline for the CLI, while the proxy's documentation sat in a long guide. In November, seven of the twelve open issues started with `serve:`. I kept the CLI because I still use it to debug the proxy. Calling a tool directly with `mcp <server> <tool>` tells me which side is failing.

To catch this earlier in your own project, take the last twenty bugs and requests and group them by the part of the product they touch. Compare that with the first paragraph of your README and with where you spent last month. If they don't match, you have either a documentation problem or a priority problem. Then look at the assumptions in your tests. A test that closes the whole process at the end won't find what happens when several users share it.

I started [outl](https://outl.app) in May, a local-first outliner where Markdown files are the notes. In November I moved my own notes to it. I already covered the sync and the user issues in the December 21 post. Contributors and I added a plugin registry and agent skills, and I wrote plugins for Oura and Todoist. In December I also published my workspace as a [template](https://github.com/avelino/avelino-outl). On December 30, outl arrived on the [App Store](https://apps.apple.com/us/app/outl-outliner-daily-notes/id6775025121). Because iOS doesn't allow just-in-time compilation for downloaded code, [outl runs plugins on an interpreter](https://outl.app/blog/what-outl-had-to-adapt-before-apple-accepted-it-on-the-app-store).

## Open source: older projects with existing users

[pREST](https://github.com/prest/prest) started in 2016 as a way to put a REST API in front of a PostgreSQL database. In July 2026 [Arthur Silva](https://github.com/arxdsilva), who wrote most of the year's commits, and the other contributors released v2.0.0 with support for several databases. After that came an MCP endpoint in July and a native MySQL adapter in October. On December 29 a SQLite adapter was merged.

The first MCP endpoint was read only. An agent could list tables and select rows, and the same permissions decided which tables it could even see. The MySQL adapter reuses the REST operations and the same access control file as PostgreSQL. The [MySQL documentation](https://docs.prestd.com/databases/mysql) lists where MySQL differs, such as no `RETURNING`, instead of pretending both databases behave the same.

Until [v2.8.2](https://github.com/prest/prest/releases/tag/v2.8.2), released on December 28, a read without pagination returned the whole table. Since that release, the default limit is 10,000 rows. A client that depended on receiving everything in one response now gets a partial table unless it uses pagination or raises the limit. My own commits on pREST this year were mostly security and CI fixes.

I'd start any new agent interface the same way, with read access and the existing permissions. One test should run the same permission check through every interface, old and new. The differences between backends belong in the public docs. When a default has to change, the migration notes should come before the changelog, because some user has built a script on the old default.

[ChronDB](https://github.com/avelino/chrondb), my database that stores every version of its data in Git, had the same kind of constraint. In January I wrote about [calling it from other languages through GraalVM](https://avelino.run/chrondb-polyglot-ffi-clojure-graalvm-native-image/). Later, a project of mine that runs ChronDB reached 100 GB on disk. Each document write created a commit, and ChronDB never packed those Git objects. [The vacuum I wrote on December 1](https://avelino.run/chrondb-vacuum-deletes-nothing/) repacks the store and keeps every version, because the history is what people use ChronDB for.

On [awesome-go](https://github.com/avelino/awesome-go), which I have maintained since 2014, most of this year's commits came from contributors. The list passed 200,000 stars in December, and I wrote about [why maintaining it is still hard](https://avelino.run/we-are-200000-people-on-awesome-go-it-still-isnt-easy/). For anyone who wants to support my open source work, [GitHub Sponsors](https://github.com/sponsors/avelino) is the way to do it.

I also contributed to [Crest](https://github.com/pauljoda/Crest), the Mac browser by [Paul Davis](https://github.com/pauljoda) that I use every day. One of my changes [selects the whole address when the iPhone address bar opens](https://github.com/pauljoda/Crest/pull/486). On December 14 and 15, this blog moved to [a new reading theme](https://github.com/avelino/avelino.run/pull/150), with essays and notes separated on the home page.

## Open source: what I archived and what I still maintain

In May I built dotagent, a daemon that ran on my Mac. It read a folder of manifests, each with a schedule and a script, and ran twenty-one jobs with retries and alerts. Morning briefings, inbox triage, calendar prep, cost reports, note sync. The status command said everything was fine. When I checked the audit log, one cost job had been failing since July while still reporting ok. Meeting prep had stopped writing anything useful because the map of people was empty.

On October 3 I listed the twenty-one jobs. The ones that needed judgment moved to agents with a narrower scope, and the deterministic ones became plain scripts that don't depend on my laptop staying open. I dropped the risky pieces, including a chat assistant that could run any binary on the machine. On November 9 I [archived dotagent](https://avelino.run/retired-the-agent-on-my-laptop/). I still needed the jobs to run. I didn't need that daemon to run them.

roam-tui ended for a simpler reason. I wrote it in February as a terminal client for my notes, and in April I added Markdown sync to it. Once I moved to outl, I didn't need it anymore. I archived it on November 15, and the README tells anyone still using it that they can fork it. In August I started [zer0](https://github.com/thezer0com/zer0), an open source browser on WebKit. That repo is archived too.

Other projects just got less work. [spuff](https://github.com/avelino/spuff), for temporary cloud development environments, had most of its commits in January. The last feature change was in February, and on December 7 I only updated dependencies and fixed linter warnings. [jbundle](https://github.com/avelino/jbundle), which I built in January to [package Clojure and Java apps as single binaries](https://avelino.run/jbundle-distributing-clojure-without-the-graalvm-pain/), moved to maintenance. In October a contributor added options for its startup banner, and I worked on cache and security fixes. Since then the changes have been security checks and dependency updates.

Two others kept changing. [airtraffic](https://github.com/avelino/airtraffic) began in March as a Firefox extension that sends URLs to the right container. In September its 2.0 release added Chrome tab groups, and in November another contributor added a rule to skip routing for some URLs. [mads](https://github.com/avelino/mads) started on a Thursday night in October. A model drafts a Google Ads account from a text file, and ordinary code checks the result against fixed rules before exporting it as paused campaigns. By the end of December another contributor and I were still adding features to it. I also published smaller utilities, [a Chrome extension to toggle the vertical tab bar](https://github.com/avelino/tabbar-shortcut-chrome) and, in December, [a CLI for the Wahoo ELEMNT RIVAL](https://github.com/avelino/wahoo-rival-cli) after Wahoo discontinued that watch.

[Meir Lehman wrote in 1980](https://en.wikipedia.org/wiki/Lehman%27s_laws_of_software_evolution) that software used in a real environment needs continuous change. I archived dotagent and roam-tui after I moved to other tools. For the automations that remain, I learned to open the actual output. The status command of dotagent was green while the cost job kept failing.

## Private products

I charge for private products, not for open source. vinellu began as a list of wines my wife and I wanted to drink again. Samara is the CEO and the founder, and she sells to wine retailers. I'm the founder advisor who writes the code, as I explained in [the post about starting a company again](https://avelino.run/start-a-company-again/). In 2026 we built the vinellu.com site, the vinellu.shop store for retailers, and [plugins that connect the wine catalog to Claude and ChatGPT](https://github.com/avelino/vinellu-plugin-ai). The app, the site and the shop share one Postgres database.

The catalog was one of the places where the first version cost me the most. I started from a public dataset where each row combined a wine label, a vintage and a critic. The same wine appeared as a dozen rows, and the year inside the title confused the label scanner. We split labels and vintages into two tables. Duplicates still came in from scrapers and from users scanning bottles, so a daily job merges them. Each merge ends by deleting a row. Once, that delete took data in other tables with it in production. Now every foreign key to a wine blocks the delete, and if someone adds a table without updating the merge function, the daily job fails. I'd rather have a failed job that I can see than a missing bottle in someone's cellar.

Stock changes through more than a dozen paths, including sales, cancellations, imports and the admin panel. Instead of adding logging to each path, [a database trigger records every change](https://avelino.run/vinellu-stack/). If you're adding features quickly with AI, put the rule in the one place every path goes through. List the tables or files that hold data your users would lose, and for each destructive operation check what else it deletes.

Having the store online didn't bring sales by itself. The stores on vinellu.shop sell about R$ 80,000 a month, and vinellu keeps a fee on each sale, as I showed in [the numbers I published on December 17](https://thesamba.capital/with-founders/gmv-is-not-revenue-vinellu-2026-12/). We have been putting money into getting buyers. A business needs sales, and sales need time and investment. Before building another feature for a paid product, write down who will sell it and how much you earn from each sale. Compare your acquisition cost with that amount, not with the price the customer paid.

[calblend](https://calblend.app), my calendar app for Mac, iPhone and iPad, reached the App Store on December 13. It keeps everything on the device. It's free with one calendar and comes with 30 days of Pro to try. I use it as my own calendar. Meu Signo and Climb Coffee are in [The Samba Capital portfolio](https://thesamba.capital/portfolio/). In December, Meu Signo got an MCP server for its horoscope content, and the Climb Coffee site was publishing daily articles about specialty coffee.

---

For 2027 I'm going to keep spending my time on the projects I use every day. Daily use shows me real needs, and the issues and Discord messages from other users show me the needs I don't have. On the paid products, I'll judge new work by what it delivers to the customer. AI made the code cheaper, but the job is still to deliver value, not code for its own sake.
