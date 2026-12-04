# Design system: [Brand or project name]

<!-- STATUS: BLANK. Setup fills this in (playbooks/setup.md, step 8). Delete this line when filled. -->

**The system critic reads this file and nothing else.** Every rule is numbered so a critic, a
designer or a developer can cite it ("breaks 3.2"). Every rule can be checked by looking or
measuring. "Generous whitespace" is not a rule. "Sections are 56px apart on a phone and 120px on
desktop" is.

Companion files in this folder:

| File | What it is |
|---|---|
| `tokens.css` | Every value below as a CSS variable (`--ds-…`). Pages use tokens, never raw values. |
| `components.css` | Every component in section 6 and 7, built once. Pages reuse it. |
| `specimen.html` | Every token and component on one page, with real copy. `?clean=1` hides the notes. |
| `goals.md` | What the first piece must achieve. The brief critic's file. |
| `bar.md` | The quality bar from your references. The craft critic's file. |
| `ads.css`, `ad-template/` | Ad layouts and starting files for static ads (section 19). |
| `goals_<piece>.md` | Goals for each piece after the first. |
| `screens/` | Renders at phone and desktop width, and ads at their exact sizes. |

**Changing a rule.** Strike the old one, add the new one marked with who and when, and log it in
`../01_project_log.md`. Never edit a rule silently: the next session needs to know it was a decision.
Example: ~~3.2 Section spacing 48px.~~ **3.2 Section spacing 56px on phones (Sam, 2026-10-02).**

---

## 0. Where every value comes from

Sources, in order of authority. When two disagree, the higher one wins.

1. [**Your live site** at `https://…`, captured YYYY-MM-DD with `npm run capture`
   (`../11_design_direction/captures/<name>/summary.md`). Values are read from the page's computed
   styles, not estimated from a screenshot.]
2. [**Brand guide** at `…` (PDF, Figma, Notion), version or date.]
3. [**Where the brand has no component**, one is designed from the tokens above and marked **New**
   in section 6.]
4. [**References** in `../11_design_direction/swipe_file.md` inform layout only (section 16). No
   colour, font or button style comes from them.]

A value that is in none of the sources is marked **Added**, with the reason, and listed here:
[none yet].

