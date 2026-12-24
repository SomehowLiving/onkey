# Onkey Next.js Demo

A small demo app that exercises `@onkey/sdk` login and transaction flows.

## Setup

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_BACKEND_URL` and other public URLs.

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000 and try the Email OTP flow. The demo shows: send OTP → verify → view smart account → send gasless transaction.

> Note: The demo expects the local backend (http://localhost:3001) and MPC service to be running.

## Publish

The demo builds to plain files (`out/`) and is served from Cloudflare Workers at https://onkey.somehowliving.tech.

```bash
pnpm --filter @onkey/sdk build
pnpm --filter onkey-demo run deploy   # needs `npx wrangler@4 login` once
```

The published page shows the login only when it was built with `NEXT_PUBLIC_BACKEND_URL` set. Without it, visitors get the setup guide instead.
