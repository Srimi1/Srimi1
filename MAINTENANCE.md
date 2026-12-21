# Maintaining the studio

The profile README has an illustrated Patna postcard and a railway ticket generated from public GitHub data. The GitHub Pages portfolio is separate. Projects and navigation work without JavaScript. The small local module adds project filters, a command menu, and a persistent theme choice. Sarah's note is authored content, not a live AI service.

## Preview and checks

Use Node 22 or later and Chrome/Chromium. Run `npm ci`, then `npm run preview` and open http://127.0.0.1:8088/.

- `npm test`: public-calendar parsing, ticket generation and local README artwork checks.
- `PREVIEW_URL=http://127.0.0.1:8088/ npm run test:visual`: responsive layouts, assets, filters, keyboard interactions, theme, and progressive enhancement.
- `npm run generate`: regenerate the README ticket and the separate Pages chart from checked-in snapshots. The ticket groups the last 364 days into 52 seven-day periods ending on the latest calendar date.
- `npm run optimize:icons`: recreate 96px WebP project icons and a 128px Sarah portrait from preserved originals. Needs Chrome/Chromium; set `CHROME_BIN` when needed.

Browser screenshots go into ignored `qa/profile/`. The design comparison is at `docs/designs.html`; research and independent selection notes are in `design/`. Keep the postcard self-contained and opt into movement only when reduced motion is off. Keep critical introduction and project information in real text.

## Publishing and daily refresh

The existing Pages workflow runs tests and browser checks before publishing `docs/` on pushes to `main`. No build framework or runtime service is required. The daily workflow fetches only public contributions and repository metadata, validates them, and updates public data, the ticket and the Pages chart. A source failure preserves the previous snapshot. Historical hero assets are no longer regenerated.

Keep the original avatar, Sarah illustration, duo artwork, and project identities unchanged. Optimized icon derivatives preserve their source files. Keep `play.html` as an old-link redirect; the former game remains removed. See `ASSETS.md` for provenance.