Notes for the team that are not design rules (for example, "the live site's inner pages don't
load the brand font"): [none].

## 1. Colour

| Token (`tokens.css`) | Value | From | Job |
|---|---|---|---|
| `--ds-bg` | `#` | [source, e.g. site `body` background] | Page ground |
| `--ds-bg-2` | `#` | | Alternate sections, insets |
| `--ds-surface` | `#` | | Cards, fields, panels |
| `--ds-ink` | `#` | | Headings, strong text, primary button, dark bands |
| `--ds-body` | `#` | | Paragraphs |
| `--ds-muted` | `#` | | Captions, secondary text |
| `--ds-line` / `--ds-line-soft` | | | Borders, hairlines |
| `--ds-primary` / `--ds-on-primary` | | | Primary button |
| `--ds-accent` / `--ds-accent-soft` | | | Links, icons, highlights |
| `--ds-dark` / `--ds-on-dark` / `--ds-on-dark-body` | | | Dark bands |
| `--ds-error` / `--ds-error-bg` | | [often **Added**: many brands have none] | Form errors only |
| `--ds-success` | | | Confirmations only |
| `--ds-focus` | | | Focus ring |

Not used, on purpose: [colours found in the capture that are left out, and why. Example: "the
site's old green, used only in a retired banner".]

Rules:

- 1.1 Every colour on a page is a token above. Anything else is a defect.
- 1.2 Each colour has one job (the Job column). [Accent] is used at most [two] times per screen.
- 1.3 **Added colours, and why.** [Name each one, its contrast and who approved it.]
- 1.4 [Colours that may never carry text, with their contrast. Example: "grey #8E8F80 is 3.0:1 on
  the ground, so it draws borders only".]
- 1.5 Dark bands: [how many per page, never adjacent, which sections].
- 1.6 Section grounds in page order: [header bg, hero bg, …]. Two adjacent sections never share a ground.
- 1.7 Textures or gradients: [none / named treatments built only from the tokens above].

## 2. Type

[Families and weights, and where they load from. Example: "Inter 400, 500, 600 from Google Fonts,
loaded by `tokens.css`. No other weights."]

| Role | Face, weight, line height, tracking | Phone (390) | Desktop (1440) | From |
|---|---|---|---|---|
| h1 | | px | px | |
| h2 | | px | px | |
| h3 | | px | px | |
| Lead | | px | px | |
| Body | | 16px | 16 to 18px | |
| Small | | px | px | |
| Fine print | | px | px | |
| Label (eyebrow) | [weight, tracking, case] | px | px | |
| Price or big figure | | px | px | |
| Field text | | 16px | 16px | Under 16px, iPhones zoom the page when a field is tapped |

Rules:

- 2.1 [Two] families only. A third is a defect.
- 2.2 No more than [three] type sizes on any one screen.
- 2.3 No h1 or h2 runs past [three] lines at 390 wide.
- 2.4 Running text is capped at [65ch]; the lead at [54ch].
- 2.5 Bold: [where it is used, at most one bold run per paragraph].
- 2.6 Highlighted word in headings: [style; at most one per heading, never in body text or buttons].

## 3. Spacing

The scale: [4, 8, 12, 16, 24, 32, 48, 64, 96, 128] (tokens `--ds-s1` to `--ds-s10`).
[If the brand's own site uses a different scale, use its values and say so.]

| Token or use | Phone | Desktop | From |
|---|---|---|---|
| `--ds-sec` section padding, top and bottom | px | px | |
| `--ds-gutter` side padding | px | px | |
| `--ds-wide` max content width | px | px | |
| Section intro to content | px | px | |
| Label to heading | px | px | |
| Card padding | px | px | |
| Gap between cards | px | px | |
| Button block above | px | px | |

- 3.1 Every padding and gap is from the scale or the table. Anything else is a defect.
- 3.2 Nothing interactive sits closer than 16px to the screen edge.
- 3.3 Every tap target is at least 44px tall. Links inside a sentence are exempt.
- 3.4 [Sticky bars: padding, safe-area bottom, and the space reserved so they never cover the footer.]

## 4. Layout, radius, border, shadow

- 4.1 Container [1200]px with the gutter. Breakpoints: [768, 980, 1200]. Nothing else.
- 4.2 Phones are one column. In split sections the [image / text] comes first on phones.
- 4.3 Split ratios: [hero 1.1fr .9fr, …]. Column gap [clamp(32px,5vw,72px)].
- 4.4 Radius: [6px tags, 10px fields, 16px cards and images, 24px panels, pill buttons]. Nothing else.
- 4.5 Borders: [cards 1px line-soft; fields 1px line; …].
- 4.6 Shadows: [the tokens, and where each is allowed. One floating panel per page uses the deepest].
- 4.7 Every image has a set aspect ratio so nothing shifts while loading (section 9).

## 5. The first screen, measured

Where most visitors decide. Measured with `npm run measure -- <page> 390 --mark "<main action>"`.

| Order | Element | Notes |
|---|---|---|
| 1 | Header | [height] |
| 2 | [Label / h1 / lead / …] | [lines at 390] |
| n | **[Main action] top** | **[px from page top]** |

- 5.1 Pass criteria: at 390 wide the [main action] starts at or above [px] (it shows on the first
  screen of an iPhone, 844px tall). At 1440 it is inside the first 900px.
- 5.2 Nothing is added between the header and the main action except what is in the table.

## 6. Components

Each component says where it came from: **Brand** (copied from a named part of the live site or
guide) or **New** (built from the tokens where the brand has nothing). Each lists its parts, sizes
and states: default, hover, focus, active, disabled, error. Built once in `components.css`.

- 6.0 Small parts: 6.0.1 chip, 6.0.2 tag, 6.0.3 icon tile, 6.0.4 checklist. [sizes, borders, grounds]
- 6.1 Header: [logo size, nav, height, phone menu]
- 6.2 Hero: [order of parts, padding, image or none]
- 6.3 Feature row: [tile, title, text; columns per width]
- 6.4 Card: [image ratio, padding, radius, shadow]
- 6.5 Steps: [numbering style, layout per width]
- 6.6 Dark band: [ground, text colours, button]
- 6.7 Offer or pricing panel: [parts, the price style]
- 6.8 Form: [field height, labels above, help text, error message with icon and words, checkbox]
- 6.9 FAQ: [row style, indicator, one open at a time or not]
- 6.10 Quote: [real words only, exactly as said]
- 6.11 Final call: [ground, layout]
- 6.12 Footer: [links, legal line, padding under a sticky bar]
- 6.13 Sticky bar on phones: [when it shows, contents]
- [6.14 onward: components this project adds]

## 7. Buttons

- 7.1 **Primary:** [ground, text, border, font, padding, height, radius]. Hover: [ ]. One job:
  [the main action]. [At most one primary button per screen.]
- 7.2 **Secondary:** [ ]. 7.2a **On dark:** [ ].
- 7.3 Focus on any button: [2px focus outline, 3px offset]. Disabled: [ ].
- 7.4 Small button: [44px tall], only for [ ].
- 7.5 Text link with arrow: [ ].
- 7.6 Button words: [sentence case; say what happens ("Book a call"), not "Submit"; never the price
  unless decided].

## 8. Proportions

- 8.1 Dark grounds about [15]% of page height at 390.
- 8.2 Accent under [2]% of page area: icons, links, small labels.
- 8.3 At most one highlighted heading word visible per screen.

## 9. Images

| Slot | Source | Ratio, crop | Radius | Count |
|---|---|---|---|---|
| [Hero] | [real photo / product shot / generated, see 9.3] | [4:3, cover] | | |

- 9.1 [How many image slots, and where none go.]
- 9.2 Real people and real customers only. Never generate a person who could be mistaken for a
  real customer, employee or the founder.
- 9.3 Generated images (optional, `npm run image`) follow the style lock in
  `../11_design_direction/image_style/style-lock.md` and are for [mockups only / approved slots].
- 9.4 Every image has `width` and `height` attributes, and `alt` text if it carries meaning.
- 9.5 Images are served at the size shown (`srcset`), not scaled down from a huge file.

## 10. Copy rules the design enforces

- 10.1 Words come from [the copy source]. The design may restructure (split a line, turn a sentence
  into icon rows, make a heading a label) and may bold. It may not add claims.
- 10.2 Unconfirmed facts show as `[needs …]` placeholders until confirmed. Never invent proof:
  numbers, reviews, logos, quotes.
- 10.3 Each fact appears in one form only ("30 minutes", not also "half an hour").

## 11. Icons

- 11.1 One family: [Lucide / Phosphor / the brand's own], stroke [1.75], [round] caps and joins. A
  second family or a mix of filled and outline is a defect.
- 11.2 Sizes: [24px default, 18px in buttons, 16px inline].
- 11.3 Colour: [accent on light, on-dark on dark]. Inline SVG with `stroke="currentColor"`.

## 12. Motion

- 12.1 Durations: [.15s for colour, .25s for movement], ease. Nothing else moves.
- 12.2 No content starts hidden and fades in on scroll: slow phones and screenshots miss it.
- 12.3 `prefers-reduced-motion: reduce` turns every transition off.

## 13. Measurement

Run at 390 and 1440 on the specimen and on every page version:

```
npm run measure -- 12_design/v1/page.html 390 --mark "<main action selector>"
npm run measure -- 12_design/v1/page.html 1440 --mark "<main action selector>"
```

It reports: tokens loaded, fonts used, type sizes (page and first screen), where each marked element
starts, sideways scroll, tap targets under 44px, controls near the edge, text failing contrast,
images without alt text or size.

Pass: tokens loaded; fonts as section 2; first-screen sizes within 2.2; marks within 5.1; and every
problem list empty. Ads are measured with `--size` instead (section 19). Last measured: [page, date, results].

## 14. Build map

Where this will be built: [Webflow / WordPress / Shopify / Framer / GoHighLevel / custom code /
handed to a developer from Figma]. How each part is built there:

| Part | Built as | Note |
|---|---|---|
| [Header, footer] | [native elements styled by class / custom code] | |
| [Form] | [the platform's own form, restyled] | |

- 14.1 Tokens and components go in [where the platform takes custom CSS], scoped under `.ds` and
  prefixed `--ds-` so nothing collides with the platform's own styles.
- 14.2 [What the client must be able to edit without a developer.]

## 15. Accessibility

Contrast for every text and ground pair used (WCAG 2.2: 4.5:1 for text under 24px, 3:1 for large
text and for borders of controls). `npm run measure` flags failures; record the pairs here.

| Text | Ground | Ratio |
|---|---|---|
| ink | bg / bg-2 / surface | |
| body | bg / bg-2 / surface | |
| muted | bg / bg-2 | |
| on-primary | primary | |
| on-dark / on-dark-body | dark | |

- 15.1 Visible focus state on every interactive element (7.3).
- 15.2 Tap targets: rule 3.3. Fields use 16px text.
- 15.3 Fields have visible labels, `autocomplete` values, and errors in words, not colour alone.
- 15.4 Meaningful images have alt text; decorative ones have `alt=""`.

## 16. What came from the references (layout only)

- **[Reference name]** (`../11_design_direction/screenshots/…`). Taken: [layout ideas]. Not taken:
  [its colours, fonts, claims].

## 17. For the Design Loop

The three critics' files: this one (system), the piece's goals file (brief: `goals.md` or
`goals_<piece>.md`), `bar.md` (craft). References for
the craft critic: [paths]. Copy source: [path]. See `../playbooks/design-loop.md`.

## 18. Decisions and what is still open

Decided (who, date):

1. [ ]

Open:

1. [ ]

## 19. Ads

<!-- Filled in when the first ad is designed (playbooks/ads.md). Delete this section if ads aren't
     part of this project. -->

Static image ads use the same colours and fonts as the pages, through `tokens.css`, with layouts
from `ads.css`. Measured with `npm run measure -- <ad> --size 1080x1350`. Sizes and safe zones are
in `../ad-formats.json` (last checked: [date]).

| Size | Pixels | Used for | Layout |
|---|---|---|---|
| 4:5 | 1080 x 1350 | Feeds (designed first) | [split / overlay / type] |
| 9:16 | 1080 x 1920 | Stories and Reels | [overlay with story safe area] |
| 1:1 | 1080 x 1080 | Carousel cards, other placements | [side by side] |

- 19.1 Type on a 1080-wide ad: headline [96]px (never under 80px), supporting line [44]px, nothing
  under 36px (about 13px in a phone feed). One typeface for the headline; [two] sizes plus the
  headline at most.
- 19.2 One message per ad: one headline, one supporting line at most, one offer.
- 19.3 Text covers no more than [25]% of the image (`measure` reports it).
- 19.4 Logo: [where, how big]. Present on every ad.
- 19.5 9:16: words, logo and buttons stay inside the safe area (top [14]%, bottom [35]%, sides
  [6]% are covered by Meta). Pictures may fill the whole frame.
- 19.6 Text on photos sits on a fade or a solid panel and passes contrast (section 15).
- 19.7 The button in the picture, if any, says the same as Meta's button chosen in `ad-copy.md`.
- 19.8 Photos: [real only / generated allowed for (what)]. Never a posed stock person presented as a
  customer.
- 19.9 Matches its landing page: same offer, same key words, same colours and type.
