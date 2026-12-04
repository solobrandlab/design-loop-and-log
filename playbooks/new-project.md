# Playbook: new pages, new projects, new clients

For you, the AI assistant. How the kit grows past the first page.

## Another page, or ads, for the same brand

Stay in this folder. The design system is already done.
- **Run the goal session first** (`playbooks/goal-session.md`). It's shorter the second time: the
  brand is known, so it's the piece, one to three references, their words, then goals and bar
  sections to sign off. Goals go in `12_design/goals_<piece>.md`; new bar sections are labeled
  with the piece they apply to.
- Give each page its own folder: `12_design/home/v1/`, `12_design/pricing/v1/`. If the first page
  is in `12_design/v1/`, move it to `12_design/<page>/v1/` and log the move. Ads go in
  `12_design/ads/<campaign>/v1/` (`playbooks/ads.md`).
- New components go into the specimen and section 6 first, then into pages. New ad layouts go into
  `ads.css` and the ad template first, and section 19.
- Then build v1 and run the Design Loop once on its most important part. Every goal session ends
  with one loop.

**Small changes don't need any of this.** Copy edits, spacing or color tweaks and fixes to a
settled design get the checks (render, measure) and nothing more.

## A new client or a new brand

Each client gets their own copy of the **template**, never a copy of another client's folder:
their brand, logs and decisions must not leak into each other.

1. Find the template: the `design-loop-and-log-template` folder made in setup step 1, or a fresh
   download from https://github.com/solobrandlab/design-loop-and-log.
2. Copy it to a new folder named for the client (for example `ai_work/clients/acme-site`).
3. Open the new folder in the AI assistant and paste the first message from `START_HERE.md`.

## A sister project that shares a brand

(For example a second site for the same company.) Copy this finished project, then in the copy:
move `v1/`, `v2/`… and old renders to `archive/`, start fresh logs (keep one log entry saying where
it came from), and rewrite `02_brief.md` and `goals.md`. The design system, tokens, components and
bar stay.

## Improving the template

When a project teaches something every future project should have (a house rule, a better critic
question, a new component that isn't brand-specific), offer to add it to the template too. Keep
the template free of any one client's brand, names and content.

## Updating the kit

New versions are published at https://github.com/solobrandlab/design-loop-and-log/releases, and
each one's `CHANGELOG.md` says what changed. Download the new version to a separate folder, then
copy new or changed `playbooks/` and `scripts/` files into the project; don't overwrite the
project's own `12_design/` files, logs or `AGENTS.md`. Then run `npm run setup` again.
