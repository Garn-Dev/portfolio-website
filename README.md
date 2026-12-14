# Level Design Portfolio

A fast, dependency-free static portfolio site for a level designer. There's no build step: open `index.html` in a browser, or host it on GitHub Pages.

## Edit your content

Everything lives in **`js/data.js`**:

- `SITE`: your name, role, tagline, email, résumé link, social links, stats, bio and skills.
- `PROJECTS`: one entry per level. Each gets a card on the home page and its own breakdown page (`project.html?id=<id>`) with overview, design goals, level flow (beats), playthrough video, gallery and playtest learnings.

### Images & video
- Put screenshots in `images/` and set `cover: "images/your-shot.jpg"`.
- With no `cover`, the site draws a generated top-down blockout map (change `mapSeed` for a different layout).
- Add a gallery to a level: upload the images to `images/`, then list them in that project's `gallery`:
  ```js
  gallery: [
    { src: "images/archive-01.jpg", caption: "Reading room, first patrol" },
    "images/archive-02.jpg", // no caption
  ],
  ```
  Thumbnails appear on the level page; clicking one opens it full size (arrow keys to browse, Esc to close).
- JPG or PNG around 1920px wide works well. Keep file names lowercase with no spaces.
- Add a YouTube playthrough with `video: "VIDEO_ID"`.

The four projects included are **sample content**. Replace them with your own work.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish with GitHub Pages

Repo **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**. The site will be live at `https://<username>.github.io/portfolio-website/`.
