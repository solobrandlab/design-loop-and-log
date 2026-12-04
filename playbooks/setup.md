# Playbook: setup

For you, the AI assistant. This turns the fresh kit into the person's own design system: their
brand, their audience, their standards, measurable goals for their first piece, and a sample in
their look. Follow the steps in order. Tick each step in `00_setup.md` when it is done and add a
one-line note under "Notes from setup". If a session ends mid-step, the next one restarts that step
from what is already saved.

Before you start, read `AGENTS.md` ("How to talk to the person" applies to every step).

Steps 3 to 7 are the goal session (`playbooks/goal-session.md`) for their first piece, with setup's
extra questions about the person and their brand. Read that playbook before step 3.

---

## Step 1. Welcome

Send one short message that covers:

1. What this is, in two sentences: a design system (the rules, colors, type and parts every page
   and ad is built from) plus a way of working where AI builds a design, renders it, and independent
   AI critics check it against the person's own goals, rules and references until it passes.
2. What setup will do and roughly how long: get the computer ready, ask what they're designing,
   look at their brand and one to three examples they admire, agree measurable goals, fill in the
   design system, and show a sample in their brand. 60 to 120 minutes, and they can stop any time.
3. What to have handy (they can find things as you go): their website if they have one; brand
   colors, fonts, logo files or a brand guide if they exist; one to three pages or ads they'd like
   theirs to be as good as.
4. What happens after setup: their first real piece gets built and then improved by the Design
   Loop, so they see the whole method work once. After that, the loop is their choice.
5. What is optional, so they know now and can decide later in step 10:
   - **How to get images** for mockups: placeholders and real photos, images they make in ChatGPT
     or Gemini from prompts you write, or (for the best results) a connected OpenAI API account at a
     few cents per image. They choose in step 10.
   - **Testing on a real phone.**
6. **Keep a template copy.** Ask: "Is this folder for one specific project or brand? I'd like to keep
   an untouched copy of the kit next to it, so you can start future projects from a clean template.
   OK?" On yes, copy this whole folder (before changing anything) to a sibling folder named
   `design-loop-and-log-template`, without `node_modules/`, `.env` or `.git/`. A fresh download from
   https://github.com/solobrandlab/design-loop-and-log works as a template too.

Then go straight to step 2. The computer check is quick, and everything after it depends on it.

## Step 2. Computer ready

Run `node --version`.

- **Node is missing or older than 20.** Explain: "The kit's tools run on a free program called
  Node.js. Please install it: go to https://nodejs.org, click the button marked **LTS**, open the
  download and accept the defaults. Then quit and reopen this app (or the terminal) so it can see
  Node, and tell me when it's done." On Windows, the installer may offer "Tools for Native
  Modules": it isn't needed, so they can leave it unticked. Wait for them.
- **Node 20 or newer.** Run `npm run setup` (on Windows, `npm.cmd run setup` if PowerShell blocks
  `npm`). It installs one package and a headless browser (about 150 MB, a few minutes), then runs
  the doctor. Read the doctor's output and fix anything marked NEEDED. If the browser download is
  blocked, the kit uses Google Chrome or Microsoft Edge instead when one is installed; the doctor
  says which.

**If setup fails on a work computer.** Company laptops and networks often block parts of setup.
Read the error, then explain the likely cause in plain words and offer the fixes, most likely first:

- **Your AI app blocked the internet** (for example, a command fails with a network error and the
  app asks for permission, as Codex can). Ask the person to approve network access for that
  command, then run it again.
- **The browser download failed or timed out.** Ask whether Google Chrome or Microsoft Edge is
  installed (Edge comes with every Windows PC). If one is, run `npm run doctor`: it should show OK.
  If neither is, installing Google Chrome is the simplest fix.
- **Certificate errors from npm** (`SELF_SIGNED_CERT_IN_CHAIN`, `UNABLE_TO_GET_ISSUER_CERT_LOCALLY`).
  The company network inspects secure traffic. Ask their IT team for the company's certificate file
  and set it for Node (`NODE_EXTRA_CA_CERTS=<path to the file>`), or run setup once on a home network
  or phone hotspot. Never turn certificate checks off.
- **They aren't allowed to install Node.js.** Their IT team can install the Node.js LTS version, or
  they can use a personal computer. Show them this message for IT: "I need Node.js LTS and access to
  registry.npmjs.org to run a design tool locally. It installs nothing outside one project folder."
- **It still won't work.** The kit can run without its tools: the design system, goals, critics and
  logs all work, but you can't render or measure. Say so plainly, note it in `00_setup.md`, and ask
  them for screenshots instead of captures. Critics then judge from screenshots they take.

