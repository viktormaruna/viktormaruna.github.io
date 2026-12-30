# viktormaruna.com

Personal site and blog of Viktor Maruna, built with [Hugo](https://gohugo.io/) and hosted on GitHub Pages.

## Local development

Requires Hugo 0.173.2 (the version CI uses).

```bash
hugo server       # http://localhost:1313, live reload
hugo server -D    # include drafts
hugo --gc --minify
```

## Writing a post

```bash
hugo new blog/my-post.md
```

Fill in `title`, `description` and optionally `tags`, set `draft: false`, and push to `master`.
Tags appear under the post title and get their own page at `/tags/<tag>/`.
The post is published at `/blog/YYYY/MM/DD/my-post/`.

## Structure

- `content/`: home page, about, contact and `blog/`
- `themes/vm/`: the theme (templates, one stylesheet, one small script)
- `static/`: avatar and `humans.txt`
- `.well-known/`, `autodiscover/`, `CNAME`, `favicon.svg`, `llms.txt`, `robots.txt`, `site.webmanifest`:
  kept in the repo root and published at the same paths through `module.mounts` in `hugo.toml`

`.well-known/` holds the Nostr, Bluesky (AT Protocol) and `security.txt` files, so its paths and content must not change by accident.
CI compares these files with the build output before each deploy.

## Deployment

A push to `master` runs `.github/workflows/hugo.yml`: build, output checks, internal link check, deploy.
GitHub Pages must use **GitHub Actions** as its source (Settings → Pages).

## License

Written content is [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), code is [MIT](LICENSE).
