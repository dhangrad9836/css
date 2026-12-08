# 100 Days of CSS

A build-along curriculum: **100 small projects, each with a live preview, a step-by-step walkthrough, and the exact code.** No frameworks, no build step, no dependencies.

Days move from the cascade and box model through components, menus, motion, pure-CSS art, and finally small tools you can keep.

## Run it locally

The site is plain static files, so any static server works:

```bash
python -m http.server 8080
# or
bunx serve .
# or just open index.html (works too — no ES modules)
```

Then open <http://localhost:8080>.

## Put it on GitHub Pages

1. Create a repository and push this folder to `main`.
2. In the repository: **Settings → Pages → Build and deployment**.
3. Source: **Deploy from a branch**; Branch: `main`, folder: `/ (root)`; save.
4. In a minute the site is live at `https://<username>.github.io/<repo>/`.

There is no workflow to configure. `.nojekyll` stops GitHub from processing the files with Jekyll.

## How the files fit together

```
index.html            the 100-day map, filters, progress
day.html              one lesson (?d=1 … ?d=100)
assets/style.css      the site's own stylesheet
assets/app.js         data access, progress store, highlighter, preview frames
assets/index.js       home page logic
assets/day.js         lesson page logic
assets/days/*.js      the curriculum content (25 days per file)
```

Each day is a plain object:

```js
{
  d: 1,
  title: "The rule that wins",
  cat: "Foundations",           // Foundations | Components | Menus | Motion | Art | Tools
  level: 1,                      // 1–3
  blurb: "One sentence on what you are building.",
  concepts: ["cascade", "specificity"],
  steps: [["Step title", "Step body with `inline code`."]],
  html: `<div>…</div>`,
  css: `…`,
  js: `…`,                       // optional
  challenge: "One thing to change and predict."
}
```

Previews are rendered in a sandboxed iframe from `html`, `css`, and optional `js`, so every day is self-contained.

## Progress

Completion is stored in `localStorage` under `css100.progress.v1` — per browser, nothing is sent anywhere.

## Notes

- Days are designed for modern browsers (container queries, `:has()`, `color-mix()` appear in later days).
- If a lesson looks broken in your browser, the code is still worth reading: it may use a feature released after your version.
