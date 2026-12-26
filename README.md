# Brennan Haynes

Run `npm ci` and `npm run dev` using Node 24. Open the local address printed by Next.js. Use `npm run check` for TypeScript, `npm run build` for a production build and `npm start` to preview it. Rebuild after changing content in a production preview.

See [PROJECT_STATUS.md](PROJECT_STATUS.md) for the first-pass handoff and launch checklist.

## Completing the first draft

Run `npm run content` for an up-to-date checklist with file paths. Each paragraph wrapped in `{{double braces}}` is an editorial prompt visible in the preview. **Replace the entire paragraph including the braces, or delete it.** Before publishing, run `npm run content -- --strict` to catch outstanding items. Check dates, internship status, product availability and the first-person copy yourself.

| Edit | File |
| --- | --- |
| Email address, résumé, social profiles and public site URL | `content/site.json` |
| Introduction, education and portrait | `content/about.md` |
| Employer descriptions, dates and takeaways | `content/experience/*.md` |
| Case studies and their index summaries | `content/projects/*.md` |
| Training, running and travel | `content/interests/*.md` |
| Journal drafts and articles | `content/journal/*.md` |

Use a bare email address, full https profile URLs and your public site URL including https. For a local résumé, add the PDF to `public/media/resume.pdf` and set `"resume": "/media/resume.pdf"`. Use only material you can share publicly. Files placed in `public` are accessible even when an article is a draft.

## Publishing from Markdown

Copy a file within its folder and give it a lowercase, hyphenated filename. Its filename becomes the URL slug. Keep the metadata between the two lines of three dashes. Set `order` to control listing order. Omit `status` when unnecessary. Use `##` for section headings. A project needs `title`, `role`, `order`, and `summary`. Journal entries use a quoted date like `"2026-12-15"` and `draft: true` while writing. Change to `draft: false` to publish. Restart the development server after adding files if the route list needs refreshing.

Add a photograph, screenshot or diagram with `![Description for screen readers](/media/example.webp)`. Link a hosted walkthrough with `[Watch the walkthrough](https://example.com)`. Put several images in one paragraph to show them side by side. The first photo in `content/about.md` is the homepage portrait. Use descriptive captions and include a transcript for spoken media.

## Design files

See [DESIGN.md](DESIGN.md) for the current look. The runner artwork in `assets/plates/run.png` belonged to the previous homepage and is no longer used. Keep PRODUCT.md, DESIGN.md, the Impeccable configuration, design tokens, surface briefs and any live config or critique exceptions in version control. Local review captures and mockups are excluded by Impeccable.

A standalone `[schedule]` paragraph embeds the optional Durra example. Remove that paragraph to omit the demo. The times are illustrative and do not call any product API.
