# Lunanele Google BI on Cloudflare

This folder runs the existing app unchanged in a Cloudflare Container, behind a small Worker
(`src/index.js`) that starts the container on the first request and passes the visitor's real IP.
It replaces the Vercel project `lunanele-google-business-intelligence`.

## What it costs

Containers need the Workers Paid plan (USD 5 a month for the whole account, shared by every Worker).
The container is `basic` (1/4 vCPU, 1 GiB) and sleeps after 10 quiet minutes, so light use stays
within the plan's included container time or costs a few US dollars a month at most.

## Deploy

1. Repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` (see `.github/workflows/deploy-cloudflare.yml`).
2. GitHub → Actions → deploy-cloudflare → Run workflow. It runs the tests, builds the image and
   deploys to `lunanele-google-bi.<account>.workers.dev`.
3. Cloudflare → Workers & Pages → lunanele-google-bi → Settings → Variables and Secrets: add the settings below
   as Secrets. Every text secret reaches the app as an environment variable. Then open the
   workers.dev address and check `/health`.
4. Only after testing, and if wanted: add a custom domain under Settings → Domains & Routes.

## Settings

Vercel has no settings for this project today. The app reads:

- `GCP_PROJECT_ID` (or `GOOGLE_CLOUD_PROJECT`), `BQ_DATASET_PREFIX`, `SYNC_MAX_WORKERS`
- `LUNACORE_API_KEY`, `LUNACORE_WEBHOOK_URL`
- Google credentials as described in `docs/` (a service account; never commit its key file)
