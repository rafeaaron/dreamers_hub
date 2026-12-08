# Backend

NestJS API for Dreamers Hub.

| Endpoint        | Returns                                                      |
| --------------- | ------------------------------------------------------------ |
| `GET /health`   | `{ "status": "ok" }`                                          |
| `GET /projects` | Projects in display order, or 502 if the database can't be read |

## Run locally

```bash
cp .env.example .env   # fill in the Supabase URL and publishable key
pnpm install
pnpm start:dev         # http://localhost:3001
```

## Check

```bash
pnpm lint
pnpm test
pnpm build
postman collection run "../postman/collections/Dreamers Hub API"   # needs the server running
```

## Deploy to Render

[`../render.yaml`](../render.yaml) describes the service. In Render, create a Blueprint from this repository and enter `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` and `CORS_ORIGINS` (your Vercel address) when asked.

Database tables and access rules are in [`../supabase/migrations`](../supabase/migrations).
