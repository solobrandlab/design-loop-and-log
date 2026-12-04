# Playbook: the Design Loop

For you, the AI assistant. The Design Loop improves one piece of a design until three independent
critics pass it. You build; the critics judge; you never judge your own work.

Credit: the loop is based on Matt Shumer's Gauntlet Loop (see `CREDITS.md`). This version is
written for this kit: its critics judge against goals and a bar the person signed off in the goal
session, its renders and measurements come from the kit's scripts, and it works on ads as well as
pages.

## When it runs

There are three levels of checking. They cost very different amounts of the person's AI usage, so
pick the lightest one that does the job.

| Level | What happens | Cost | When |
|---|---|---|---|
| **Checks** | `render`, `measure`. You fix what fails. | Almost nothing | Every change, always. Not optional. |
| **Quick review** | The three critics look once and report. No rebuilding. | About a quarter of a loop | A second opinion on a settled design, or before showing a client |
| **Full loop** | Build, critique, rebuild, until all three pass | The expensive one | Below |

**The full loop runs once after every goal session**, on the most important part of the new piece
(the first screen on a phone for a page, the 4:5 version for an ad). That includes the person's
first piece after setup, so everyone sees the method work at least once. If they say to skip it,
say once what they'll miss, then respect it and note it in `01_project_log.md`.

**After that, it's the person's choice.** Their preference lives in `AGENTS.md` ("Design Loop"):
ask each time, offer only on new pieces, or only when they ask. Offer in one line, never a
paragraph, and only when a loop is worth its cost:

- the first version of a new section or a new kind of part
- after a change of direction
- before handoff or launch
- when the person says something is off but can't say what

Don't offer it for copy edits, small spacing or colour changes, fixing what the checks flagged, or
small changes to a settled design. "Skip the loop" always works.

**The first time a loop runs in a project,** explain it before starting, in about three lines:
"Now the Design Loop. Three critics, each starting fresh so they can't be swayed by my reasoning,
judge this against your goals, your design system and your bar. I fix what they find and go again
until all three pass, checking in with you after three rounds. It uses noticeably more of your AI
plan than normal work, which is why it's your choice after this." Afterwards, show v1 and the
result side by side, and ask how they'd like loops offered from now on. Record the answer in
`AGENTS.md`.

### Quick review

Phase 2 (preflight), then run the three critics once on the current version, exactly as in phase
4, step 3. Record the verdicts in `loop_progress.md` as a "Quick review" row. Don't rebuild. Show
the person each critic's gap in one line and let them choose what to fix.

## The rule that makes it work

**A critic must not share memory with the builder.** A critic that has seen your reasoning, code
or earlier drafts is marking its own homework and will pass almost anything. Every critic starts
with a fresh context and receives only its brief (from `critic-briefs.md`) and the files it names.

How to get a fresh context, by tool:
- **Claude Code:** start each critic as a sub-agent (the Agent tool), not in the background, with
  the brief as its whole prompt.
- **Other tools with sub-agents:** the same, one sub-agent per critic.
- **Tools without sub-agents:** ask the person to open a new chat (or new session) in this folder
  for each critic and paste the brief you wrote. Wait for them to paste each verdict back. Slower,
  but it keeps the critics honest. Never role-play a critic in this conversation.

## The three files the critics judge against

| Critic | Reads | Judges |
|---|---|---|
| Brief | The piece's goals file only (`12_design/goals.md` or `goals_<piece>.md`) | Does the piece do its job for the visitor or viewer? Ignores looks. |
| System | `12_design/design-system.md` only, plus `npm run measure` | Does it follow the numbered rules? Rule by rule. |
| Craft | `12_design/bar.md` and the renders, never the code | Is it as good as the reference? Side by side, unlabelled. |

If one of these files is still blank (has `STATUS: BLANK` or lots of `[ ]`), that critic is blind.
Say so and fill it in first (`playbooks/setup.md`), or have the person confirm they want to run
without it.

## Phase 1. What are we improving?

**Straight after a goal session**, you already know: the piece, its goals and its references. Say
in one line what the loop will work on and start.

Otherwise, ask these together, then wait:

