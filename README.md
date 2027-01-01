# viktormaruna.com

Personal site and blog of Viktor Maruna, built with [Hugo](https://gohugo.io/) and hosted on GitHub Pages.

## Local development

Requires Hugo 0.174.0 (the version CI uses).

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
The post is published at `/blog/my-post/`. The address comes from the file name: use 3 to 5 lowercase words
with hyphens, and do not change it after publishing. Comments are tied to the address, and links would break.

For a post with images, use a folder: `hugo new blog/my-post/index.md`, put the images next to it and
write `![Description](photo.jpg)`. Hugo creates resized WebP versions. Set `image: photo.jpg` in the
front matter to use an image for social sharing.

The "updated" date comes from the last git commit; set `lastmod` in the front matter to override it.

## For search engines and AI

- Each post is also published as Markdown (`index.md`), listed in the generated `/llms.txt`
  (`themes/vm/layouts/home.llms.txt`). The RSS feed carries full text.
- Tag pages with a single post are `noindex` and left out of the sitemap.
- After a deploy, changed pages are submitted to IndexNow (Bing and others).

## Structure

- `content/`: home page, about, contact and `blog/`
- `themes/vm/`: the theme (templates, one stylesheet, one small script)
- `static/`: avatar, icons, `viktor.vcf` (vCard, contains a copy of the avatar), `humans.txt` and the IndexNow key file
- `.well-known/`, `CNAME`, `favicon.svg`, `robots.txt`, `site.webmanifest`:
  kept in the repo root and published at the same paths through `module.mounts` in `hugo.toml`

`.well-known/` holds the Nostr, Bluesky (AT Protocol), `security.txt`, mail autoconfig and OpenPGP key files, so its paths and content must not change by accident.
CI compares these files with the build output before each deploy.

`.well-known/autoconfig/mail/config-v1.1.xml` holds the mailbox.org server settings for Thunderbird and other clients
that read the same format. Outlook does not use it: the DNS record `_autodiscover._tcp` (SRV) sends it to mailbox.org.

`.well-known/openpgpkey/` is a Web Key Directory: mail clients find the public key for `mail@viktormaruna.com` there.
The file in `hu/` is the binary key, named after a hash of the part before the `@`. Replace it whenever the key changes
(new expiry date, new subkey, revocation):

```bash
gpg --no-armor --export-options export-minimal --export mail@viktormaruna.com \
  > .well-known/openpgpkey/hu/dizb37aqa5h4skgu7jf1xjr4q71w4paq
```

## Deployment

A push to `master` runs `.github/workflows/hugo.yml`: build, output checks, internal link check, deploy.
GitHub Pages must use **GitHub Actions** as its source (Settings → Pages).

## License

Written content is [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), code is [MIT](LICENSE).
