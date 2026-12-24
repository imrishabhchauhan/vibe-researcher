# Vibe Researcher

A skill that helps AI agents read any link with all its comments, and research a question at three levels: basic, deep and god level.

Agents know how to research. What they lack is which route works on which site today. X, LinkedIn, Reddit and forums answer with a login page, a cut text or half of the comments, and nothing says so. This skill holds the routes that worked in tests of December 2026, with their prices and traps, and one script that opens links on free routes, reads the comments and says how many are missing. It works in Claude Code, Codex and other agents that read the [Agent Skills](https://agentskills.io) format.

## Install

**The easy way.** Paste this into your AI agent (Claude Code, Codex, Cursor or another one that can run commands):

```text
Install the skill from https://github.com/imrishabhchauhan/vibe-researcher for all my projects.
Then tell me in three lines how to use it.
```

**With one command.** `-g` means all your projects. Leave it out to install in the current project only.

```bash
npx skills add imrishabhchauhan/vibe-researcher -g
```

**As a Claude Code plugin.**

```bash
claude plugin install vibe-researcher --marketplace imrishabhchauhan/vibe-researcher
```

**In the Claude app, without a terminal.** Download `vibe-researcher.zip` from the [latest release](https://github.com/imrishabhchauhan/vibe-researcher/releases/latest). In Claude, open Plugins, then Add, then Upload skill (or Upload plugin), and choose the file.

**The whole family with one command.** See [Vibe Skills](https://github.com/imrishabhchauhan/vibe-skills).

Start a new session after the install. The script needs Node 22 or later and installs nothing. Without Node the agent still has all the topic files.

<details>
<summary>Update, remove, and notes for agents</summary>

|                    | Update                                                 | Remove                                                    |
| ------------------ | ------------------------------------------------------ | --------------------------------------------------------- |
| `npx skills`       | `npx skills update vibe-researcher -g`                 | `npx skills remove vibe-researcher -g`                    |
| Claude Code plugin | `claude plugin update vibe-researcher@vibe-researcher` | `claude plugin uninstall vibe-researcher@vibe-researcher` |
| Claude app         | Upload the new zip                                     | Remove it in Plugins                                      |

If you are an agent that installs this for a user, run `npx -y skills add imrishabhchauhan/vibe-researcher -g -y`. It asks no questions. Then check that `SKILL.md` is in the folder that the command prints, and tell the user to start a new session.

</details>

## Use

Ask in your own words.

| You say                                      | The agent does                                                                         |
| -------------------------------------------- | -------------------------------------------------------------------------------------- |
| "Read this post and tell me what is useful." | Reads the text, the pictures and all comments, and says how many it could read         |
| "Is this tool good?"                         | Looks for people who used it and for faults first, for the seller last                 |
| "Research this before I buy."                | Deep: 8 to 20 sources of three kinds, with a search for the opposite                   |
| "God level: leave nothing out."              | Every kind of source, a round that tries to prove the answer wrong, and a private page |

To call it by name, type `/vibe-researcher` in Claude Code or `$vibe-researcher` in Codex.

## What is free and what is not

Free, without a key: X posts and articles, Hacker News, GitHub, Stack Exchange, XDA and other XenForo forums with every post, open pages. Replies on X, and comments on Reddit, LinkedIn and YouTube need a paid reader. The skill gives the exact calls for [Firecrawl](https://firecrawl.dev), 1 to 5 credits for each page of comments. Without it the agent uses the browser and says what it could not read. This project has no tie to Firecrawl.

The free routes send the link to `api.fxtwitter.com` or `r.jina.ai`. The script refuses private addresses. Do not use it for links with a key in them.

## Your own sources

Your rules always win. Write them into `~/.vibe-researcher/SOURCES.md`, or `.vibe-researcher/SOURCES.md` in a project:

```markdown
Limits: basic 10 credits, deep 50, god level 500. Ask above that.
My sources: Hacker News, two subreddits, the forum of our supplier.
Never use: price comparison sites.
```

## The family

Each skill has one job. It says where that job ends and which skill goes on. A job with several sides starts several of them. Each one also works alone.

| You say                                                                                          | Skill                                                                    |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| "The menu stutters when it opens." "The home page looks dated." "Name this button."              | [Vibe UI](https://github.com/imrishabhchauhan/vibe-ui)                   |
| "The page takes 6 seconds to open." "Typing lags with 5,000 rows." "Our bill doubled."           | [Vibe Performance](https://github.com/imrishabhchauhan/vibe-performance) |
| "Can other customers open this?" "Our key leaked." "Add coupon codes."                           | [Vibe Security](https://github.com/imrishabhchauhan/vibe-security)       |
| "Write the sales page." "Shorten this email." "This sounds like AI."                             | [Vibe Copywriting](https://github.com/imrishabhchauhan/vibe-copywriting) |
| "Why are we not on Google?" "We change our domain." "ChatGPT never names us."                    | [Vibe SEO](https://github.com/imrishabhchauhan/vibe-seo)                 |
| "Plan my posts for this month." "People say it is too expensive." "What works in these numbers?" | [Vibe Marketing](https://github.com/imrishabhchauhan/vibe-marketing)     |
| "What do people say about this tool?" "Read this post with all its comments."                    | Vibe Researcher                                                          |

All seven with one command: [Vibe Skills](https://github.com/imrishabhchauhan/vibe-skills).

**How Vibe Researcher works with the others:** it finds, reads and weighs. Vibe Copywriting writes from the findings, Vibe SEO decides what is worth a page, Vibe UI judges a design that was found. A full check with several of them gives one list: each fault once, the worst first.

## The script

It also works without an agent and needs only Node 22.

```
$ node research.mjs open https://news.ycombinator.com/item?id=1
=== https://news.ycombinator.com/item?id=1
Hacker News | Y Combinator | author pg | date 2006-10-09T18:21:51.000Z | points 57 | link http://ycombinator.com

Comments:
- (sama, 2006-10-09) "the rising star of venture capital" -unknown VC eating lunch on SHR
  - (pg, 2006-10-09) Is there anywhere to eat on Sandhill Road?
    - (dmon, 2007-02-25) sure

Coverage: 3 of 3 read.
```

`read` turns the saved answer of any reader into the same short lines, without doubles. `--outliers` finds posts with three times the normal of their own author.

## Does it help?

Yes, on sites that are hard to read. Less on ordinary web research, which a strong model does well alone. Measured on 24 December 2026 with Claude Opus 5.6. Both sides had the same tools, also the paid reader. One or two runs for each task, so this shows what happens, not an average.

| Task                             | Without the skill                                                               | With the skill                                                      |
| -------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| A forum thread with 81 posts     | Stopped at the limit of $2, no answer                                           | 81 of 81 posts, no paid credits, $0.63                              |
| A LinkedIn post with 25 comments | 18 comments, not the 7 answers; missed that the last picture asks for a comment | All 25 and all 7 pictures                                           |
| An X article                     | 10 of 11 replies, not the 12 quote posts                                        | 10 of 11 replies and the quote posts, where the only new ideas were |
| "Does this tool save money?"     | Good answer from articles and tests                                             | The same answer, and what users say in 67 comments                  |

Nine requests with all six skills installed: it started on the five that need it and stayed out of the other four.

## Develop

`npm ci`, then `npm run check` and `npm test`. The tests need no network. Prices and routes change: `docs/sources/routes.md` says when each one was tried.

## License

MIT
