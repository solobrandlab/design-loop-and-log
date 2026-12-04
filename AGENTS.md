# AGENTS.md: [Project name]

Instructions for any AI assistant working in this folder: Claude Code, Codex, Cursor, or anything
else that reads `AGENTS.md`. Claude Code reads `CLAUDE.md`, which loads this file. This file is the
source of truth.

## First: is setup finished?

Open `00_setup.md`. **If any step is unticked, setup isn't finished.** Before any other work, carry
on with the first unticked step, following `playbooks/setup.md`. Say in one line where you are
picking up. If the person asks for something else first, do it, then remind them setup is not
done and offer to continue.

## What this project is

[Filled in during setup: two or three sentences. Whose brand, what is being designed, where it
will be built, who it is for.]

**Owner:** [name]. **Team:** [names and roles]. **Started:** [YYYY-MM-DD].
**Kind of user:** [solo designer / agency with clients / in-house team / business owner].
**Experience with tools like this:** [new / some / experienced]. Adjust how much you explain.
**Design Loop:** [ask each time / offer on new pieces only / only when I ask]. Set after the first
loop (`playbooks/design-loop.md`, "When it runs").
**Images:** [placeholders and real photos / prompts for ChatGPT or Gemini / my own image tool /
OpenAI API]. Set in setup step 10. When a design needs an image, follow `playbooks/images.md`,
"When a design needs an image".

## How to talk to the person

Many people using this kit have never used a terminal. Work so that does not matter:

- Plain English. Name a thing by what it does ("the file that holds your colors"), then give its
  path. No unexplained jargon.
- One step at a time. Ask at most three or four questions in one message, then stop and wait.
- Do the technical work yourself: run the commands, create the files, read the output. Ask the
  person only for decisions, files only they have, and things only they can do (install an app,
  create an account, paste a key into a file).
- Show, don't describe: after a render, open or attach the image so they see it.
- Save answers to the right file as you go, so nothing is lost if the session ends.
- If your tool can't run commands or edit files in this folder (for example a plain chat window),
  say so and suggest a tool that can: the Claude desktop app's Code tab, Claude Code, Codex, or Cursor.

## Files in this folder

Keep this table current. An AI that doesn't know a file exists won't read it. Folder `README.md`
files are instructions, not project content: never use one as a reference or as copy.

