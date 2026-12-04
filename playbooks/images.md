# Playbook: image generation (optional)

For you, the AI assistant. Image generation lets you make images for mockups: a hero photo, product
shots, illustrations. **It is optional.** Everything else in the kit works without it. Walk the
person through it only if they say yes.

## First, offer the three options

Say this in your own words, briefly:

1. **No image generation.** Use their real photos (best for anything that ships), free stock photos,
   or the grey placeholders already in the design. Costs nothing.
2. **Make images by hand in the ChatGPT or Gemini app** (or any image tool they already pay for),
   download them, and put them in `11_design_direction/generated_images/`. No setup. You can use
   them in designs from there.
3. **Let you generate images directly** with the OpenAI API. About 10 minutes to set up. Billed per
   image, roughly 1 cent (low quality, for testing ideas) to about 25 cents (high quality, large).
   Current prices: https://openai.com/api/pricing

If they choose 3, continue. If they use another service with an API (Higgsfield, Google, Replicate,
fal and others), see "Other image services" at the end.

## Setting up the OpenAI API (option 3)

Go one step at a time and wait for "done" after each.

**1. An API account.** "Go to https://platform.openai.com and sign up or log in. This is separate
from a ChatGPT subscription: ChatGPT Plus does not include API use, and API use is billed on its own."

**2. Credit and a spending limit.** "In the platform, open Settings, then Billing. Add a payment
method and buy a small amount of credit, $5 to $10 is plenty to start. Then, under Limits, set a
monthly budget you're comfortable with, so it can never surprise you."

**3. Verification, if asked.** Some newer image models need the organisation to be verified (a
quick ID check) under Settings, then General. If a test later says the model needs verification,
send them there.

**4. A key.** "Open the API keys page (https://platform.openai.com/api-keys), click 'Create new
secret key', name it after this project, and copy it. **Don't paste it into this chat.** I'll open
a private file for you to paste it into."

**5. The .env file.** Copy `.env.example` to `.env` in this folder (you do this). Then open `.env`
for them in a plain text editor:
- Mac: run `open -e .env` (opens TextEdit).
- Windows: run `notepad .env`.

Tell them: "Paste your key straight after `OPENAI_API_KEY=` with no spaces, save, and close the
file." Files starting with a dot are hidden in Finder and File Explorer; that is normal. `.env` is
excluded from version history and is never shared.

If they paste the key into the chat by mistake: tell them to delete that key on the API keys page
and create a new one, and don't write the pasted key anywhere.

**6. Test it.** Run `npm run image -- --list-models`, then `npm run image -- --test` (a cheap,
low-quality image of a mug). Show them the image from `11_design_direction/generated_images/`.
If it fails, the script says why in plain words (key, credit, verification or model); fix that
step and test again.

**Which model.** Leave `IMAGE_MODEL` blank in `.env` and the script always uses the newest image
model on their account. To pin one, set `IMAGE_MODEL=` to a name from `--list-models`.

Note the result in `00_setup.md` and run `npm run doctor`: image generation shows OK.

## Keeping images consistent: the style lock

Before making a set, write `11_design_direction/image_style/style-lock.md`: one paragraph that goes
in front of every prompt. Draft it from the design system and show it to them. It covers:

- Photograph or illustration, and for which brand.
- The light (direction, softness, time of day).
- Four to six colours from `12_design/design-system.md`, in words.
- The mood in three words.
- Lens and finish (shallow depth of field, matte, fine grain).
- The hard nos: no text, no logos, no faces of real people, nothing that looks like a real customer.

Then: make three or four images at `--quality low` without the lock, then with it, and compare.
Tune the lock until one image is right; save that one as `image_style/anchor.png` (it is sent as a
reference with every later image). Only then make final images at high quality.

## Using it

```
npm run image -- hero "a ceramic mug on an oak table, morning light"
npm run image -- hero "..." --quality low --size 1024x1024
npm run image -- team "..." --style people
npm run image -- hero "..." --ref 12_design/references/mood.png
```

Each image lands in `11_design_direction/generated_images/` with a `.txt` beside it recording the
prompt, model and settings. Images are never overwritten.

Rules:
- `--quality low` while exploring. High only for images someone will review.
- Ask before generating more than about ten high-quality images in one go.
- Never generate a person who could pass for a real customer, employee or the business owner, and
  never use a generated image as proof (results, before and after, testimonials).
- Generated images are for mockups and direction. The person checks rights and brand approval
  before any of them ships. Record used images in `03_work_log.md`.

## Other image services

If they already pay for another service with an API, you can add a script for it beside
`scripts/gen-image.mjs`, following the same pattern: read the key from `.env`, prepend the style
lock, save to `generated_images/` with a `.txt` record, never overwrite. Use the service's own API
documentation, and tell them what it will cost per image before the first call. Add the new key's
name to `.env.example` (without a value).
