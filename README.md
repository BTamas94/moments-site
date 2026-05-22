# Moments — landing site

The marketing site for **Moments: Daily Reflections**, a calm, private
mood + activity micro-journal for iPhone. Built as a static, single-folder
site for GitHub Pages — same approach as the Muzukashii site.

## Structure

```
index.html      Landing page (hero, screens, interactive demo, features,
                insights, light/dark atmospheres, Moments Plus, get-notified)
privacy.html    Privacy Policy (local-first, no analytics, no ads)
terms.html      Terms of Use
styles.css      All styles — palette & type from the app's Theme.swift
script.js       The interactive "try a check-in" demo
assets/         App icon, logo mark, and phone screenshots (light + dark)
.nojekyll       Tells GitHub Pages to serve files as-is (no Jekyll build)
```

Design language (warm-cream canvas, sage-teal accent, Newsreader + Inter,
squircle cards, five energy bands) is lifted directly from the app so the
site and the product feel like one thing.

## Local preview

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

No build step, no dependencies.

## Deploy (GitHub Pages)

Push to a GitHub repo, then in **Settings → Pages** set the source to the
`main` branch, root folder. The site serves from the repo root.

## Updating screenshots

Screenshots in `assets/` were sliced from the app's design boards in
`../moments-journal/dev-assets`. Re-export new phone screens at a similar
aspect ratio and drop them in with the same filenames.
