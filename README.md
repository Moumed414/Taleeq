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

A reusable Apps Script source is included in `apps-script/Code.gs`. To deploy a new endpoint, set its spreadsheet ID, deploy as a web app and update `scriptUrl` in `js/config.js`. The local admin dashboard and Excel workbook are intentionally excluded from this static deployment. They require a running backend and are not available on Cloudflare Pages.

## Edit school details

Update levels, schedules, contact links and the registration endpoint in `js/config.js`. Images and 3D models are under `public/`. Replace the placeholder address and add verified social links before publishing. Review the privacy and terms pages for your actual school policies.

## Optional Baserow registration form

Create a Form view in the Baserow registrations table and copy its shared form URL. Set `baserowFormUrl` in `js/config.js` to that URL and redeploy. The website embeds the form and offers a separate opening link. Leave it empty to keep the Apps Script form. See https://baserow.io/user-docs/guide-to-creating-forms-in-baserow .
