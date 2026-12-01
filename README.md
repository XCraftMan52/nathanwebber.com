## Nathan Webber | Shots by Nate

Sports photography portfolio. Content lives in `src/content/site.ts`.

### Adding photos
1. Drop images into `public/photos/` (e.g. `public/photos/release.jpg`).
2. Set `src: "/photos/release.jpg"` on the matching entry in `gallery` in `src/content/site.ts`.
   Use `wide: true` / `tall: true` to change a tile's size in the grid.
3. Optionally set `heroImage: "/photos/hero.jpg"` for a full-bleed hero background.

### Development
```
pnpm install
pnpm dev
```
