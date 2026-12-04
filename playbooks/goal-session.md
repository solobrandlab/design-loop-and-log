# Playbook: the goal session

For you, the AI assistant. Run this before designing any new piece: the first piece in setup
(steps 3 to 7), and every new page, site or ad after that. It turns what the person wants, plus one
to three references, into measurable goals and a quality bar that they sign off. The critics judge
against these two files, so the Design Loop is only as good as this session.

A **piece** is one thing being designed: a page, the pages of a small site, a set of static ads for
one campaign, or something else (an email header, a social post, a banner, a slide).

**Where the answers go**

| What | File |
|---|---|
| What the piece must achieve (the brief critic) | `12_design/goals.md` for the first piece, `12_design/goals_<piece>.md` after that |
| What "good" looks like (the craft critic) | `12_design/bar.md`, one section per reference, each labeled with the piece it applies to |
| The references and why | `11_design_direction/swipe_file.md` |

Ask in small batches and save answers as you go. Many people find this hard: they know what they
like when they see it, not in words. Your job is to do the translating, then let them correct you.

---

## Part 1. What are we designing?

Ask, in one message:

1. What is it? A single page, a website (several pages), a static ad, or something else?
2. What is the one thing someone should do after seeing it? (Book a call, buy, sign up, click
   through to a page, remember the brand.)
3. Who sees it, on what device, and where do they come from?

Then the follow-ups for its kind:

- **A page:** which page (homepage, landing page, pricing…), and where it will be built.
- **A website:** list the pages, then pick the one that matters most to design first. The others
  each get their own goal session later, which is short once the system exists.
- **A static ad:** follow Part 1 of `playbooks/ads.md` (placements, single image or carousel, what
  the campaign is for, the landing page it links to).
- **Something else:** the exact size in pixels and where it will appear. If you can't confirm the
  size, ask them to check the platform's own guide.

## Part 2. References

Ask for **one to three examples they want theirs to be as good as**, of the same kind: a pricing
page for a pricing page, ads for an ad. Specific pages, not whole websites.

- **They give a whole website:** accept it. Capture its homepage, find the page closest to what
  we're designing, capture that too, and confirm: "Is this the page you meant, or the site in general?"
- **They give a different kind** (a website as a reference for an ad): accept it for look and feel,
  and say you'll also find one example of the right kind.
