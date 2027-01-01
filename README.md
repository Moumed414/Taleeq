# TaleeQ

Arabic-first German language school website with responsive layouts, light and dark themes, interactive learning scenes, placement quiz, WhatsApp and registration.

## Run locally

Install Node.js 22.12 or newer, then run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To check the production build, run `npm run build` followed by `npm run preview`.

## Deploy with Netlify

Connect the GitHub repository to Netlify. The included `netlify.toml` sets the build command to `npm run build` and publish directory to `dist`. The registration function is deployed with the site.

Set `DATABASE_URL` in the Netlify project environment to the PostgreSQL connection string for the Supabase project, then deploy. The function writes to the `registrations` table. Do not place the connection string in frontend code or commit it to Git.

## Registration

The public form submits to the Netlify registration function, which saves to Supabase PostgreSQL. It reports success after the database write completes. The local Node server uses SQLite unless `DATABASE_URL` is set. The older Apps Script source remains under `apps-script/` for reference.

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

This local dashboard has no account login. It is not an online private admin service. Static hosting does not run the Node server or retain SQLite data. An online private dashboard needs a separately hosted application, persistent storage and an identity service. Existing Google Sheets or Baserow records are not automatically imported.

To use the Supabase PostgreSQL table instead, copy `.env.example` to `.env` and set `DATABASE_URL` to the connection string for your project. Restart `npm start`. The server will then read and write the `registrations` table. The connection string stays on the server and the `.env` file is excluded from Git.
