# Playbook: static ads

For you, the AI assistant. How to design static image ads for Meta (Facebook and Instagram) with
the same design system as the person's pages. Other paid platforms work the same way at their own
sizes. Video and animated ads are not covered.

Facebook and Instagram aren't designed separately: one Meta campaign shows the same ad on both.
Three sizes cover nearly every placement. They live in `ad-formats.json`, with the date they were
last checked.

| Size | Pixels | Where |
|---|---|---|
| 4:5 | 1080 by 1350 | Feeds. **Design this first.** |
| 9:16 | 1080 by 1920 | Stories and Reels. Keep important things out of the safe-zone margins. |
| 1:1 | 1080 by 1080 | Carousel cards, Marketplace, most other placements |
| 1.91:1 (optional) | 1200 by 628 | Link ads; reusable on Google Display and LinkedIn |

## Part 1. Before the first ad

**Check the sizes are current.** Read `lastChecked` in `ad-formats.json`. If you can browse the web,
open Meta's Ads Guide (https://www.facebook.com/business/ads-guide), check the image sizes and the
Stories and Reels safe zones, update the file if anything changed, and set `lastChecked` to today.
If you can't browse, use the file as it is and tell the person: "Check the safe zones in the Ads
Manager preview when you upload; Meta adjusts them from time to time."

**Ask** (one message):
1. Where should it run: feeds only, or Stories and Reels too? (If unsure: all three sizes, since
   Meta places ads automatically by default.)
2. A single image, or a carousel (several cards people swipe through)?
3. What is the campaign for, and which page does the ad link to? If that page was designed in this
   folder, say you'll match it.
4. How many versions do they want to test? (Two or three different hooks is common. Start with one
   and make variations once it passes.)
5. Where do the words come from: theirs, or drafted with you and approved?

Then run the goal session (`playbooks/goal-session.md`) with kind "static ad". References come from
the Meta Ad Library (https://www.facebook.com/ads/library): search a brand they admire or a
competitor, and screenshot the ads they like into `11_design_direction/screenshots/ads/`.

If the landing page exists, draft the ad's goals and bar from it: same offer, same key words, same
colors and type. That's message match, and it's a goal in its own right.

## Part 2. Build

Each ad is an HTML file at its exact size, using the same `tokens.css` as everything else plus
`ads.css` for ad layouts. The starting files are in `12_design/ad-template/`:

```
12_design/ads/<campaign>/v1/4x5.html     copy of ad-template/4x5.html
12_design/ads/<campaign>/v1/9x16.html    later, rearranged from the 4:5
12_design/ads/<campaign>/v1/1x1.html     later, rearranged from the 4:5
12_design/ads/<campaign>/ad-copy.md      main text, headline, description, button
```

- Copy the template, keep its size, and build with the layouts and parts in `ads.css`. A new
  layout or part goes into `ads.css` and the ad template first, and gets a rule in section 19 of
  `design-system.md`.
- **4:5 first.** Get it through the checks (and the loop, the first time). Then make 9:16 and 1:1 by
  rearranging, not cropping: 9:16 has room above and below but loses the margins to Meta's
  interface; 1:1 is shorter, so something usually moves beside something else.
- Images: follow "Images" in `AGENTS.md` and `playbooks/images.md` (real photos in
  `12_design/assets/`, or generated ones). Never a stock photo of a person posing as a customer.
- **No invented proof.** No made-up ratings, review counts, client logos or "as seen in".
- Write `ad-copy.md` for every ad: main text (hook in the first 125 characters), headline (about 40
  characters), description (optional), and the button from Meta's list.

## Part 3. Check

```
npm run render -- 12_design/ads/<campaign>/v1/4x5.html --size 1080x1350 --feed
npm run measure -- 12_design/ads/<campaign>/v1/4x5.html --size 1080x1350
```

- `render --size` writes the upload-ready PNG at the exact size. `--feed` also writes a phone-sized
  preview: the ad inside a mock feed post (or, for 9:16, a mock Story with Meta's margins shaded).
  **Show the person the feed preview first.** That's how their audience sees it.
- `measure --size` reports the smallest and largest text (and how big each looks in the feed), how
  much of the ad is covered by text, anything inside the 9:16 safe-zone margins, anything cut off
  at the edges, and contrast.
- Compare the results with section 19 of `design-system.md` and the ad's goals.

For the Design Loop, the critics look at both images: the feed preview for the brief critic ("does
it work in the feed?") and the full-size PNG for the craft critic.

## Part 4. Hand off

When an ad is approved, copy its PNGs to `13_handoff/ads/<campaign>/`, named
`<campaign>_<version>_<ratio>.png` (for example `spring-offer_hook-a_4x5.png`), with `ad-copy.md`
beside them. Uploading to Ads Manager is the person's job: never upload or publish anything yourself.
