# Sportoflow Backend

Fastify + Bun + MariaDB iskeleti. Faz 0 kapsaminda Strava/Garmin/FIT odakli
kisisel spor asistani backend yuzeyi hazirlanir.

## Local

```bash
bun install
docker compose up -d
bun run dev
```

Health check:

```bash
curl http://127.0.0.1:4080/health
```

## Checks

```bash
bun run typecheck
bun run lint
bun run build
DB_HOST=127.0.0.1 DB_PORT=4081 DB_USER=sportoflow DB_PASSWORD=sportoflow DB_NAME=sportoflow_dev bun run db:seed:dev:fresh
```
