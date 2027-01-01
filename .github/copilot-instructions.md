# Copilot instructions: viktormaruna.com

Hugo site deployed to GitHub Pages from `master`. See `README.md` for structure and commands.

- The theme is `themes/vm`. Styles live in `assets/css/main.css`, using the CSS variables at the top. Dark mode follows `prefers-color-scheme`; there is no toggle.
- Write modern CSS: cascade layers, nesting, `light-dark()`, logical properties, range media queries. Use only Baseline features, or ones that degrade cleanly.
- Write plain, factual text. No marketing phrases such as "leverage", "solutions", "insights" or "data-driven".
- Keep the design text-first: system fonts, one column, no JavaScript frameworks, no analytics.
- Pages carry a Content-Security-Policy meta tag (`_partials/head.html`). Inline scripts are blocked; put scripts in `assets/js/`.
- Do not move, rename or edit `.well-known/`, `autodiscover/` or `CNAME` unless asked. Domain verification and mail setup depend on them.
- New files in the repo root are not published unless they have a mount in `hugo.toml`.
- Keep `HUGO_VERSION` and its checksum in sync in `hugo.yml` and `external-links.yml`.
