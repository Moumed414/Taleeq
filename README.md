# TaleeQ

Arabic-first German language school website with responsive layouts, light and dark themes, interactive learning scenes, placement quiz, WhatsApp and registration.

## Run locally

Install Node.js 22.12 or newer, then run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To check the production build, run `npm run build` followed by `npm run preview`.

## Deploy free with GitHub and Cloudflare Pages

1. Create a GitHub repository. Upload the contents of this folder, including `package-lock.json` and `.gitignore`. Do not upload the original workspace.
2. In Cloudflare, open Workers & Pages, create a Pages project and connect the GitHub repository.
3. Set the build command to `npm run build` and the output directory to `dist`. Set the root directory to the repository root.
4. Deploy. Cloudflare provides a free pages.dev address. Future pushes trigger new builds.

## Registration

The public form submits to the Google Apps Script URL in `js/config.js`. The deployed script must accept form-encoded POST requests and return JSON with `ok: true` only after saving. Keep the spreadsheet private and view registrations in the owner account. Test one consented registration after deployment and check that the row appears. The website displays an error if the endpoint fails.

A reusable Apps Script source is included in `apps-script/Code.gs`. The static website uses `scriptUrl` in `js/config.js` when hosted online. Its availability depends on the deployed script.

## Edit school details

Update levels, schedules, contact links and the registration endpoint in `js/config.js`. Images and 3D models are under `public/`. Replace the placeholder address and add verified social links before publishing. Review the privacy and terms pages for your actual school policies.

## Local registration database and admin

Use Node.js 22.12 or newer with the built-in SQLite module.

```sh
npm ci
npm run build
npm start
```

Open http://127.0.0.1:3000 for the website and http://127.0.0.1:3000/admin for the registration dashboard. Local submissions are saved in `data/registrations.sqlite`. The dashboard supports search, level and status filters, status changes and CSV export. The data directory is excluded from Git.

This local dashboard has no account login. It is not an online private admin service. Static hosting does not run the Node server or retain SQLite data. An online private dashboard needs a separately hosted application, persistent storage and an identity service. Existing Google Sheets or Baserow records are not automatically imported into SQLite.
