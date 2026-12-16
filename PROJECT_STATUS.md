# Personal website status

The website is in development. The current local version has personalized content and media across experience, projects and interests. Hosting and a public domain are still to be arranged.

## What is built

- A responsive Time Study homepage with equal prominence for Experience, Projects and Interests, followed by an About section. The running sequence is an AI-assisted reconstruction based on Brennan’s references.
- Individual pages for Tesla, Brasfield & Gorrie, Anduril, Durra, XR Lab Tour, weightlifting, running and travel, plus About, Contact and a Journal index.
- Personal introduction, Georgia Tech background, portrait and group photo. Fitness and travel stories include photos, a favorite Reel, training details, boxing, a half Ironman and a South Korea trip.
- Experience descriptions with roles and dates. The current local edits add company logos and expand the Tesla story. Anduril is marked as upcoming.
- A detailed XR Lab Tour case study and teaser video. Durra has current product screens, a calendar explanation and an illustrative scheduling demo. The case study says it is in TestFlight testing, with a planned January 2027 launch.
- Email, LinkedIn, GitHub and Instagram links and a local résumé PDF. Content is editable in Markdown, with visible prompts where details are missing. See the [editing guide](README.md).
- The original first pass passed Impeccable’s design review and browser checks from 320 to 1440 pixels. The [product brief](PRODUCT.md) and [design reference](DESIGN.md) record the direction.

## Content still needed

The content checker reports three open items as of December 16, 2026. Run `npm run content` for the current list.

- Add the public site URL in [site.json](content/site.json).
- Explain how someone uses the Brasfield & Gorrie tool, including its users, inputs and how they use the result.
- Add a recording of Durra’s calendar using sample data.

The journal’s first entry is an unpublished draft. Write and publish it when ready.

## Further work

- Continue personalizing the site and expand the Travel section.
- Add smooth transitions and a stand-up comedy section.
- Review first-person copy, role details, dates, project claims and media before launch. Confirm that professional details and metrics are suitable for public sharing, and update Durra and Anduril statuses as needed.
- Review the latest content, logos and layout on desktop and mobile. The earlier design review predates these changes.

## Before launch

1. Complete or remove the remaining content prompts and set the public URL. The site currently requests that search engines do not index it while the URL is empty.
2. Run `npm run content -- --strict`, `npm run check` and `npm run build`.
3. Choose a host and domain, deploy, and check the live pages, links and mobile layout.

## Repository state

The GitHub repository is [bhaynes215/personal-website](https://github.com/bhaynes215/personal-website). The latest committed update added personal content, photos and the homepage About section. Subsequent local changes include experience and project copy, styling, company logos and the group photo. These changes and this status update still need to be committed and pushed.
