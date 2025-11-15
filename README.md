# Gato Main Page (basisfly)

This project is a small React + Vite starter for the Gato main page. I added a full main page composition (Navbar, Header, Hero, Search modules, Popular Tours, Services, Features, Footer) and placeholder SVG assets so the dev server won't 404 images.

How to run locally

```bash
cd /Users/kkanamanat/gato-mainpage2/basisfly
npm install   # if needed
npm run dev   # start Vite dev server
# or
npm run build # produce a production build
```

What I changed

- `src/App.jsx` — now composes the full Gato main page and imports `SearchModules`, `PopularTours`, `Services`, and `Footer`.
- `public/assets/logo.svg` — placeholder logo.
- `public/assets/hero-bg.svg` — placeholder hero background.

Notes

- If you have real assets, replace the placeholder SVGs in `public/assets/` with your images and keep the same filenames (`logo.png|svg`, `hero-bg.jpg|svg`).
- The project uses Tailwind CSS as configured in `tailwind.config.js`.
