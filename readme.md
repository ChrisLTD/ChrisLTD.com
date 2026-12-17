# ChrisLTD.com

Source for [chrisltd.com](https://chrisltd.com), a personal work + blog site by [Chris Johnson](https://chrisltd.com/).

## Stack

- **[Jekyll](https://jekyllrb.com/) 4.3.x**: static site generator.
- **[kramdown](https://kramdown.gettalong.org/)** with **[Rouge](https://rouge.jneen.net/)**: Markdown + syntax highlighting.
- **[jekyll-archives](https://github.com/jekyll/jekyll-archives)**: powers `/blog/category/…` pages.
- **Dart Sass** via `jekyll-sass-converter`, no separate build step.
- **Essentially no client-side JavaScript.** No jQuery, no bundler, no minifier.
  The one exception is `js/email.js`, loaded on /about and /resume only, which
  assembles the contact address at runtime so the full address never appears
  in the HTML (see "Contact link").

Deploys as a static site. Redirects live in `_redirects` (Netlify / Cloudflare Pages), mirrored in `.htaccess` and `vercel.json`; security headers live in `_headers`.

## Local dev

```sh
bundle install
bash start.sh                 # jekyll serve with --drafts --unpublished, port 8080, livereload
```

For a one-shot production build:

```sh
bundle exec jekyll build      # writes to ./_site/
```

Draft posts live in `_drafts/` and only render when the server is started with `--drafts` (which `start.sh` does).

## Directory layout

```
_layouts/       Page templates (default, post, category-archive)
_includes/      Reusable partials
  icons/        Inline-SVG icon set used across templates
_posts/         Blog posts, one file per entry, organised by year
_drafts/        Unpublished posts (require --drafts to render)
_plugins/       Ruby Jekyll plugins (footnote helpers, RSS URL rewriter)
scss/           SCSS partials; scss/styles.scss is the entry point that
                Jekyll compiles to _site/css/styles.css. Color tokens live
                in scss/_theme.scss (light + dark via prefers-color-scheme).
img/, fonts/    Static assets (img/work/ holds the Work page thumbnails;
                fonts/ holds the self-hosted Libre Franklin files)
_data/work.yml  Entries for the Work page and the homepage grid
js/email.js     Builds the contact mailto link at runtime (see "Contact link")
_redirects      Netlify / Cloudflare Pages redirects
_archive/       Unpublished screenshots from the old Portfolio and Projects pages
_config.yml     Jekyll config (permalinks, sass, jekyll-archives, …)
.htaccess       Apache redirects, cache headers, and security headers
```

## Contact link

The full contact address is deliberately absent from the published HTML.
`_includes/email_link.html` renders a hidden wrapper around a link carrying
only the local part:

```html
<span class="email_link" hidden>
  <a href="#" data-email-user="chris" data-email-label="Email">Email</a>
</span>
```

A page opts in by listing the script in its front matter:

```yaml
scripts: [/js/email.js]
```

`js/email.js` builds the address from `location.hostname` minus `www.`, so
the link is right on chrisltd.com or on any domain the site is deployed to.
On a host with no domain (localhost) it falls back to the host in
`<meta property="og:url">`. The link text is the `label` parameter
(default "Email"); pass `show=true` to the include to print the address
instead — the resume does, because `_resume.scss` suppresses the printed
href that `_print.scss` normally appends to every link, so there the
address has to be visible text. Pass `icon=true` to put the mail icon in
front of the link (the About page does). Because the wrapper ships `hidden`
and only the pages that opt in load the script, visitors without JS get no
link and no stray icon, and pages that never include the snippet render
exactly as before.

## Authoring posts

Create a file at `_posts/YYYY/YYYY-MM-DD-slug.md` with front matter:

```yaml
---
layout: post
title: My Post Title
date: 2026-06-28 11:00:00 -04:00 # optional; defaults to 11:00am
categories: [tech, design] # optional
excerpt: Optional short summary used in the description meta tag.
---
```

Post URLs follow the `permalink: /blog/:year/:month/:title/` pattern set in `_config.yml`.

Fenced code blocks use standard triple-backtick markdown:

<pre>```ruby
puts "hello"
```</pre>

## Front matter conventions

- `class`: string appended to the `<body>` tag. Used by the default layout for menu highlighting (e.g. `class: about` marks the About nav item active).
- `title`: page title; also used in the browser tab and `<meta property="og:title">`.
- `description`: used for `<meta name="description">` and the OG description. Posts fall back to their excerpt (first paragraph); everything else falls back to `site.description`.
- `image`: share image path for `og:image`; defaults to `site.og_image` (`/img/og.png`).
- `noindex: true`: emits a robots noindex tag instead of a canonical link. Pair with `sitemap: false`.
- `permalink`: top-level pages set an extensionless permalink (`/about`, `/work`) so canonical URLs, `og:url` and the sitemap match the URLs the host serves.
- `scripts`: array of script paths the page needs, each emitted in `<head>` with `defer` and the build's content hash. Only /about and /resume list `[/js/email.js]`.

## Theming (dark mode)

Colors are declared once as CSS custom properties in `scss/_theme.scss`
and referenced everywhere else as `var(--color-*)`. The `:root` block
carries the original light palette; a `@media (prefers-color-scheme: dark)`
block overrides the same tokens with dark values, so the site follows the
OS setting. `color-scheme` is set on
`:root` so form controls and scrollbars match.

To change a color, edit the token in `_theme.scss` — don't hard-code
hexes in partials. When adding a new color, add it to both the light and
dark mixins at once.

## Testing

Visual regression harness lives in [`tests/visual/`](./tests/visual/README.md). Short version:

```sh
npm install                    # one time
npm run visual:baseline        # capture reference PNGs against current state
# ...make changes...
npm run visual:check           # diff against the baselines; opens report.html
```

Baselines are gitignored. Generate them locally against whatever "before" state you want to compare to. `npm run visual:baseline:dark` / `visual:check:dark` are the same harness with `prefers-color-scheme: dark` emulated; they write to `*-dark` folders so both palettes can be checked.

`npm run links:internal` checks every internal link in the built `_site/` and works offline. `npm run links` checks every external link in the built site and lists the dead ones (needs open network access).

## Deployment

Deployed on [Netlify](https://www.netlify.com/) from `master`. `netlify.toml` handles build config; `_headers` sets security headers. `.do/app.yaml` is a parallel stub for DigitalOcean App Platform; `vercel.json` is deprecated and kept for reference only. Only Netlify is live. `deploy_example.sh` and `.htaccess` linger from the earlier Apache/DigitalOcean Droplet era.

## Cache busting

Stylesheet links carry a `?h=<hash>` query string computed by `_plugins/assets_hash.rb` from the SHA-1 of every `.scss` file under `scss/`. Any SCSS edit rotates the hash and browsers refetch. No manual bumping.

## Markdown gotchas

A couple of authoring rules that catch me out often enough to be worth writing down:

- **Parentheses in link URLs**: URL-encode them as `%28` / `%29` so kramdown doesn't get confused.
- **Literal square brackets in body copy**: use the HTML entities `&#91;` and `&#93;` so kramdown doesn't try to parse them as a footnote reference.
