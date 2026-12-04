# Ads

One folder per campaign, versions inside it, the same as pages:

```
ads/<campaign>/v1/4x5.html     built from ../ad-template/4x5.html
ads/<campaign>/v1/9x16.html
ads/<campaign>/v1/1x1.html
ads/<campaign>/ad-copy.md      main text, headline, description, button
```

The goals for a campaign live in `../goals_<campaign>.md`. How to build, check and hand off:
`../../playbooks/ads.md`. When a template is copied in here, its stylesheet links gain three
levels (`../../../tokens.css`).
