## Nathan Webber | Shots by Nate

Sports photography portfolio. Content lives in `src/content/site.ts`.

### Adding photos
1. Drop web-sized images (~2000px long edge, metadata stripped) into `public/photos/`.
2. Add an entry to `gallery` in `src/content/site.ts` with `src`, `width` and `height`.
   The gallery is a masonry layout, so photos keep their own aspect ratio.
3. Optionally set `heroImage: "/photos/hero.jpg"` for a full-bleed hero background.

### Development
```
pnpm install
pnpm dev
```