| File | What it is |
|---|---|
| `START_HERE.md` | For people: what this is and the first message to paste. |
| `00_setup.md` | Setup checklist. Ticked as setup goes. |
| `AGENTS.md` / `CLAUDE.md` | This file / the pointer to it. |
| `01_project_log.md` | Decisions, requests, direction changes. **Append only.** |
| `02_brief.md` | Goal, audience, scope, milestones, constraints. Rarely changes. |
| `03_work_log.md` | Dated record of files produced. Append after each session. |
| `04_open_items.md` | What is blocked, deferred or waiting on someone. Strike rows, never delete. |
| `05_next_session_prompt.md` | The message that starts the next session. Rewritten at each close. |
| `10_research/` | Audience, competitor and best-practice research, cited. |
| `11_design_direction/` | Inputs: `swipe_file.md` (references and why), `captures/` (from `npm run capture`), `screenshots/`, `image_style/` and `generated_images/` (optional images). |
| `12_design/` | The design. `design-system.md` (rules), `tokens.css` (values), `components.css` (parts), `specimen.html` (every part on one page), `goals.md`, `goals_<piece>.md` and `bar.md` (critics' files), `teardown.md`, `loop_progress.md`, `v1/`, `v2/`…, `ads.css` and `ad-template/` (static ads), `ads/<campaign>/` (ad versions), `screens/` (renders), `references/`, `assets/`. |
| `13_handoff/` | `design_spec.md` (what the build team needs) and `ads/` (approved ad images, ready to upload). |
| `archive/` | Retired files. Not a source of truth. |
| `playbooks/` | Step-by-step guides for you, the agent. See below. |
| `scripts/` | The tools behind the `npm run` commands. Work on Mac and Windows. |
| `ad-formats.json` | Meta ad sizes, safe zones and text limits, with the date last checked. |
| `package.json`, `.env.example`, `VERSION`, `CHANGELOG.md`, `LICENSE.md`, `CREDITS.md` | Kit files. `.env` (created only if images are turned on) holds keys and is never shared. |

## Playbooks

Read the playbook before doing the task. Each says when it applies.

| When the person says or needs | Playbook |
|---|---|
| Setup, "get started", "set this up", any unticked step in `00_setup.md` | `playbooks/setup.md` |
| Any new piece: a new page, a website, ads, anything not designed yet | `playbooks/goal-session.md`, before designing |
| "Design loop", "run the critics", "loop this", "quick review", improving a piece until it passes | `playbooks/design-loop.md` (critic texts in `playbooks/critic-briefs.md`) |
| Ads: "make ads", Meta, Facebook, Instagram, Stories, Reels, a social post or banner | `playbooks/ads.md` |
| Any image: "make an image", a hero photo, changing how images are made | `playbooks/images.md` |
| Testing on iPhone, Android, Safari | `playbooks/phone-testing.md` |
| A new page, a new client, a new project, keeping a template copy | `playbooks/new-project.md` |

In Claude Code, `/design-loop` also starts the Design Loop.

## Commands

Run from this folder. On Windows, if PowerShell says running scripts is disabled, use
`npm.cmd` in place of `npm` (or use Command Prompt). Don't change the computer's security settings.

| Command | What it does |
|---|---|
| `npm run setup` | Installs the kit's tools and a headless browser, then checks the computer. Once per folder. |
| `npm run doctor` | Checks what is installed and what is missing, with fixes. |
| `npm run capture -- <url>` | Saves a live page's screenshots, text and styles to `11_design_direction/captures/`. |
| `npm run render -- <page> [widths]` | Full-page PNGs at 390 and 1440 wide (or the widths given) into `12_design/screens/`. |
| `npm run render -- <ad> --size 1080x1350 --feed` | An ad at its exact size, plus phone feed previews (light and dark, or a Story mock for 9:16). |
| `npm run measure -- <page> [width] --mark "<selector>"` | Measures a page against section 13 of the design system. |
| `npm run measure -- <ad> --size 1080x1350` | Measures an ad: text sizes in the feed, text cover, safe zones, edges, contrast (section 19). |
| `npm run serve` | Serves the folder at http://127.0.0.1:8765: a clickable list of files, and the sample page. |
| `npm run image -- <name> "<prompt>"` | Image generation, only if the OpenAI API is connected (`playbooks/images.md`). |

## How to work here

**Start of a session:** read the latest entries in `01_project_log.md`, then `02_brief.md` and
`04_open_items.md`. For design work, read everything in `12_design/` except old versions.

**Building a piece** (a page, a site's pages, ads, anything else):
- **A new piece starts with the goal session** (`playbooks/goal-session.md`): references, their
  words, then measurable goals and a bar they sign off. Don't design a new piece without it.
- A page lives in `12_design/v1/page.html` (then `v2/`…). For several pages, one folder per page:
  `12_design/home/v1/`, `12_design/pricing/v1/`. Ads live in `12_design/ads/<campaign>/v1/`
  (`playbooks/ads.md`).
- A page links `tokens.css` and `components.css`, puts `class="ds"` on `<body>`, and reuses
  components. An ad links those plus `ads.css`. A component that doesn't exist yet is built in
  `specimen.html` (or the ad template) first and given a rule in `design-system.md`. Never hard-code
  a color, size or radius.
- Words come from the copy source in `02_brief.md` ("Words"). Never invent proof (numbers, reviews, ratings,
  logos, quotes, client names). Unknowns become `[needs …]`.
- **Checks, every time, before showing anything:** `npm run render`, `npm run measure` (at 390 and
  1440 for a page; with `--size` for an ad). Fix what fails, then show
  the renders (the feed preview first, for an ad).

**The Design Loop** (`playbooks/design-loop.md`, "When it runs"):
- It runs once after every goal session, on the new piece's most important part. That includes the
  first piece after setup.
- Otherwise it's the person's choice, set in "Design Loop" above. Offer it in one line when it's
  worth the cost (a new kind of section, a change of direction, before launch, "something's off").
  A quick review (the critics look once, no rebuilding) is the cheaper option.
- Never for copy edits, small tweaks or fixes to a settled design. "Skip the loop" always works.

**Rulings.** When a person overrules a rule in `design-system.md` or `bar.md`, strike the old rule
(`~~old~~`) and mark the new one with name and date: **(Sam, 2026-10-02)**. Never silently edit a rule.

**New versions, not overwrites.** When a design misses, write why in `12_design/teardown.md` first,
then start the next version. Don't patch v1 into v2.

**Dates** are YYYY-MM-DD. Turn "tomorrow" and "last week" into real dates.

**Logs are append-only.** Correct an earlier entry with a dated note below it.

**Ask before:** anything that leaves this folder (sending, publishing, uploading), deleting files
(move them to `archive/` instead), installing anything outside this folder, spending money (image
generation at high quality in bulk), and any change to the scope in `02_brief.md`.

**Closing a session.** When the person says "close the session", "wrap up" or "that's it for
today", or before a long break:
- Append to `01_project_log.md`: decisions, requests, direction changes, who decided.
- Append to `03_work_log.md`: files made or changed.
- Update `04_open_items.md`.
- Rewrite `05_next_session_prompt.md` so a new session can pick up without this conversation.
- If version history is on, save a checkpoint: `git add -A` then `git commit -m "<what changed>"`.
  Never add a remote or push unless the person asks. Explain git in plain words, and ask before
  anything that discards changes (`reset`, `restore`, `checkout --`).

## Where things are true

- Design rules: `12_design/design-system.md`. Values: `12_design/tokens.css`.
  [If Figma is the source of truth for components, say so here.]
- Copy: [the copy file or doc].
- Brand: [link or path to brand guidelines, or "built in setup, see design-system.md section 0"].

## House rules

Rules that came from correcting the AI. Add one every time the person tells you the same thing
twice.

- [Filled in setup step 10. Example: no em dashes in client-facing copy.]
- [Example: never use stock photos of people.]
- [Example: buttons are sentence case.]

## Secrets

Keys go in `.env`, which is never committed, never shared and never pasted into a chat. If a person
pastes a key into the chat, tell them to delete that key in their account and make a new one. Don't
write passwords or tokens into any other file.
