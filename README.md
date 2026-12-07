# East Blue Links

A private shared calendar for five friends home in Oakville for the holidays (Dec 1, 2026 to Jan 31, 2027). Each friend signs in by opening their own link.

## Local setup

1. Install dependencies: `pnpm install`
2. Start the local Postgres (port 5434): `pnpm db:up`
3. Copy `.env.example` to `.env.local`. Generate each friend's token and `SESSION_SECRET` with `pnpm token`.
4. Apply migrations: `pnpm db:migrate`
5. Run the app: `pnpm dev`, then open `http://localhost:3000/join/<a friend's token>`.

The owner can copy every friend's link from `/admin`.

## Checks

```bash
pnpm typecheck
pnpm lint
pnpm build
```

## Database changes

Edit `db/schema.ts`, then run `pnpm db:generate --name <change>` and `pnpm db:migrate`.

## Revoking a link

Give the friend a new token in `FRIENDS` and bump their `tokenVersion`. Their old cookies stop working on the next request.
