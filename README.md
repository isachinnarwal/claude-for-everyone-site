# Claude for Everyone — course materials site

The study-layer website for the **Claude for Everyone** YouTube course: readings, practice files, printable cards, and level quizzes. Static HTML/CSS/JS, no build step, deployed on Netlify from this repo.

## How it works

- **Materials live on Google Drive** (one shared folder per level). The site embeds/links them by file ID, so a doc revised in Drive updates live with no redeploy.
- **This repo owns structure and text.** Adding a level, changing copy, or wiring new files = edit HTML, commit, push. Netlify auto-deploys `main`.
- `drive-manifest.json` is the ID map for every Drive file the site references (extracted 2026-07-14). Update it when files are added or replaced so the IDs stay findable.

## Layout

```
index.html        course home: level cards, how the materials work
level-0.html      Level 0: per-video materials + interactive quiz
site.css   design system (tokens from the course visual guide)
site.js    Drive preview toggles + self-graded quiz
drive-manifest.json
```

## Conventions

- Design tokens (colors/fonts) mirror the course's `Course Visual Guide` (Space Grotesk / Lora / JetBrains Mono; paper-oat-terra palette). Keep new pages on the same tokens.
- Drive URL patterns: preview iframe `/file/d/<id>/preview` · open `/file/d/<id>/view` · direct download `uc?export=download&id=<id>`.
- YouTube embeds: each video section has a `<!-- YT:L0.x -->` marker with a `.yt-pending` placeholder. When a video publishes, replace the placeholder with `<div class="ytslot"><iframe src="https://www.youtube-nocookie.com/embed/<VIDEO_ID>" title="..." allowfullscreen></iframe></div>`.
- Em-dashes (U+2014) are banned everywhere in this course's viewer-facing text. Use commas, colons, periods, or parentheses.
- New level = copy `level-0.html` structure, swap content + IDs, add the level card link on `index.html`.

## Source of the materials

The PDFs themselves are generated from HTML masters in the production project (`Course Materials/_sources/` on the production drive), rendered via headless Chrome, uploaded to Drive by the author.
