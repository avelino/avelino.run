---
date: "2026-12-17"
draft: false
title: "Questions as TODOs, tasks as queries"
tags: ["outl", "templates", "note-taking", "productivity", "workflow", "open-source"]
description: "I published my outl workspace as a template. What is in it and why: a 1:1 template, an interview script made of TODOs, a Tasks page of live queries, and empty namespace indexes."
url: "/questions-as-todos-tasks-as-queries"
---

I put my outl workspace on GitHub as a template: [avelino/avelino-outl](https://github.com/avelino/avelino-outl). Nine pages, 87 lines of Markdown, none of my notes inside. Only the structure I use every day.

The idea came from [kepano-obsidian](https://github.com/kepano/kepano-obsidian), the vault template that kepano, the CEO of Obsidian, keeps public. His repo is the actual thing, not a tutorial about the thing. You clone it, open it and see how someone organizes their notes. I wanted that for outl.

Publishing it also found a bug in my own product. I get to that below.

## A template is a page with a property

In outl, a template is any page with a `template::` property. There is no special folder and no config file. The outline of the page is the body, and you stamp it onto another page with `/template 1on1` in the app or `outl template apply 1on1 --page <slug>` in the terminal. The [template docs](https://outl.app/docs/templates) have the full list of clients. This is the one I use before every 1:1:

```markdown
template:: 1on1
title:: templates/1on1

- #1on1 | {{time}}
  - From the last 1:1
  - Suggested agenda
  - ---
  - Notes
```

Four blocks, each with a label and nothing under it. `{{time}}` is replaced when the template is stamped, so the header already carries the hour. The tag in the header is how I find every 1:1 later.

Each part answers a different moment. "From the last 1:1" is where I carry over what stayed open, so nothing agreed last time depends on my memory. "Suggested agenda" is the prep, written before the call. The divider is where prep ends. Everything under it is the record of the conversation.

That order is the part worth copying. Carry-over first, prep second, record last, and every section starts empty. A recurring meeting needs the same four moves every time, so the template holds the moves and never the content.

The 1on1 tag shows up 1,029 times in my notes, across 525 days, since November 2022. A shape used that often should not be retyped.

There is a side effect I like. Each stamped block gets a `from-template::` property, and the template page lists every place it was used in its backlinks. I never wrote a link by hand to get that.

## Questions as TODOs

The interview template is the longer one. This is the top and the bottom, with the middle trimmed:

```markdown
template:: interview
title:: templates/interview

- #interview | {{time}}
  - Context
    - LinkedIn, role or team, and what is already known about the profile
  - TODO tell me about your **professional background**?
  - TODO which **business delivery** are you proud of
    - TODO which one had the biggest **financial impact**?
  - TODO which stack do you like to use?
  ...
  - TODO what am I looking for in this role?
    - someone **experienced in software engineering**
    - with a **technical leadership** profile
  - TODO what is our hiring process?
  - TODO next interview steps
  - **contact:**
```

Seventeen blocks in that file start with TODO. A question you have not asked yet is a task you have not done, so it gets the same marker as any other task. During the interview I tick them off as they get answered.

That matters because a conversation does not follow the script. The candidate answers question six while I am still on question two. Ticking in whatever order things happen leaves the open ones visible, and the open ones are the questions I forgot to ask. The state lives in the block, not in my head.

The file also has a rule inside it. A TODO is something I have to do, ask or say. A plain bullet is material for doing it. "What am I looking for in this role?" is a TODO because I have to say it, and the points under it are plain because they are just what I say. Follow-ups nest under the question that triggers them, like the financial impact under the business delivery. "Context" is plain because it is prep, and "contact" at the end is plain because it is where I write the answer.

The version in my own workspace is in Portuguese and names my company. The public one is the English version with the company parts cut. The same tag in my Portuguese workspace (`entrevista`) shows up 230 times across 159 days since June 2023, so the script has been through a lot of real conversations.

## Tasks without a task list

I never write a task in a task list. I write it where the thought happens, in the daily note or inside a meeting block, and start the block with TODO. The Tasks page is only a set of views over those blocks. The whole page is three queries:

```text
# Open
status: todo
sort: page, status
limit: 100

# Follow-ups
status: todo
tag: fup
sort: page

# In progress
status: doing
sort: page
```

On the real page each group is a bullet with a `query` code fence under it, and the page is pinned to the sidebar. Every line is a filter and the lines are ANDed. The result is not a copy of the task. It is an embed of the original block, so the list is live and refreshes when the page loads. The [query docs](https://outl.app/docs/query) list every directive.

Four details decide whether this works for you. `status: todo` does not include started tasks, which is why "In progress" is its own query. Tags are read from the block itself, so a child never inherits the tag of its parent and you put `fup` on the block you want back. Without `sort` the order is unspecified, so I always set it. And there is no OR between positive filters, so "tagged a or b" takes two fences.

The `fup` tag shows up 527 times in my notes. It means follow up with someone. I write the name, the question and the tag, and the Follow-ups view brings it back.

Now the bug. A query reads blocks from every page, and a template is a page. The 17 TODO blocks of the interview template were blocks like any other, so they landed in Open as if I owed myself 17 things. I fixed it in outl instead of working around it in the template: [PR 721](https://github.com/outlmd/outl/pull/721) leaves out any page with a non-empty `template::` property. A `templates: include` line in the fence brings them back. Blocks stamped from a template live on ordinary pages, so they keep showing up. Builds from before that PR still list the placeholders, and the README mentions it.

The fix merged one minute after the first pull request of the template repo, on the night of 13 December. The template found the bug, not a review. A view that scans everything also scans your placeholders, so if you ship a workspace with placeholder TODOs, open your queries on a clean copy before you publish.

## Namespaces as empty indexes

The other six pages in the repo are `book`, `training`, `highlights`, `talk`, `wine` and `avelino.run`. They are empty on purpose. A namespace lives in the title, so a page titled `book/48 leis do poder` shows up under Nested pages of `book`. I never write a link to it. The file for `templates/1on1` is `pages/templates-1on1.md`, but the nesting reads the `title::` property and not the file name, so every page in the repo carries one.

An index I maintain by hand lists what I remembered to add. An index that nests lists what exists. In my workspace `training` has 160 pages, `avelino.run` has 63 (this draft is one of them), `book` has 58 and `highlights` has 40.

Pick a namespace by the question you will ask later, which is "show me every X". If you cannot phrase the question, you do not need the namespace yet.

Around all of this there are a few small rules from the README. A person is a page with `type:: person`. A date is an ISO link. A task starts with TODO and becomes DONE when it is finished. They are boring, and they are the reason the queries work without cleanup.

## Build yours

The repo is built so that you can copy it, but the method is what carries over. Start from what you open every week, not from what you know. Copy those pages and remove the content, keeping properties and structure. Add one page of queries over the blocks you write daily. Make the indexes empty and let the titles do the nesting. Then test the copy on a fresh workspace and read the queries on it. They should come back empty.

To try mine:

```bash
git clone https://github.com/avelino/avelino-outl
outl init ~/notes
cp -r avelino-outl/pages/. ~/notes/pages/
outl serve --once -w ~/notes
outl -w ~/notes doctor
```

`outl serve --once` reads the copied files into the workspace, and copying alone is not enough. `outl doctor` should end with `integrity OK`. Use a new folder, because these files are meant for a fresh workspace. Then open `~/notes` in the desktop app, in the TUI or on the phone.

---

kepano says his vault is not dogmatic and that you should take the parts you like. Same here. If you build your own, tell me which section you deleted first.

Related: [Building an outliner on the move-op paper](/from-paper-to-outliner/).
