# Image style

How generated images stay consistent. Optional: only used if image generation is turned on
(`../../playbooks/images.md`). This folder starts empty on purpose: with no style lock, your
prompt is sent as written.

- `style-lock.md`: one paragraph put in front of every prompt, word for word. Leave no placeholder
  text in it, because the model reads that too.
- `anchor.png` (optional): a reference image sent with every call, so new images match its look.
  More references can go in as `ref-1.png`, `ref-2.png`.
- A second style: make a subfolder (`people/`) with its own `style-lock.md` and `anchor.png`, then
  `npm run image -- <name> "<prompt>" --style people`.

A style lock covers: photograph or illustration, and for which brand; the light; four to six
colours from `../../12_design/design-system.md`; the mood in three words; lens and finish; and the
hard nos (no text, no logos, no faces). Or ask your AI: "Write a style lock from the design system."

Workflow: make a few images at `--quality low` with no lock, write the lock, tune it until one image
is right, save that one here as `anchor.png`, then make the set at high quality.
