# Level Design Portfolio

A fast, dependency-free static portfolio site for a level designer. There's no build step: open `index.html` in a browser, or host it on GitHub Pages.

## Edit your content

Everything lives in **`js/data.js`**. The site has a home page, an About page, a Contact page and a page per level; the About and Contact text shows both on its own page and at the bottom of the home page.

- `SITE`: your name, role, tagline, email, résumé link, social links, "How I work" steps, bio and skills.
- `PROJECTS`: one entry per level. Each gets a card on the home page and its own breakdown page (`project.html?id=<id>`) with overview, a media player (video and screenshots), goals, level flow and playtest notes.

### Images & video
- Put screenshots in `images/` and set `cover: "images/your-shot.jpg"`.
- With no `cover`, the home page card shows a top-down layout drawing (change `mapSeed` for a different layout).
- Each level page shows its first video (or the `cover` image) large at the top, and the rest of the `gallery` in a 2-column grid under the overview. Click a screenshot to view it full size.
  ```js
  gallery: [
    { youtube: "VIDEO_ID", caption: "Full playthrough" },
    { src: "images/archive-01.jpg", caption: "Reading room, first patrol" },
    { src: "images/archive-clip.mp4", caption: "Flood sequence" },
    "images/archive-02.jpg", // no caption
  ],
  ```
  Upload images and short `.mp4` clips to `images/`. For YouTube, use the ID after `watch?v=` in the video's URL.
- Each level starts with 8 placeholder screenshots (`images/<level-id>-1.jpg` to `-8.jpg`). To swap one, upload your screenshot to `images/` with exactly the same name (for example `dustline-3.jpg`); it replaces the placeholder with no code changes. To use more or fewer images, edit that level's `gallery` list.
- Levels without a `video` show a "Video coming soon" box at the top until you add one.
- JPG or PNG around 1920px wide works well. Keep file names lowercase with no spaces.

The four projects included are **sample content**. Replace them with your own work.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish with GitHub Pages

Repo **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**. The site will be live at `https://<username>.github.io/portfolio-website/`.