- **They have none:** don't skip this. Suggest five or six: two or three well-designed examples from
  their own industry and three from neighboring ones. For ads, search the Meta Ad Library
  (https://www.facebook.com/ads/library), which shows any brand's live ads. Capture them, show
  them side by side, and ask them to pick one to three.

For each reference:
- Web pages: `npm run capture -- <url> --name <short-name>`, then
  `npm run measure -- <url> 390 --mark "<its main button>"` and the same at 1440. Note the numbers
  that matter: where the main button starts, the headline size, how many type sizes are on the
  first screen, how tall the page is.
- **If a capture shows a bot check** ("Verify you are human", "Just a moment", "Access denied"; the
  capture command warns when it sees one) or the page needs a login: the site blocks automated
  browsers. Ask the person to take screenshots in their own browser (the whole page if they can, at
  phone and desktop width) and drop them in `11_design_direction/screenshots/`. Work from those.
- Ads and anything else: save a screenshot to `11_design_direction/screenshots/` and read it
  yourself: how big the headline is compared with the whole ad, how many separate pieces of text,
  where the logo sits, how much of the ad is text.

## Part 3. What they like

For each reference, ask what they like, and **push for the specific part**. "Clean" or "modern"
isn't enough: "Which part makes it feel clean? The space around the headline? Only two colors?
The one big photo?" If they struggle, show them the screenshot with two or three things you notice
and ask which ones they mean. Pointing is easier than describing.

Also ask what they don't want from it. Write all of it into `swipe_file.md`.

## Part 4. In their words

Ask them to describe the piece in as much detail as they can:

- "What should it look like and feel like? Anything you can picture, from the overall mood to a
  single detail."
- "What has to be true for you to call it a success?"

Some people write a page; some write a line. Both are fine. Record it word for word in the goals
file under "In their words". Don't rewrite it there: it's the record of what they asked for.

## Part 5. Draft the goals and the bar

Draft both files yourself, for everyone, even people who described it in detail: a checklist finds
what they didn't think to mention. Draw on three sources and say which one each item came from:

1. **Their words** (Part 4).
2. **The references**: the numbers you measured and the parts they liked.
3. **The checklist for this kind of piece**, below. Every checklist area gets a goal or an explicit
   "not needed here".

**Goals** (`goals.md`): numbered G1, G2… and **ranked**, because the critic needs to know what wins
when two conflict. Each one has a way to check it: measure it (`npm run measure`), count it, or see
it in a render. Use real numbers taken from the references wherever you can.

**Bar** (`bar.md`): three to six mechanisms per reference, numbered by section (B1, B2…), drawn
from what they liked. Section A is fidelity to their own brand.

Turning wishes into checks:

| They say | Too vague because | Checkable version |
|---|---|---|
| "Look professional" | Can't fail it | "Three type sizes or fewer on the first screen; every section lines up to one grid" |
| "Get more leads" | That's the business result, not the design | "The quote button starts no lower than 700px from the top at 390 wide, and repeats after the reviews" |
| "Build trust" | No location, no evidence | "A real review or a client logo is visible before the first scroll on a phone" |
| "Bold" | A feeling | "The headline is at least 2.5 times body size; one strong color fills at least a third of the first screen" |
| "Easy to read" | No threshold | "Body text 17px or larger on a phone; lines no longer than 70 characters on desktop" |
| "Stop the scroll" (an ad) | A hope | "One focal image or shape takes at least half the ad; the headline reads at feed size" |

### Checklist: a web page

- **First screen on a phone** (390 by 844): what it is, who it's for and what to do, all before
  scrolling?
- **Main action:** where it first appears (px from the top at 390 and 1440), how often it
  repeats, and whether it's the most noticeable thing you can tap.
- **Proof and trust:** what kind (reviews, logos, numbers, credentials) and where. Only real proof.
- **The offer:** what you get, what it costs or how it starts, what happens next.
- **Questions and doubts:** which ones the page answers, and where.
- **Forms:** how many fields, and labels you can see.
- **Phone use:** tap target size, thumb reach, a sticky action bar or not.
- **Reading:** body size, number of type sizes, line length.
- **Images:** what they show, real or generated, and what they must never show.
- **Accessibility:** contrast and visible focus.
- **Brand:** what makes it unmistakably theirs.
- **Message match:** the ad, email or post that sends people here makes the same promise.

### Checklist: a website

Everything for a web page, for the page being designed first, plus:
- **Navigation:** every page reachable in two taps on a phone; the same header and footer everywhere.
- **Each page's one job:** written down for every page, even ones designed later.

### Checklist: a static ad

- **One message:** one idea and one headline.
- **Readable in the feed:** the headline reads at phone feed size, about 390 wide. As a default,
  propose a headline of at least 80px and no text under 36px on a 1080-wide ad.
- **The offer in about three seconds:** what it is and why now, from the image alone.
- **Brand visible:** logo or unmistakable brand color, and where it sits.
- **Not too much text:** text covers no more than about a quarter of the image (propose 25%).
- **Safe zones** for 9:16: nothing important in the margins Meta covers (`ad-formats.json`).
- **Contrast**, including text on photos.
- **Stands out in the feed** against both light and dark mode.
- **Matches the landing page:** same offer, same key words, same look.
- **The ad's text fields:** the main text's first line carries the hook; a short headline; the
  button chosen to match the next step.

### Checklist: something else

Use the ad checklist and swap "the feed" for wherever it appears: an inbox, a slide on a screen,
a banner beside an article. Size and where it's seen decide what "readable" means.

## Part 6. Could a critic fail it?

Before showing the draft, test every goal and mechanism: **could a critic give a clear pass or fail
from a render, a count or a measurement, without asking anyone?** If not, rewrite it until it could,
or drop it. When you rewrite something they said, show both: "You said 'premium'. I've written it as:
'one serif typeface, at most two colors plus neutrals, no more than one image per section'."

## Part 7. Sign-off

Show them a short summary, not the files:
- The goals in ranked order, one line each.
- The bar mechanisms, one line each, grouped by reference.
- Anything you proposed that didn't come from them, marked as yours.

Ask: "Keep, change or drop any of these? Is the order right? The critics will hold the design to
exactly this list." Make their changes, then record the sign-off at the top of the goals file and in
the bar's sign-off log: **Signed off by [name], [date]**, and delete the `STATUS: BLANK` line at the
top of each file. Add a line to `01_project_log.md`.

Then give the craft critic its pictures: for each reference in the bar, crop its best screenshot (from
`11_design_direction/captures/` or `screenshots/`) to the part it is a reference for, and save it in
`12_design/references/` as `<letter>_<site>_<part>.png`, for example `b_acme_hero_390.png`.

Goals can change later. Changing a signed-off goal is a ruling: strike and mark it, as in `AGENTS.md`.

## Part 8. Then design it, and loop once

1. Build v1 (`AGENTS.md`, "Building a piece"), run the checks, and show it.
2. Run the **Design Loop** on the most important part: the first screen on a phone for a page, the
   4:5 version for an ad. This loop is part of every goal session; it's where the signed-off goals
   earn their keep. Follow `playbooks/design-loop.md`, including the first-time explanation if this
   is their first loop.
3. If the person says to skip it, say once what they'll miss ("the critics catch what we both stop
   seeing after a few rounds"), then respect it and note it in `01_project_log.md`.
