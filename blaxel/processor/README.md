# Mercy Blaxel Processor

Deploy this directory to Blaxel as the isolated case-processing worker for Mercy.

## What it does

- Accepts `POST /` or `POST /process`
- Expects a payload shaped like:

```json
{
  "inputs": {
    "caseId": "project-nightingale",
    "defaultCase": {}
  }
}
```

- Returns:

```json
{
  "runId": "blaxel-...",
  "message": "Mercy case processed successfully in the Blaxel runtime.",
  "bundle": {}
}
```

The `bundle` shape matches the `LiveCaseBundle` contract used by the Next.js prototype.

## Local run

```bash
npm install
npm run build
npm run start
```

The server listens on `BL_SERVER_HOST` / `BL_SERVER_PORT` when running on Blaxel,
and falls back to `HOST` / `PORT` locally, defaulting to `0.0.0.0:8787`.

Health check:

```bash
curl http://localhost:8787/health
```

Example process request:

```bash
curl -X POST http://localhost:8787/process \
  -H 'Content-Type: application/json' \
  -d '{"inputs":{"caseId":"project-nightingale","defaultCase":{"id":"project-nightingale"}}}'
```

## Blaxel deploy

Blaxel’s agent deployment flow uses `blaxel.toml` plus the app scripts in `package.json`.

1. Install the Blaxel CLI.
2. From this directory, authenticate with Blaxel.
3. Run `bl deploy`.
4. Note the agent name and workspace, then configure the main Mercy app with:
   - `BLAXEL_PROCESSOR_URL`
   - `BLAXEL_WORKSPACE`
   - `BLAXEL_AGENT`
   - `BLAXEL_API_KEY`

Relevant docs:

- https://docs.blaxel.ai/agents/quickstart
- https://docs.blaxel.ai/getting-started/deploying-a-function
