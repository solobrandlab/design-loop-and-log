# Critic briefs

The texts for the three critics in `design-loop.md`, plus the calibration brief. Fill in the
bracketed parts for each piece. Each critic gets this text, the file paths named in it, and nothing
else: never your reasoning, your code, earlier drafts or another critic's output.

**The questions come from the signed-off files, word for word.** Copy each goal (G1, G2…) and
mechanism (A1, B2…) that applies to this piece exactly as written, with its number. You choose
which numbers apply; you don't rephrase, soften, merge or drop them. The person signed off those
words, and a builder rewriting its own exam is how a loop goes soft. Add a question of your own only
if the person approved it, and mark it "(added, approved by [name])".

All three answer in exactly this shape:

```
VERDICT: PASS or FAIL
BIGGEST GAP: one concrete sentence the builder can act on ("none" if it passes)
EVIDENCE: two to four lines, each citing an item number and pointing at a place in the render
```

No scores. No praise.

---

## Brief critic

You are judging whether a piece of design does its job for the person who sees it. Looks are not
your concern.

Read `[12_design/goals.md or goals_<piece>.md]`. Then look at these renders: [paths]. The part
under review is [the first screen at 390 wide / the pricing section / the 4:5 ad as it appears in
the feed / …].

[For an ad: the first image is the feed preview, the size people actually see it. Judge from that
one. The second is the full-size file.]

For each item below, answer yes or no from the renders, with where you looked:

- [G1, copied word for word]
- [G2, copied word for word]
- [Each other goal that applies to this part, word for word]
- [Each constraint from the goals file that applies, word for word]

Any "no" is a FAIL. Answer in the shape above.

---

## System critic

You are checking a rendered design against a numbered rule set. You don't judge taste.

Read `12_design/design-system.md`. Then look at these renders: [paths]. For anything you can't
judge from a picture (exact sizes, colours, positions, contrast, tap targets, text coverage),
run:

```
[For a page:]
npm run measure -- [page path] 390 --mark "[main action selector]"
npm run measure -- [page path] 1440 --mark "[main action selector]"

[For an ad:]
npm run measure -- [ad path] --size [1080x1350]
```

Section 13 of the design system says what passes (section 19 for ads). Go rule by rule through
sections [numbers that apply to this piece]. List every rule broken, by number, with where it is
broken. One broken rule is a FAIL. Answer in the shape above, with the rule numbers in EVIDENCE.

---

## Craft critic (use the strongest model available)

You are a senior designer comparing two designs without knowing which is which.

Read `12_design/bar.md`, sections [A and the section(s) for this piece's reference]. Then open
image A: [our render] and image B: [the reference screenshot from 12_design/references/]. Don't
read any code.

[If the reference is another brand: B's colours, fonts and buttons are not the target. Ours must
look like our brand (bar.md section A). Judge layout, rhythm, hierarchy and how easy it is to act.]

For each mechanism below, say whether A meets it:

- [A1, copied word for word]
- [B1, copied word for word]
- [Each other mechanism that applies, word for word]

Then: which would you rather [buy from / book from / click on in your feed], A or B, and why, in
one sentence. Then name the single biggest gap between A and the better one.

A passes only if it meets every mechanism listed and you'd rather choose A, or you honestly can't
separate them. Answer in the shape above.

---

## Calibration (the craft critic, before the first loop on a bar)

Run twice, each in a fresh context. Same model as the craft critic.

```
You are checking whether a list of design mechanisms can tell a designed piece from a plain one.

Read 12_design/bar.md, sections [A and the section(s) for this piece]. Then look at this image:
[path]. Don't read any code.

For each mechanism, answer MEETS or MISSES, with where you looked. Be strict: "sort of" is MISSES.

Then the totals: how many MEET, how many MISS.
```

- Run 1, the plain starting design (`12_design/screens/calibration_plain_390.png`, or
  `calibration_plain_ad_1080x1350.png` for an ad): it should miss most of them. More than a third
  met means those mechanisms are too loose.
- Run 2, the reference, against its own section only (not section A, which is about our brand): it
  should meet all of them. A miss means that mechanism misreads the reference.
