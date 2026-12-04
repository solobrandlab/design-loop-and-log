# Playbook: testing on phones

For you, the AI assistant. Most visitors see a page on a phone, and every iPhone browser (Chrome
included) uses Safari's engine. A render from Chrome on a computer misses Safari-only bugs: sticky
bars that jump, full-height sections that ignore the address bar, video that won't autoplay, fonts
that load differently. Check in Safari's engine before a design is called done.

Pick the level that fits what the person has.

## Level 1: Safari's engine, automated (Mac and Windows, no phone needed)

```
npx playwright install webkit
npm run render -- 12_design/v1/page.html 390 --browser webkit
```

Renders at true iPhone width in WebKit, the engine behind Safari. Catches most layout differences.
Compare it with the normal render. It isn't a real iPhone: it can't catch touch or address-bar issues.

## Level 2: the real phone, over Wi-Fi (Mac and Windows)

```
npm run serve -- --lan
```

It prints an address like `http://192.168.1.20:8765/12_design/specimen.html`. The person opens it on
their phone, on the same Wi-Fi. On Windows, if the firewall asks, allow Node.js on private networks
only. Stop the server with Ctrl+C when done.

## Level 3: inspecting the page on the phone

- **iPhone, needs a Mac.** On the iPhone: Settings, Apps, Safari, Advanced, turn on Web Inspector.
  On the Mac: Safari, Settings, Advanced, turn on "Show features for web developers". Connect the
  phone with a cable and trust the computer. Open the page on the phone, then on the Mac: Safari,
  Develop, the phone's name, the page.
- **Android, Mac or Windows.** On the phone, turn on Developer options (tap Build number seven
  times in Settings, About phone), then USB debugging. Connect it, open Chrome on the computer at
  `chrome://inspect`, and pick the page.
- **No iPhone, on a Mac:** Xcode (free, Mac App Store, very large download) includes the iOS
  Simulator, a virtual iPhone. Only worth it if no one on the team has an iPhone.

Log phone-only bugs in `04_open_items.md` with the device, system version and a screenshot.
