# Running your own copy of Lexi

**Kind: Systems.** How to build Lexi and serve it yourself. Lexi is a folder of static
files: there is no server process, database, account or API key.

## Contents

- [Build it](#build-it)
- [Serve it](#serve-it)
- [What a copy must keep](#what-a-copy-must-keep)
- [Updating, and moving to another address](#updating-and-moving-to-another-address)

## Build it

You need Git and Node 22.18 or newer.

```bash
git clone https://github.com/shamilhzm/lexi.git
```

```bash
cd lexi && npm ci && VERCEL=1 npm run build
```

`dist/` is the whole site. `VERCEL=1` builds it for the root of a domain
(`https://german.example/`); nothing is sent to Vercel. Without it, the build expects to
live under `/lexi/` (`https://example.org/lexi/`). For any other path, name it:
`LEXI_BASE=/german/ npm run build` builds for `https://example.org/german/`.

To look at a build without a web server, run `npm run build && npm run preview` and open
`http://localhost:4318/lexi/`.

## Serve it

Any static host works if it does these four things:

1. **HTTPS.** Browsers allow the offline copy and installing only over HTTPS (or on
   `localhost`).
2. **`/about` and `/wort/<word>` find their `.html` files.** These are the about page and
   the page each word has. The app itself routes after the `#` and needs no rewrite.
3. **Nothing outside `/assets/` is cached without asking.** Files in `/assets/` carry
   a hash in their name and never change. Everything else must be revalidated, or learners
   stay on an old build.
4. **The same security headers.** Copy the `Content-Security-Policy` value from
   [`vercel.json`](../vercel.json). It is what stops the page from contacting any host but
   the ones the legal page names.

For nginx, with the site built for a domain's root:

```nginx
server {
  listen 80;                      # put TLS here, or in the proxy in front
  server_name german.example;
  root /var/www/lexi;             # the contents of dist/

  gzip on;
  gzip_types text/css application/javascript application/json image/svg+xml;

  add_header Cache-Control "public, max-age=0, must-revalidate";
  add_header X-Content-Type-Options "nosniff";
  # add_header Content-Security-Policy "<the value from vercel.json>";

  location / {
    try_files $uri $uri/ $uri.html =404;
  }

  location /assets/ {
    # A location with its own add_header drops the ones above, so repeat them.
    add_header Cache-Control "public, max-age=31536000, immutable";
    add_header X-Content-Type-Options "nosniff";
  }
}
```

## What a copy must keep

- **The licences.** Keep [`LICENSE`](../LICENSE) (the code, MIT),
  [`LICENSE-DATA.md`](../LICENSE-DATA.md) (the words, CC BY-SA 4.0) and
  [`ATTRIBUTIONS.md`](../ATTRIBUTIONS.md) with the source. The credits a visitor sees are
  already in the build: `dist/legal.html`, `dist/data/NOTICE.txt` and `dist/data/voice/CREDITS.txt`. If
  you change the word data, say so, and share it under CC BY-SA 4.0.
- **A true legal page.** `public/legal.html` says that Vercel serves the files, and
  `public/legal.json` holds the operator's name and address, left empty here. If your copy
  is public, you are its operator: change both before you build. This is not legal advice.

Two things still point to this project. *Something wrong with this card?* opens an issue
here, which is right while your words are the same. If you change them, change `REPO_URL`
in `src/lib/report.ts`. The page's canonical link names the original site; build with
`LEXI_PUBLIC_ORIGIN=https://german.example` to name yours. That also lets search engines
index your word pages.

## Updating, and moving to another address

Pull, build and replace the files. Learners get the new version the next time they open
the app, and their progress is untouched.

Progress lives in each learner's browser, **tied to the address**. If you move the site,
everyone must first save a backup in Settings and restore it at the new address. You hold
no copy, so choose the address before you invite anyone.
