# Start here

This folder is a design system you make your own, plus a way of working with AI that produces
designs you'd sign off on: web pages, whole sites and static ads for Facebook and Instagram.

An AI assistant asks what you're designing, studies your brand and the examples you admire, and
turns what you want into measurable goals you approve. Then it writes your design rules and builds
a sample in your look. For each thing you design, it builds a version, renders it at real phone and
desktop size (or exact ad size), measures it, and has three independent AI critics judge it against
your goals, your rules and your examples, round after round until it passes.

It works on Mac and Windows, with Claude Code, Codex, Cursor, or any AI assistant that can work
with files in a folder.

## Have these ready

You can find them as you go, but setup is quicker with them on hand:

- **What you want to design first:** a page, a whole website, or ads.
- **Your website**, if you have one.
- **Your brand files**, if you have them: colors, fonts, logo, a brand guide. Optional.
- **One to three examples you'd like yours to be as good as.** Specific pages or ads, not just
  "Apple's website". If you don't have any, the assistant will suggest some for you to pick from.

## Getting started

**1. Clone or download this folder and put it somewhere sensible.** Use a folder you're happy to
give an AI assistant access to, for example `Documents/ai_work/my-brand-design`. Keep a clean copy
of the repo (or clone it again) as your template for the next project.

**2. Open the folder in an AI assistant that can work with files.** We recommend the Claude desktop
app:

- Open the Claude desktop app, go to the **Code** tab, and choose this folder.
- Pick the most capable model in the model menu (an Opus model, at the time of writing).
- Set permissions to **Auto**, so it can run the setup steps without asking you to approve each
  one. You can leave the default if you'd rather approve each step yourself.
- Optional: in Settings > Claude Code, under local sessions, turn on **Dynamic workflows**. It lets
  Claude run the critics in the Design Loop side by side.

Other tools work too:

- **Claude Code** in a terminal: open a terminal in this folder and type `claude`.
- **Codex** (ChatGPT desktop app or terminal): open this folder as the workspace.
- **Cursor** or another AI editor: open this folder, then open the agent chat.

A plain chat window (claude.ai or chatgpt.com without file access) can't run setup, because the
assistant needs to read and write files here.

**3. Paste this as your first message and send it:**

```
I've just opened Design Loop & Log in this folder. Read AGENTS.md first, then look
through the rest of the files so you understand how this project works.

Most of the files are empty on purpose, like the brief and the design system. Setup is how we
fill them in. So please:

1. Tell me in plain English how this kit works, what I'll end up with, and what I need to do.
2. Run the setup in playbooks/setup.md with me, one step at a time.
3. Install and configure anything my computer needs, doing the technical steps yourself. Tell
   me which extras are optional, like image generation, so I can choose.

Only ask me for decisions and things only I can do. By the end, I want a working setup, my first
design system, and a clear idea of how to use this folder in future sessions.
```

That's it. The assistant will check your computer, tell you what (if anything) to install, ask
about your brand and what you're designing, agree measurable goals with you, and build your design
system. Setup takes 60 to 120 minutes and you can stop at any point: the next session picks up
where you left off. Your first design then goes through the Design Loop once, so you see the
critics at work.

## What you'll need

- A Mac or a Windows PC.
- About 1 GB of free space.
- Node.js (free). The assistant checks for it and walks you through installing it if needed.
- On a work computer, your company may block some installs or downloads. The assistant will tell
  you what's blocked and what to try, including what to ask your IT team.
- Images are up to you: your own photos (you drag them into the project folder), images you make
  in ChatGPT or Gemini from prompts the assistant writes, or (optional) an OpenAI API account so it
  makes them itself, at a few cents per image. Setup asks.

## After setup

Ask for something new in your own words. The assistant runs a short goal session first, then
designs it:

```
Design the pricing page. Visitors come from our homepage on their phones. They should book a call.
```

```
Make Meta ads for the spring offer that send people to the landing page.
```

After that first loop, the Design Loop is your choice: it gives the best results but uses more of
your AI plan. Small changes never need it. When you want it:

```
Run the design loop on the first screen.
```

```
Quick review: just have the critics look at it once.
```

At the end of each working session:

```
Close the session.
```

## What's in the folder

| Where | What |
|---|---|
| `12_design/design-system.md` | Your rules, numbered and checkable |
| `12_design/tokens.css` | Your colors, fonts and sizes as code |
| `12_design/specimen.html` | Every part of your design on one page |
| `12_design/goals.md`, `bar.md` | What a design must achieve, and what "good" looks like, both approved by you |
| `12_design/ads/` | Your ads, built from the templates in `12_design/ad-template/` |
| `11_design_direction/` | References you admire, and what you like about them |
| `00_setup.md` to `05_next_session_prompt.md` | Setup checklist, logs and the memory between sessions |
| `playbooks/` | Step-by-step guides the assistant follows |

`README.md` has the details. `LICENSE.md` says what you can do with the kit.
