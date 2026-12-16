# Nasij — UI/UX case study

How Nasij, a link-in-bio builder that stores each page inside its own link, was designed: from problem and personas to wireframes, final UI, design tokens and results.

**Live case study:** https://elhaithemsaidberarma.github.io/link-in-bio-case-study/
**The app it describes:** https://elhaithemsaidberarma.github.io/link-in-bio/ ([repo](https://github.com/ElhaithemSaidBerarma/link-in-bio))

![Case study hero](docs/screenshot.png)

## What’s inside

1. **Problem**: why link-in-bio tools need accounts and servers, the constraints, and a "How might we".
2. **Personas**: two proto-personas, Lina (illustrator, phone-first) and Yacine (market stall, needs a printable QR).
3. **User flow**: a hand-built, accessible SVG of the creator and visitor lanes, including the broken-link branch.
4. **Wireframes → final UI**: 8 mobile screens built as HTML/CSS phone mockups. Each screen is written once from shared primitives that render as either wireframe or final UI, switched with one toggle.
5. **Design tokens**: editor colours (light/dark) with measured contrast ratios, type, shape, spacing, motion, and the 8 page themes.
6. **Before / after**: a keyboard-accessible slider comparing the v1 publish step with the shipped one, plus what changed and why.
7. **Results**: measured outcomes (Lighthouse, link length, smallest tested width), trade-offs and next steps, plus a link to the live app.

![Eight screens, final UI](docs/screens.png)
![User flow](docs/flow.png)
![Before and after](docs/before-after.png)

## Tech stack

Vite · React · TypeScript · Tailwind CSS v4 · Framer Motion · GitHub Pages. No images are used for the mockups: everything is HTML, CSS and SVG.

## Run locally

```bash
git clone https://github.com/ElhaithemSaidBerarma/link-in-bio-case-study.git
cd link-in-bio-case-study
npm install
npm run dev
```

Data is stored locally in your browser: only the light/dark preference, in `localStorage`.

---

Personas and demo content are fictional. Design and code by **El haithem Said Berarma**. MIT licensed.
