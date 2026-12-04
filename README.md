# Design Loop & Log

A starting point for designing web pages and static ads with an AI assistant.

**The loop.** You agree measurable goals for a design. Then a loop of three independent critics judges each version against those goals, your design system, and a reference you admire. It keeps going until all three pass. After three rounds on one part, it stops and shows you what's left, so each output you look at is more refined, and you spend less time correcting the same little things.

**The log.** Every session ends with a project log, a work log, open items and a ready-to-paste prompt for the next session, so a new session picks up exactly where the last one stopped. Correct the assistant twice on the same thing and it becomes a house rule.

This is a variation on [Matt Shumer's Gauntlet Loop](https://somethingbig.ai/gauntlet-loop).

By Ben Young at [Solo Brand Lab](https://solobrandlab.com/), a newsletter for solo founders and small teams. Free under the MIT license.

## How to start

1. Get a copy into a folder you're happy to give an AI assistant access to, for example `Documents/ai_work/my-brand-design`. Either download it (the green **Code** button above, then **Download ZIP**, or the latest [release](https://github.com/solobrandlab/design-loop-and-log/releases)), or clone it:
   `git clone https://github.com/solobrandlab/design-loop-and-log.git my-brand-design`
2. Open that folder in Claude Code, Cursor, Codex, or the Claude desktop app's Code tab.
3. Paste the first message in `START_HERE.md` and send it.

`START_HERE.md` has the full walkthrough. Setup takes 60 to 120 minutes, and you can stop at any point: the next session picks up where you left off.

## What you need

- A Mac or Windows PC
- An AI assistant that can work with files in a folder
- Node.js (free). Setup checks for it and explains how to install it.

Images: use your own photos, make them in ChatGPT or Gemini from prompts the assistant writes, or optionally connect an OpenAI API account (`playbooks/images.md`).

## What you get

- A design system you make your own: numbered rules, tokens and components as code, and a sample page in your brand.
- Measurable goals and a quality bar you sign off before anything is designed.
- The Design Loop: three critics (goals, rules, craft) with a check-in after three rounds.
- Tools that render and measure pages and static ads at real sizes.
- Logs and a next-session prompt, so you don't start over.

The assistant runs the commands for you. They work the same on Mac and Windows: `npm run setup`, `doctor`, `capture`, `render`, `measure`, `serve`, and optional `image`.

## License and credits

MIT, copyright Ben Young, 2026. Full terms in `LICENSE.md`. The Design Loop is based on Matt Shumer's Gauntlet Loop; see `CREDITS.md`.

More free resources and builder interviews: [solobrandlab.com](https://solobrandlab.com/).