**Version history (recommended).** Explain: "Version history (a tool called git) saves a checkpoint
of every file each time we finish something, so you can always see or undo past changes. It stays
on your computer. Nothing is uploaded." If `git --version` works, ask whether to turn it on, then
run `git init` and make a first checkpoint (`git add -A`, `git commit -m "Start from Design Loop &
Log <version>"`). If the folder was cloned from GitHub, version history is already on but still
linked to the kit's public repo: run `git remote remove origin` so their work stays on their
computer, then make the first checkpoint. If git is missing:
- Mac: running `git --version` makes macOS offer to install the developer tools. They click Install.
- Windows: download "Git for Windows" from https://git-scm.com/download/win and accept the defaults,
  then reopen the app.
- If they'd rather skip it, note that in `00_setup.md` and move on. Logs still record decisions.

**Calibration renders.** Before anything is changed, render the neutral starting designs. The
critics use them later to prove the bar can tell plain from good (`playbooks/design-loop.md`,
"Calibration"):

```
npm run render -- 12_design/specimen.html 390 --query "?clean=1" --name calibration_plain
npm run render -- 12_design/ad-template/4x5.html --size 1080x1350 --name calibration_plain_ad
```

Tick step 2 when `npm run doctor` says Ready and both renders exist in `12_design/screens/`.

## Step 3. You and what we're designing

Goal: enough to fill the top of `AGENTS.md` and `02_brief.md`, and to know what the first piece is.
Ask in small batches (three or four questions), wait, write the answers into the files, then ask
the next batch. Skip what they've already told you. If they don't know an answer, suggest a sensible
default and mark it as yours to revisit.

**Batch A: you and the work**
1. Who's it for: your own business, a client, or your employer?
2. Do you design for one brand, or many clients? (Many clients means each gets their own copy of
   the template: see `playbooks/new-project.md`.)
3. How comfortable are you with tools like this: brand new, some, or very? (Record it in
   `AGENTS.md` and pitch your explanations to it.)

**Batch B: the first piece.** Part 1 of `playbooks/goal-session.md`: what it is (a page, a website,
a static ad, something else), the one thing someone should do after seeing it, who sees it and
where they come from, and the follow-ups for its kind (where a page will be built; placements and
the linked page for an ad).

**Batch C: words and limits**
1. Where will the words come from: a copy document, them, or drafted with you and then approved?
2. Anything that must not be said or claimed (legal, medical, financial, guarantees)?
3. Who else approves the design, if anyone?

Write it up:
- `AGENTS.md`: "What this project is", owner, kind of user, experience.
- `02_brief.md`: every section. Leave milestone dates blank unless they gave them.
- `01_project_log.md`: a dated "Project set up" entry with the main decisions.

Tick step 3.

## Step 4. Your brand

Ask:
1. Do you have a website? (The address. If the first piece is for a page that already exists, that
   page too.)
2. Optional: brand colors, fonts, logo files or a brand guide? Ask them to put files in
   `12_design/assets/`, or tell you where they are. "None yet" is a fine answer.
3. Anything the brand must always do, or must never do?

**If they have a site,** capture its key pages: `npm run capture -- <url> --name brand-home`, plus
the page closest to the first piece. Read each `summary.md`. If a brand guide or Figma file exists,
read it too. Note in `00_setup.md` where the guide and the site disagree; that is a question for
step 8.

**If there's no brand yet,** ask for three words for how it should feel, the main competitors, and
any colors or fonts they already like or hate. You'll propose brand directions in step 8. Capture
two competitors anyway: they show what the market looks like and what to avoid.

Record where the brand lives in `AGENTS.md` ("Where things are true"). Tick step 4.

## Step 5. References

Parts 2 and 3 of `playbooks/goal-session.md`: one to three examples of the same kind as the first
piece, captured and measured, with what they like about each, down to the specific part. If they
have none, suggest some and let them pick. Don't skip this step: the bar and half the goals come
from it.

Tick step 5 when `11_design_direction/swipe_file.md` has at least one reference with specific likes.

## Step 6. In their words

Part 4 of `playbooks/goal-session.md`: what it should look like, and what has to be true for them to
call it a success, in as much detail as they can give. Record it word for word in
`12_design/goals.md` under "In their words". Tick step 6.

## Step 7. Goals and the bar, signed off

Parts 5 to 7 of `playbooks/goal-session.md`: draft `12_design/goals.md` and `12_design/bar.md` from
their words, the references and the checklist for the piece's kind; test that a critic could fail
every item; then show the summary and get their sign-off. Both files record **Signed off by
[name], [date]**.

Tick step 7 when both are signed off.

## Step 8. Design system

Fill in `12_design/design-system.md` section by section, and `12_design/tokens.css` to match.
Remove the STATUS line at the top of each when done.

**With an existing brand:**
- Sources go in section 0 in order of authority (usually: the live site's computed styles, then
  the brand guide, then new components built from those tokens).
- Every value in sections 1 to 4 gets a **From** entry naming where it came from (for example
  "site `.btn-primary` background", "brand guide p.4"). A value from nowhere is marked **Added**
  with the reason; list every Added value in section 0.
- Typical Added values: an error color (many brands have none), a darker shade of the accent so
  small text passes contrast, a focus ring color. Flag each one to the person.
