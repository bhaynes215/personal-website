# Personal website status

The first pass is ready to review locally. Hosting and a public domain are pending.

## Built

- A responsive Time Study homepage with a running sequence and equal space for Experience, Projects, and Interests. The runner artwork is an AI-assisted reconstruction from Brennan’s references.
- Fifteen pages, including About, Contact, a Journal index, three section indexes and eight individual entries. Durra is one of two projects and includes an illustrative scheduling demo.
- Working LinkedIn and Instagram links. The LinkedIn link appears on the homepage and contact page.
- Editable Markdown content, visible prompts for missing information, and a command that lists open items by file. See the [editing guide](README.md).
- The first pass passed Impeccable’s design review and browser checks from 320 to 1440 pixels. The [product brief](PRODUCT.md) and [design reference](DESIGN.md) record the decisions.

## Content to finish

There are 29 open items in this snapshot. Run `npm run content` for the current list.

| Area | Remaining work |
| --- | --- |
| Contact and site settings | Add the public email address, GitHub profile, résumé PDF or link, and canonical site URL in [site.json](content/site.json). |
| About | Refine the introduction, choose a portrait, and add the expected graduation date and a meaningful Georgia Tech experience. |
| Experience | Verify role titles, dates and locations. Add shareable details about the Tesla simulation and Brasfield & Gorrie planning tool. Confirm the upcoming Anduril internship details. |
| Projects | Add the XR Lab Tour summary, audience, timeline, contributions, technical decisions, and media. Add Durra screenshots, a calendar walkthrough using sample data, and details on scheduling inputs, tradeoffs, and feature readiness. Update launch status when it’s confirmed. |
| Interests | Pick a training Reel or photo, add a lifting milestone or routine, tell a running story, and select a travel story and photo. |
| Journal | Write a first entry if desired. The current template stays hidden while it’s marked as a draft. |

## To do

- Personalize the website more.
- Add smooth transitions.
- Add a stand-up comedy section.
- Expand Travel.

## Before launch

1. Review the draft first-person copy and replace or remove editorial prompts. Confirm which work details, media, and contact information are ready to share.
2. Run `npm run content -- --strict`, `npm run check`, and `npm run build`.
3. Choose a host and domain, set the public URL in [site.json](content/site.json), then deploy and check the live pages, links, and layout on a phone.
