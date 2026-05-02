# Sportoflow

Sportoflow, Strava/Garmin/FIT verileriyle calisacak AI destekli kisisel spor
kocu urunudur. Bu repo Faz 0 backend iskeletini ve backend'in kullandigi ortak
workspace paketlerini icerir.

## Backend

```bash
cd projects/sportoflow/backend
bun install
docker compose up -d
bun run dev
```

Health check:

```bash
curl http://127.0.0.1:4080/health
```

## Dogrulama

```bash
cd projects/sportoflow/backend
bun run typecheck
bun run lint
bun run build
DB_HOST=127.0.0.1 DB_PORT=4081 DB_USER=sportoflow DB_PASSWORD=sportoflow DB_NAME=sportoflow_dev bun run db:seed:dev:fresh
```
