# TaskFlow — Roeri Master Diagnose test site

A **throwaway** static site with deliberately planted problems, for exercising a
Master Diagnose run end-to-end (front-end walk + back-end code audit). Every
"secret" here is fake and points at `example.com`. Delete the repo when done.

## What Master Diagnose should find

**Front end (live site — needs the page walk / HTTP checks):**
- `index.html` is missing a `<meta name="description">` and a `<meta name="viewport">`
  — both should surface as **"Prepare this fix"** (auto-fix) candidates, since
  `og:description` / `og:locale` are present to source from.
- Broken internal link to `pricing.html` (doesn't exist → 404) on both pages.
- A "Docs" link that goes nowhere (`href="#"`).
- A broken image (`logo.png` doesn't exist → 404).
- Dead buttons ("Start free trial", "Subscribe", "Contact sales") — no handler.
- A newsletter form with a required field but no submit feedback.

**Back end (connect the GitHub repo — code audit):**
- `config.js` — a committed **database connection string with a password**
  (critical, masked in the report), a **hard-coded secret** variable (medium),
  an **`eval`** on a possibly-page-derived value (dangerous code), and a buggy
  `sumTaskPoints` (off-by-one + unused parameter) for the AI code review.
- `.env` — a **committed environment file** (shouldn't be in the repo at all),
  with more fake secrets.
- `package.json` — **outdated dependencies** (`lodash@4.17.4`, `minimist@1.2.0`)
  with known CVEs for the dependency check.

## How to use it
1. It's hosted on GitHub Pages (see the repo's Pages URL).
2. Add it as a site in Roeri, connect this GitHub repo, then run **Master Diagnose**.
