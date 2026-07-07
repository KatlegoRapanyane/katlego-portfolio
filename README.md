# Katlego Rapanyane — Cinematic Portfolio Hero

A fullscreen, sticky video hero built for a talking-head portrait clip, with
a Three.js ambient bokeh layer, GSAP entrance choreography, and CSS Modules
for styling.

## Stack

- Next.js 14 (App Router)
- React 18
- three.js — ambient particle layer (`CinematicLayer`)
- GSAP — entrance animation timeline
- CSS Modules — no global framework, full control over the cinematic look

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```
app/
  layout.js            # loads Fraunces (display) + Inter (body) via next/font
  page.js               # composes <VideoIntro /> + a placeholder next section
  page.module.css
  globals.css           # design tokens (color, type, easing) as CSS variables
components/
  VideoIntro/
    VideoIntro.jsx       # hero markup, video controls, GSAP timeline, social row
    VideoIntro.module.css
  CinematicLayer/
    CinematicLayer.jsx   # three.js bokeh particle field + mouse parallax
  Work/
    Work.jsx              # "Selected Work" — real project cards, scroll reveal
    Work.module.css
  Skills/
    Skills.jsx            # grouped, playful skills section, scroll reveal
    Skills.module.css
  Connect/
    Connect.jsx           # closing CTA — email, GitHub, LinkedIn
    Connect.module.css
  Icons/
    Icons.jsx              # shared inline SVG icons (GitHub, LinkedIn, VS Code, mail, external link)
lib/
  links.js                # single place to update GitHub/LinkedIn/email/marketplace URLs
public/
  videos/
    katlego-hero.mp4     # remuxed copy of the uploaded clip (broad browser support)
    katlego-hero.mov      # original file, kept as a fallback <source>
```

## Sections added after the hero

1. **Work** (`#work`) — three real projects pulled from the CV: Katlego Code
   Sound, Sammy's Beauty Salon, Applications Portal. The Katlego Code Sound
   card links out to a VS Code Marketplace search for its exact name, so
   anyone can find the published extension.
2. **Skills** (`#skills`) — grouped into "Languages & Frameworks," "Cloud &
   Deployment," "Tools & Craft," and "The Human Side," with playful
   hover-tilt pills and a separate row for the four spoken languages.
   Deliberately a little fun/irreverent in tone per your CV being a "fun CV."
3. **Connect** — closing CTA with email, GitHub, and LinkedIn buttons.

### ⚠️ One thing to fix before shipping

`lib/links.js` has a placeholder LinkedIn URL:

```js
linkedin: "https://www.linkedin.com/in/REPLACE-ME",
```

Your CV doesn't list a LinkedIn URL, so I couldn't fill in the real one —
swap that single line for your actual profile link and both the hero social
row and the Connect footer will pick it up automatically.

## Why two video files

The uploaded clip is H.264/AAC inside a `.mov` container, which Safari plays
natively but which some Chromium builds refuse to load by MIME type alone.
`katlego-hero.mp4` is a lossless remux (same video/audio streams, `.mp4`
container, `faststart` for quick playback start) used as the primary
`<source>`, with the original `.mov` listed as a fallback. No re-encoding
was needed since the source was already H.264/AAC.

## Design notes

- **Video is portrait (9:16).** Rather than stretching it to fill the
  screen, the foreground clip stays in its native aspect ratio inside a
  framed panel with a warm inner glow, and a heavily blurred, darkened,
  scaled-up duplicate fills the rest of the viewport as ambient light.
- **Sticky hero + slide-over reveal.** The hero section is `position:
  sticky; top: 0; height: 100vh` with `z-index: 0`. The next section in
  `app/page.js` uses `z-index: 10`, so scrolling causes it to slide up and
  over the hero rather than the hero scrolling away underneath it.
- **Type pairing.** Fraunces (a display serif with real optical weight) for
  the stacked name, Inter for everything functional — tagline, subtitle,
  meta row, controls. The second name line picks up an ember gradient to
  give the lockup a single focal accent instead of over-decorating both
  words.
- **Three.js layer** renders ~90 soft circular sprites with additive
  blending, sine-driven per-particle drift, and a gentle camera parallax
  tied to pointer position. It disposes its geometry, material, texture,
  and renderer on unmount, and is capped at 1.75x pixel ratio for
  performance.

## Customizing

- Swap the copy in `components/VideoIntro/VideoIntro.jsx` (eyebrow, name,
  subtitle, meta row).
- Adjust the palette in `app/globals.css` — every color used across both
  components is a CSS variable defined there.
- Change particle count/behavior via the `particleCount` prop on
  `<CinematicLayer />`, or tune `speeds`/`phases` ranges inside the
  component for a calmer or busier drift.
- Replace the placeholder `#work` section in `app/page.js` with real
  portfolio content (the projects and work experience from your CV are a
  natural fit: Katlego Code Sound, Sammy's Beauty Salon, Applications
  Portal, and the Wits Health Science Research Office role).
