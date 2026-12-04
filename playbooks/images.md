# Playbook: images

For you, the AI assistant. How this project gets images for mockups and ads: a hero photo, product
shots, illustrations. **Everything else in the kit works without generated images.** Setup step 10
asks how the person wants to get them; this playbook says what each choice means and what to do
every time a design needs an image.

## The four ways to get images

Ask in plain words, briefly, and recommend 2 to most people:

1. **Your own photos.** Photos they already have (product shots, their shop or team, images from
   their current site) or free stock photos. They drag the files into the `12_design/assets/`
   folder. Gray placeholders hold the space until a photo is ready. Costs nothing, and real photos
   are best for anything that ships.
2. **I write the prompt, you make the image in ChatGPT or Gemini** (or any image app they already
   use). Free with a subscription they probably have. No setup. You write a complete prompt in
   their brand's style and the file name to save it as; they paste it into the app, download the
   image, and drop it into `11_design_direction/generated_images/`.
3. **Your own image tool.** Only offer this if you, the assistant, really have a built-in image
   generation tool in this app. Check your own tools; don't guess. Claude, Claude Code and Cursor
   can't make photographic images (you can still draw simple SVG icons and shapes in any mode).
4. **Connect the OpenAI API** so you make images directly. The best quality and fully hands-off.
   About 10 minutes to set up. Billed per image, roughly 1 cent (low quality, for testing ideas) to
   about 25 cents (high quality, large). Current prices: https://openai.com/api/pricing. If they
   already pay for another image service with an API (Google, Replicate, fal and others), see
   "Other image services" at the end.

Record the choice in `AGENTS.md` ("Images", in "What this project is") and in `00_setup.md` step
10. They can change it any time: update `AGENTS.md` when they do.

## When a design needs an image

Read "Images" in `AGENTS.md`, then:

- **Your own photos:** use the gray placeholder at the right aspect ratio, with a short note of what
  should go there, and add the photo to `04_open_items.md`. Tell them, the first time: "Drag the
  photo into the `12_design/assets/` folder (in Finder or File Explorer), or drop it into this chat
  if your app allows it, and I'll put it in." If they drop it into the chat, save it to
  `12_design/assets/` yourself. Swap it in, then strike the open item.
- **Prompts for ChatGPT or Gemini:** write one ready-to-paste prompt per image, in a code block:
  the style lock (below) first, then the subject, then the shape ("square", "portrait 4:5", "wide
  16:9") and "no text, no logos". Give the file name to save it as, for example
  `generated_images/hero-mug.png`. Put the placeholder in the design meanwhile, and swap the image in
  when it arrives. Record the prompt in a `.txt` file beside the image name, as the script does.
- **Your own image tool:** use it with the same prompt (style lock first), save the result to
  `11_design_direction/generated_images/` with a `.txt` record, and never overwrite an image.
- **OpenAI API:** `npm run image` (see "Using it" below).

In every mode, the rules at the end of "Using it" apply: no fake customers, no generated proof.

## Setting up the OpenAI API (option 4)

Go one step at a time and wait for "done" after each.

**1. An API account.** "Go to https://platform.openai.com and sign up or log in. This is separate
from a ChatGPT subscription: ChatGPT Plus does not include API use, and API use is billed on its own."

**2. Credit and a spending limit.** "In the platform, open Settings, then Billing. Add a payment
method and buy a small amount of credit, $5 to $10 is plenty to start. Then, under Limits, set a
monthly budget you're comfortable with, so it can never surprise you."

**3. Verification, if asked.** Some newer image models need the organization to be verified (a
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

Note the result in `00_setup.md`, set "Images" in `AGENTS.md` to the OpenAI API, and run
`npm run doctor`: "Image API" shows OK.

## Keeping images consistent: the style lock

Before making a set, write `11_design_direction/image_style/style-lock.md`: one paragraph that goes
in front of every prompt. Draft it from the design system and show it to them. It covers:

- Photograph or illustration, and for which brand.
- The light (direction, softness, time of day).
- Four to six colors from `12_design/design-system.md`, in words.
- The mood in three words.
- Lens and finish (shallow depth of field, matte, fine grain).
- The hard nos: no text, no logos, no faces of real people, nothing that looks like a real customer.

Then, with the API: make three or four images at `--quality low` without the lock, then with it,
and compare. Tune the lock until one image is right; save that one as `image_style/anchor.png` (it
is sent as a reference with every later image). Only then make final images at high quality.

With ChatGPT or Gemini: once one image is right, ask them to keep using the same chat for the rest
of the set, or to attach that image to new chats as a style reference. Save it as
`image_style/anchor.png` too.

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
