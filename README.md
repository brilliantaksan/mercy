# Mercy

Mercy is a secure AI evidence workspace for fraud investigations. This repo now runs as a self-contained Next.js prototype with seeded mock cases and no backend dependency.

It also includes a deployable Blaxel worker in `blaxel/processor` for isolated case processing.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Prototype routes

- `/` — landing page
- `/dashboard` — seeded case list
- `/cases/project-nightingale` — full mock workspace
- `/demo/narrative` — guided walkthrough

## Sponsor integration env

Optional server-side env vars for the live sponsor path:

- `BLAXEL_PROCESSOR_URL` or `BLAXEL_WORKSPACE` + `BLAXEL_AGENT`
- `BLAXEL_API_KEY`
- `CRUSTDATA_API_KEY`

If these are unset, Mercy stays in preview mode and falls back to seeded demo data.

## Blaxel worker

Build the deployable worker locally:

```bash
npm run blaxel:processor:build
```

It lives in `blaxel/processor` and is designed to be deployed with Blaxel’s agent workflow.

## Notes

- The prototype ships with mock healthcare, procurement, grant, and intake-template cases.
- Export buttons generate local mock artifacts so teammates can click through the workflow end-to-end.
