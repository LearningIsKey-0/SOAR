# LearnSOAR — Manual Black Edition

AI-free, offline-first SOAR learning tracker inspired by the structure and dark visual direction of the original LearnSOAR repository.

## Features
- 18-topic, three-week SOAR learning roadmap.
- Daily topic cards and completion tracking.
- Paste detailed notes and write a short version for each topic.
- Sunday revision sheet assembled from your saved short versions.
- Print revision sheet or save it as PDF from the browser print dialog.
- Dashboard charts, weekly activity, roadmap progress and analytics.
- Local browser storage; no account, API key, AI service or backend required.
- Installable PWA with basic offline caching.

## Run locally
You can open `public/index.html` directly for basic use. For PWA install/offline support, serve the `public` folder over localhost:

```bash
cd public
python3 -m http.server 8000
```

Open `http://localhost:8000`.

Or use Node.js:

```bash
npm install
npm start
```

Then open `http://localhost:3000`.

## Data and privacy
Notes and progress are stored in browser localStorage on the current device/browser. They do not sync to other devices. Export or back up your notes separately if needed. Clearing browser site data will erase them.

## Sunday revision behavior
There is no AI summarizer. The revision sheet combines each week's topic focus with the short-version text you write yourself. This keeps the app fully AI-free and makes the revision predictable.
