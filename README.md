# Ourmoe (`www.our.moe`)

[English](./README.md) | [简体中文](./README.zh-CN.md)

> Every passion finds its home. / 万千热爱，皆有归落之处。

The official documentation site for Ourmoe, built with [Nextra 4](https://nextra.site) and [Next.js 16](https://nextjs.org) (App Router).

## Features

- **Internationalization (i18n)**: Supports Simplified Chinese (`zh`), Traditional Chinese (Hong Kong, `zh-HK`), and English (`en`). `zh-HK` content is automatically generated from `content/zh/` during `predev` / `prebuild` via `opencc-js`.
- **Full-Text Search**: Post-build offline multilingual search powered by [Pagefind](https://pagefind.app) (compatible with Vercel Build Output).
- **Gallery & Automatic Image Compression**: Includes a responsive gallery with category filters, a borderless lightbox viewer, left/right half-image click and arrow-key navigation, and automatic WebP compression via `sharp` during `predev` / `prebuild`.
- **Static Afdian Sponsor List**: Fetches sponsor data from the Afdian Open Platform (`query-sponsor`) at build time (`scripts/sync-sponsors.mjs`), saves public fields to `data/sponsors.json`, and statically renders avatars and names sorted by total support (no runtime API calls or exposed tokens/amounts).
- **Custom Font & Caching**: Uses subsetted `975Maru SC Medium` WOFF2 fonts with long-term `Cache-Control` headers for `/fonts/` and `/images/gallery/`.
- **Seasonal Polish**: Toggleable Snow / Sakura / Off window effects mounted in the sidebar footer (respects `prefers-reduced-motion`) and a native `<dialog>` notice modal.

## Project Structure

```text
├── app/
│   ├── [lang]/          # Multi-language layout & dynamic MDX routes
│   └── style.css        # Global styles (fonts, theme, gallery, effects, dialog)
├── components/          # Custom components (AfdianSponsors, Gallery, WindowEffects, NoticeDialog, etc.)
├── content/
│   ├── zh/              # Simplified Chinese source content (primary)
│   ├── en/              # English content
│   └── zh-HK/           # Auto-generated Hong Kong Traditional Chinese (gitignored)
├── data/
│   ├── gallery.js       # Gallery categories & image entries
│   └── sponsors.json    # Build-time static sponsor list (public fields only)
├── examples/
│   └── dynamic-sponsors/ # Archived dynamic API route approach (disabled by default)
├── public/
│   ├── fonts/           # Subsetted 975Maru SC Medium WOFF2 files
│   └── images/gallery/  # Gallery images organized by series/season
├── scripts/
│   ├── optimize-gallery.mjs  # Compresses PNG/JPG gallery images to WebP & updates references
│   ├── sync-sponsors.mjs     # Fetches Afdian sponsors into data/sponsors.json at build time
│   ├── sync-zh-hk.mjs        # Generates content/zh-HK from content/zh
│   └── postbuild.mjs         # Builds the Pagefind search index
├── COPYING.md           # Copying & branding guidelines (English)
├── COPYING.zh-CN.md     # Copying & branding guidelines (Simplified Chinese)
├── LICENSE              # AGPL-3.0-only license text
├── next.config.mjs      # Next.js / Nextra configuration & cache headers
└── proxy.js             # Locale middleware & legacy /zh-TW redirect
```

## Local Development

Requirements: `Node.js >= 20.9.0` and `pnpm` (recommended).

1. Install dependencies:

   ```bash
   pnpm install
   ```
2. (Optional) Configure Afdian Open Platform API credentials:

   Copy `.env.example` to `.env.local` and fill in:

   ```env
   AFDIAN_USER_ID=your_user_id
   AFDIAN_TOKEN=your_api_token
   ```

   > Without these variables, the site still builds and runs normally using the existing `data/sponsors.json`.
   >
3. Start the development server:

   ```bash
   pnpm dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command                       | Description                                                                                                |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `pnpm dev`                  | Optimizes new gallery images, syncs`zh-HK`, and starts the dev server                                    |
| `pnpm build`                | Syncs sponsors, optimizes gallery images, syncs`zh-HK`, builds the app, and generates the Pagefind index |
| `pnpm start`                | Starts the production server locally                                                                       |
| `pnpm run sync:sponsors`    | Manually fetches Afdian sponsors and updates`data/sponsors.json`                                         |
| `pnpm run sync:zh-hk`       | Manually regenerates`content/zh-HK/` from `content/zh/`                                                |
| `pnpm run optimize:gallery` | Manually converts PNG/JPG images in`public/images/gallery/` to WebP and updates `data/gallery.js`      |

## Content Maintenance

### Adding Docs or Announcements

- Only edit `.mdx` and `_meta.js` files under `content/zh/` and `content/en/`. `content/zh-HK/` is auto-generated and should not be edited manually.
- When contributing text to this site, please follow the [Chinese Copywriting Guidelines](https://github.com/sparanoid/chinese-copywriting-guidelines) for Chinese content formatting (spacing, punctuation, and capitalization) to keep documentation clean and consistent.

### Adding Gallery Photos

1. Place images into `public/images/gallery/<series>/<season>/` (e.g., `original/sixth/`, `summerfestival/2025/`).
2. Add entries to `GALLERY_ITEMS` in `data/gallery.js` (`id`, `src`, `category`, `date`, `author`, `title`, `description`).
3. Run `pnpm run optimize:gallery` (or `pnpm dev` / `pnpm build`) to compress them to WebP and update the paths in `data/gallery.js`.

## Deployment

Recommended deployment target: **Vercel** (default branch `1.0`).

- Add `AFDIAN_USER_ID` and `AFDIAN_TOKEN` in **Project Settings → Environment Variables** to refresh sponsors on every build.
- If using Cloudflare, set **Browser Cache TTL** to **Respect Existing Headers** so long-term cache headers for fonts and gallery images take effect.

## Links

- Website: [https://www.our.moe/](https://www.our.moe/)
- Email: `help@service.our.moe`
- Bilibili: [@Yaasasi (UID: 407689732)](https://space.bilibili.com/407689732)
- Afdian: [https://afdian.com/@Yaasasi](https://afdian.com/@Yaasasi)

## License

- Source code is licensed under the [GNU Affero General Public License v3.0 (AGPL-3.0-only)](./LICENSE).
- For branding, gallery assets, and copying guidelines, see [COPYING.md](./COPYING.md) ([简体中文](./COPYING.zh-CN.md)).
- Documentation and original content, unless otherwise noted, are licensed under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/).
