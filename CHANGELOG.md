# Changelog

What changed in each version of the kit. Newest first. To update a project, see
`playbooks/new-project.md`, "Updating the kit".

## 0.4.1 (2026-12-04)

- The first image choice is now "Your own photos": drag them into `12_design/assets/` (or drop them
  into the chat), with gray placeholders holding the space until they're ready. The assistant says
  where to put them the first time it needs one.

## 0.4.0 (2026-12-04)

Images without an API, and setup that works on work computers.

- **Four ways to get images**, chosen in setup step 10 and saved as "Images" in `AGENTS.md`:
  placeholders and real photos; prompts the assistant writes for you to use in ChatGPT or Gemini
  (recommended for most people); the assistant's own image tool, if it has one; or the OpenAI API.
  `playbooks/images.md` says what to do each time a design needs an image, for each choice.
- **Chrome and Edge fallback.** If setup can't download its headless browser (often blocked on work
  networks), renders, measurements and captures use Google Chrome or Microsoft Edge instead.
  `npm run setup` now carries on when that download fails, and the doctor says which browser is used.
- **"If setup fails on a work computer"** in `playbooks/setup.md`: blocked internet in the AI app,
  blocked downloads, certificate errors, no permission to install Node.js, and what to ask IT.
- **Bot checks.** `npm run capture` warns when a site shows a bot check or blocks the visit, and
  the goal session asks for the person's own screenshots instead.

## 0.3.3 (2026-12-04)

Fixes from a full test of a fresh download.

- `npm run serve` (and the Claude preview) no longer opens to "Not found": folders without an
  index page show a clickable file list. Hidden files (`.env`, `.git`) are never served.
- A copy cloned from GitHub: setup now unlinks it from the kit's repo (`git remote remove origin`)
  so a person's work stays on their computer. The first checkpoint message uses the new name.
- `02_brief.md` has a "Words (copy source)" section, which setup and the build rules already
  pointed to.
- The goal session now saves the craft critic's reference images to `12_design/references/`, and
  removes the `STATUS: BLANK` line from `goals.md` and `bar.md` at sign-off (a leftover line made
  the Design Loop think a critic was blind).
- Smaller fixes: the ad goals file for a first piece, how to update to a new version, render file
  names, the measure usage message, and a Windows file-name edge case in render.

## 0.3.2 (2026-12-04)

- The untouched copy of the kit kept for future projects is now called the template, in a folder
  named `design-loop-and-log-template`. A fresh download from GitHub works as a template too.

## 0.3.1 (2026-12-04)

- American English spelling throughout (color, license, organization, behavior, gray, centered).
  One capture output field is renamed: `textColours` is now `textColors`.
- The blank copy made in setup is now called `design-loop-and-log-blank`.

## 0.3.0 (2026-12-04)

Public release.

- Renamed from Design System Kit to **Design Loop & Log**.
- The copy check (`npm run check-copy`, `copy-rules.json`, `playbooks/copy-check.md`) and the
  optional SlopMonster linter have been removed.
- License changed from a custom no-redistribution license to MIT (copyright Ben Young).
- Credits now link to Matt Shumer's Gauntlet Loop: https://somethingbig.ai/gauntlet-loop

## 0.2.0 (2026-11-06)

Goals before design, static ads, and a loop you control.

- **Goal session** (`playbooks/goal-session.md`) before every new piece: what it is, one to three
  references (captured and measured, or suggested if you have none), what you like about each, what
  you want in your own words, then measurable goals and a bar drafted for you, tested so a critic
  could fail each one, and signed off by you.
- **Setup reordered** to match: what we're designing, your brand, references, your words, goals and
  bar signed off, then the design system and sample. Now 11 steps.
- **Static ads** for Facebook and Instagram (`playbooks/ads.md`): 4:5, 9:16 and 1:1 templates
  (`12_design/ad-template/`), `ads.css` built on your tokens, `ad-formats.json` with sizes and safe
  zones and the date they were checked, section 19 of the design system.
- `npm run render -- <ad> --size 1080x1350 --feed`: exact-size images plus phone feed previews
  (light and dark) or a Story preview with Meta's margins shaded.
- `npm run measure -- <ad> --size 1080x1350`: text size as seen in the feed, how much of the image
  is text, safe zones, anything cut off or overflowing, contrast.
- **The Design Loop, controlled:** three levels (checks, quick review, full loop). The loop runs
  once after every goal session, including your first piece; after that it's your choice, saved in
  `AGENTS.md`. Never for small changes.
- **Sharper critics:** questions are copied word for word from the signed-off goals and bar, and the
  bar is calibrated before the first loop (it must fail a plain design and pass the reference).
- `measure` now treats text over a separate photo or fade layer as "check by eye" instead of
  reporting false contrast results.
- `START_HERE.md` lists what to have ready.

## 0.1.0 (2026-11-06)

First version.

- Guided setup for people new to AI tools (`START_HERE.md`, `playbooks/setup.md`, `00_setup.md`):
  computer check, interview, brand capture or brand directions, design system, sample page in your
  brand, the bar, optional extras, house rules.
- Design system format with sources: every value says where it came from, invented values are
  marked Added, rules numbered so critics can cite them.
- `tokens.css`, `components.css` and `specimen.html`: a neutral starting look that setup reskins.
- Mac and Windows scripts: `setup`, `doctor`, `capture`, `render`, `measure`, `check-copy`,
  `serve`, `image`.
- The Design Loop with three fresh-context critics, for any AI tool.
- Optional image generation (OpenAI API, newest model picked automatically) and optional
  SlopMonster copy linter.
