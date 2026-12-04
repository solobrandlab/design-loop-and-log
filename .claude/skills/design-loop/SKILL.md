---
name: design-loop
description: Runs the Design Loop (or a one-pass quick review) on a piece of a design in this project, a page or a static ad. A builder plus three fresh-context critics (brief, system, craft) judge it against the piece's signed-off goals, design-system.md and bar.md, round after round until all three pass. Triggers on "/design-loop", "design loop", "run the critics", "loop this", "quick review".
---

# Design Loop

Follow `playbooks/design-loop.md` in this project, start to finish, including "When it runs"
(which level to use) and calibration. The critic texts are in `playbooks/critic-briefs.md`.

In Claude Code, each critic is a separate Agent call (not in the background) whose whole prompt is
the critic brief you wrote for this piece. Use opus for the craft critic (never lower), sonnet for
the brief critic and haiku for the system critic. Never pass the builder's reasoning, code or
earlier critic output to a critic.
