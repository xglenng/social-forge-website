# SocialForge website

Marketing site and interactive sample campaign for SocialForge. The production app and its authentication live in the separate SocialForge application repository.

Serve the site locally with `python3 -m http.server 8766 --directory dist`. The static hosting output is `dist/` and has no install or build step.

GitHub Pages publishes from the repository root at the custom domain. After changing `dist/index.html`, run `node scripts/build-pages.mjs` and commit the updated root `index.html` with the source change.