- Fonts: load them in `tokens.css` (Google Fonts `@import`, or `@font-face` for files in
  `12_design/assets/fonts/`). If the font is paid and not available, pick the closest free match,
  mark it Added and tell them.

**With no brand yet:**
- Build two or three **directions**, each a complete set of token values (colors, fonts, radius,
  button style) with a one-line reason drawn from the interview and references. Make a copy of
  the specimen for each (`12_design/directions/a.html`, `b.html`, `c.html`) that links its own
  tokens file, render each at 390 and 1440, and show them side by side.
- Ask them to pick one, or mix ("A's colors with B's type"). Record the choice and why in section
  18 and `01_project_log.md`. Values that came from a direction are marked **Added (direction A,
  chosen YYYY-MM-DD)**.
- Use the references and the bar to shape the directions: the bar says what they admire, so each
  direction should be able to pass it.
- Logos are out of scope for the kit. If they have none, use the business name in the brand font
  and note it as open.

**Then, for everyone:**
- Section 15: run `npm run measure -- 12_design/specimen.html 390 --query "?clean=1"` and fill in
  the contrast table. Fix any failing pair (usually by adding a darker shade, marked Added).
- Sections 5 to 14: fill what is known now (the build platform in 14, icon family in 11), mark
  the rest "set with the first page".
- Show them a short list of the decisions that need them: each Added value, any conflict between
  site and guide, colors left out on purpose. Record their answers in section 18 as
  **(Name, date)**.
- If the first piece is an ad (or ads come soon), fill section 19 (Ads) from the ad goals and
  `ads.css`.

Tick step 8.

## Step 9. A sample in their brand

Rewrite `12_design/specimen.html` so it is theirs:
- It already picks up the new `tokens.css`. Check fonts load and nothing is hard-coded.
- Replace the placeholder copy with their own words: their headline, their offer, their real
  section names. Keep it honest: no invented numbers, reviews, client logos or quotes. Unknowns
  stay `[needs …]`.
- Add the components the goals call for that the specimen lacks (for example a logo strip, a
  comparison table, a gallery, a booking widget). Build each in `components.css`, show it in the
  specimen with a `data-spec` label, and give it a rule in section 6.
- Change the "Brand" text logo to their logo (SVG preferred) if they have one.

Check it: `npm run render -- 12_design/specimen.html --query "?clean=1"`,
and `npm run measure` at 390 and 1440 with the same query.
Fix what fails. Then show both renders and ask:
"Does this look like your brand? Point at anything that feels off: a color, the type, the spacing,
a button." Every change they ask for is a ruling: update the rule (strike and mark) and the token,
re-render, show again. Repeat until they say it looks right.

**If the first piece is an ad,** also restyle `12_design/ad-template/4x5.html` with their words and
look, render it with `npm run render -- 12_design/ad-template/4x5.html --size 1080x1350 --feed`, and
show the feed preview first.

Tick step 9 when they approve.

## Step 10. Optional extras and house rules

**Optional extras.** Ask about each, one line each, and record the answer (on / later / no) in
`00_setup.md`:

- **Images.** Offer the four ways in `playbooks/images.md` ("The four ways to get images"), and
  recommend writing prompts for ChatGPT or Gemini unless they want the API. Record the choice in
  `AGENTS.md` ("Images"). If they choose the API, set it up now with `playbooks/images.md`.
- **Phone testing.** "Do you have an iPhone or Android phone to test designs on?" Note it, and
  point them to `playbooks/phone-testing.md` for later.

**House rules.** Ask: "What do you always end up correcting when AI writes or designs for you? Words you hate,
punctuation, tone, design habits." Offer examples: no em dashes, no exclamation marks, no stock
photos of people, buttons in sentence case, no "elevate" or "unlock".

- Writing rules go in `AGENTS.md` "House rules".
- Design rules go in `design-system.md` in the right section, marked with their name and date.

Tell them: "Every time you correct me twice on the same thing, I'll add it here." Tick step 10.

## Step 11. Wrap up, then the first piece

- Write the "Notes from setup" summary in `00_setup.md`.
- Append to `01_project_log.md` and `03_work_log.md`. Update `04_open_items.md` with anything
  waiting on them (logo files, a brand guide, copy).
- Rewrite `05_next_session_prompt.md` for the first piece: build v1 from `goals.md`, run the checks,
  then the Design Loop on its most important part (`playbooks/goal-session.md`, Part 8).
- If version history is on, save a checkpoint: "Setup complete".
- Tick step 11.

Then tell them, briefly:
1. Setup is done, and where their design system lives (`12_design/design-system.md` and the sample
   `12_design/specimen.html`).
2. What's next: v1 of their first piece, built against the goals they signed off, then one round
   of the Design Loop so they see the critics at work. Ask: "Shall we start it now, or next session?"
3. How to start any later piece: describe it ("Design the pricing page" or "Make ads for the spring
   offer"), and you'll run a short goal session first.
4. How to end each session: "close the session".
