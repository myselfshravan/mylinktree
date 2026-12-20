# mylinktree

**Every place to find Shravan online, on one fast, zero-JavaScript page that loads in a blink and costs nothing to host.**

Live: **[shravanrevanna.me/mylinktree](http://shravanrevanna.me/mylinktree/)**

A self-hosted Linktree: one static `index.html`, plain CSS and SVG brand icons, served free by GitHub Pages. No tracking, no third-party link service, no build step. Fork it, swap the photo and links, and you own your link-in-bio page outright.

## Why it's cool

- **Zero JavaScript, zero build.** One HTML file and a few stylesheets. It renders instantly on any phone.
- **You own it.** No Linktree account, no paywalled themes, no analytics you didn't ask for. GitHub Pages hosts it for free on your own domain.
- **60 brand-styled buttons ready to use.** `css/brands.css` and `images/icons/` ship styles and icons for GitHub, X/Twitter, LinkedIn, Instagram, YouTube, Discord, Spotify and dozens more. Add a link in three lines of HTML.
- **CI-guarded.** Every push validates the HTML and fails on placeholder `#` links or missing images, so a broken button never goes live.

## How it works

```mermaid
flowchart LR
    Visitor([Visitor taps link-in-bio]) --> Pages[GitHub Pages<br/>shravanrevanna.me]
    Pages --> HTML[index.html]
    HTML --> CSS["css/skeleton-light.css<br/>css/brands.css"]
    HTML --> Icons[images/icons/*.svg]
    HTML --> Out([GitHub · X · Instagram · Facebook · LinkedIn])
    CI[GitHub Actions] -. html-validate + link check .-> HTML
```

## Quickstart

```bash
git clone https://github.com/myselfshravan/mylinktree.git
cd mylinktree
python3 -m http.server 8000     # open http://localhost:8000
```

### Add a link

Copy any button and change the URL. Classes for each brand are in `css/brands.css`:

```html
<a class="button button-yt" href="https://youtube.com/@you" target="_blank" rel="noopener">
  <img class="icon" src="images/icons/youtube.svg" alt="YouTube Logo">YouTube</a>
<br>
```

### Check before you push

```bash
npx html-validate@8 index.html
node scripts/check-links.mjs
```

### Switch theme

Swap `css/skeleton-light.css` for `css/skeleton-dark.css` in `index.html`.

## Tech stack

HTML5 · CSS (Skeleton + brand stylesheet) · SVG icons · GitHub Pages · GitHub Actions (html-validate). Built on the open-source [LittleLink](https://littlelink.io) template by Seth Cottle (MIT).