1. What are we improving, and how big is it? (A section, the first screen, a whole page, an ad.)
2. Which page or ad already does this brilliantly? A link or a screenshot. "Skip" is fine.
3. Any files to work from beyond the usual (copy, a draft, a client's notes)?

If the answers match what is already in the goals file and `bar.md`, confirm in one line and move
on. If a reference is vague ("something like Apple"), ask once for the exact page. If this is a new
piece with no signed-off goals, run the goal session first (`playbooks/goal-session.md`).

## Phase 2. Preflight

A check, not a conversation. Report in one short block:
- References open (capture new ones with `npm run capture`; if a site blocks it, ask for a screenshot).
- Renders work: `npm run render` on the current version produces its PNGs (two widths for a page;
  the exact size plus the feed preview for an ad). No renders means the craft critic is blind.
- The three critics' files are filled in, and the goals and bar for this piece are signed off.
- Calibration has been done for this bar (below). If not, do it now.
- What is missing, and **which critic is blind** because of it. Never carry on quietly with a blind critic.

### Calibration

Before the first loop on a bar, and again whenever `bar.md` gains or loses several mechanisms,
check that the bar can tell plain from good. Run the craft critic (fresh context, as in phase 4)
twice, with the calibration brief in `critic-briefs.md`:

1. **On the plain starting design.** `12_design/screens/calibration_plain_390.png` for a page,
   `calibration_plain_ad_1080x1350.png` for an ad (both made in setup step 2). It should **fail most
   mechanisms**. If it meets more than a third of them, those mechanisms are too loose: a page
   nobody designed passes them. Tighten them.
2. **On the reference itself**, against its own section of the bar. It should **meet every
   mechanism**. If it misses one, that mechanism misreads the reference. Fix it.

Record both results in `loop_progress.md` under "Calibration". Changes to mechanisms are shown to
the person before the loop starts, since they signed off the bar.

## Phase 3. Sharpen the bar

Skip this straight after a goal session: the bar was just signed off.

Otherwise, read `bar.md`, look at the reference again, and propose up to three mechanisms this
piece needs that the bar lacks. Mechanisms, not adjectives: things a critic can check by looking at
a render. The person signed off the bar, so they approve additions before you build.

## Phase 4. The loop

Split the job into the smallest parts that can be judged on their own, three or four at most. The
first screen on a phone is almost always part 1 of a page: it's where most visitors decide. For
ads, the 4:5 version is part 1; the other sizes follow once it passes.

For each part, each round:

1. **Build.** Change the page (in a new version folder if it's a new version; see `teardown.md`).
   Use tokens and components only.
2. **Render and measure.** For a page: `npm run render -- <page>` (390 and 1440), and
   `npm run measure -- <page> 390 --mark "<main action>"`. For an ad:
   `npm run render -- <ad> --size 1080x1350 --feed` and `npm run measure -- <ad> --size 1080x1350`.
   Crop page renders to the piece if it helps the critics see it (save crops in `12_design/screens/`).
3. **Critique.** Write each critic's brief for this piece from `critic-briefs.md` and run the three
   critics, each in a fresh context. Their questions are the signed-off goals and mechanisms,
   copied word for word with their numbers. You choose which numbers apply to this piece; you
   don't rephrase, soften or drop them.
4. **Record** the round in `12_design/loop_progress.md`: each verdict, and the gap named.
5. **All three pass:** the part is done. Move to the next part.
   **Any fail:** give yourself (the builder) only the failing critic's one-sentence gap, never the
   rest of its reasoning, and go again.

Choosing models, where your tool lets you:
- **Craft critic: the strongest model available. Never a cheaper one.** A weak craft critic passes
  everything and the loop stops teaching you anything.
- Brief critic: a mid-range model is fine.
- System critic: a fast, cheap model is fine; it's checking rules against measurements.
- In Claude Code that usually means opus for craft, sonnet for brief, haiku for system.

Rules for the critics:
- Harsh. Praise isn't useful.
- Pass or fail, never a score. Scores creep up every round.
- They judge the rendered page, never the code (the system critic may also run `npm run measure`).
- A person can overrule a critic. Record the ruling as its own row in `loop_progress.md`; if it
  changes a rule, strike and mark the rule in `design-system.md` or `bar.md`.

## When to stop and check in

After **three rounds on one part**, stop and show the person the latest renders and the
remaining gap. They decide whether to keep going. The real brake is a person watching. Use the loop
on the pieces that matter most; don't loop a whole page at once.

## What breaks it

- A vague bar. The most common failure by far. Calibration catches it.
- Goals nobody signed off, or critic questions the builder rewrote in its own favour.
- The builder judging its own work, or a critic that saw the builder's reasoning.
- A soft craft critic, or scores instead of pass and fail.
- A fixed number of rounds. The exit is passing, or a person stopping it.
- Too many instructions to the builder. Each extra instruction is one less decision it makes well.
- Renders that aren't real phone renders. Use `npm run render`, which renders at true phone width.
