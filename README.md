# Birthday Wishes

A small React + Vite birthday page with an interactive surprise, editable wishes,
and a photo memories gallery.

## Personalize the page

- Change the name and birthday note in `src/components/Hero.jsx` and the page
  title in `index.html`.
- Add, edit, or remove friend messages in `src/data/wishes.js`.
- Replace the gallery image URLs and captions in `src/components/Memories.jsx`.
  To use your own files, put them in `public/images/` and set each `src` to
  `${import.meta.env.BASE_URL}images/your-photo.jpg`. Keep the `BASE_URL` prefix
  so the files work on GitHub Pages.
- Stitch image slots load `stitch2.jpg`, `stitch3.jpg`, and `stitch1.jpg` from
  `public/images/` for the hero, surprise note, and footer. Replace these with
  your own PNGs or GIFs by updating the matching `fileName` props in the
  components.

## Run locally

Install [Node.js](https://nodejs.org/) (20.19+ or 22.12+), then run:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To verify the production bundle locally:

```sh
npm run build
npm run preview
```

## Deploy to GitHub Pages

`vite.config.js` currently uses `base: '/december-26/'`, matching this
repository's name. If you use a different repository, replace `december-26`
with your repository name (keep the leading and trailing slashes).

The workflow in `.github/workflows/deploy.yml` builds and deploys the site on
every push to `main`. In your repository, open **Settings → Pages** and select
**GitHub Actions** as the build and deployment source.

Push the project to GitHub:

```sh
git add .
git commit -m "Build birthday wishes website"
git push -u origin main
```

After the workflow completes, GitHub Pages will show the published URL under
**Settings → Pages**.
