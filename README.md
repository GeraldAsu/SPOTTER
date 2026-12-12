# Spotter

Spotter is a member web app for a single gym of about 400 members. It answers member questions using only the gym's own approved records, shows each member her own attendance and balance, lets her check in with a daily four-digit code, and lets her pay her subscription. A confirmed payment extends her membership automatically.

The member is the only user of the app. Front desk staff and the owner supply records through separate screens and never open the member app.

> **Status: early development.** The frontend foundation is in place. Authentication, database, retrieval, check-in and payment flows are not implemented yet.

## What works today

- **Landing page** at `/` with a responsive header menu and a feature overview.
- **Legal pages** at `/?view=privacy` and `/?view=terms`, also linked from the activation screen and the site footer.
- **Member activation screen** at `/activate` — layout and validation attributes only. The submit button is intentionally disabled until the backend exists.
- **Design token pipeline** from `design-tokens.tokens.json` to `styles/design-tokens.css`.
- **Automated tests** for the pages and the token converter.

## Planned MVP features

| # | Feature | Description |
|---|---------|-------------|
| F-1 | Ask about the gym | Answers from owner-approved record cards allowed by the member's effective tier, with a report control on every answer |
| F-2 | My records | Attendance, balance and membership answers from the member's own records, via her exact member ID |
| F-3 | Check in | Four-digit daily code entered inside the building during opening hours |
| F-4 | Pay | Renewal or arrears payment that extends membership on confirmation |
| F-5 | Ask the desk | Names the front desk officer on duty and opens WhatsApp with the question pre-typed |

Class booking, push notifications, in-app messaging, progress tracking, referrals, door access control, multi-gym support and a native Android app are explicitly out of scope for version one. See [`PRD.md`](PRD.md) for the full requirements.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- CSS Modules plus generated design-token CSS variables
- [DM Sans](https://fonts.google.com/specimen/DM+Sans) self-hosted via `next/font/local` (SIL Open Font License)
- [Vitest](https://vitest.dev/) and Testing Library for tests
- Planned: Prisma, PostgreSQL, PGVector and the Gemini free tier

## Requirements

- Node.js **20.9 or newer**
- npm (the repository ships a `package-lock.json`)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No environment variables are required for the current frontend. When database or provider keys are added, keep them in `.env` files (ignored by Git) and list their names in `.env.example`.

## Scripts

| Command | What it does |
|---------|--------------|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm test` | Run the Vitest suite (pages and legal views) |
| `node --test scripts/convert-design-tokens.test.js` | Run the design-token converter tests |
| `npm run tokens:build` | Regenerate `styles/design-tokens.css` from `design-tokens.tokens.json` |
| `npm run tokens:check` | Verify the generated CSS is in sync with the token source |

## Routes

| Route | Purpose |
|-------|---------|
| `/` | Marketing home page |
| `/?view=privacy` | Privacy Policy |
| `/?view=terms` | Terms of Service |
| `/activate` | Member activation screen (UI only) |

## Project structure

```text
app/                        Next.js App Router pages, layout and components
  activate/                 Activation screen
  legal/                    Privacy Policy and Terms of Service views
  api/                      Route handlers (placeholder)
  fonts/dm-sans/            Self-hosted DM Sans and its license
src/server/
  auth/                     Member session handling (placeholder)
  private/                  Member-scoped record queries (placeholder)
  retrieval/                Tier-filtered vector search (placeholder)
  router/                   Deterministic rules layer (placeholder)
styles/design-tokens.css    Generated CSS custom properties — do not edit by hand
scripts/                    Design-token converter and its tests
.agent/                     Project rules and skills for AI-assisted development
design-tokens.tokens.json   Source of truth for visual design tokens
PRD.md                      Product requirements
AGENTS.md                   Repository working rules
```

## Design tokens

`design-tokens.tokens.json` is the source of truth for colors, typography, spacing and effects. `styles/design-tokens.css` is generated from it.

```bash
# after editing design-tokens.tokens.json
npm run tokens:build

# confirm the checked-in CSS matches the token source
npm run tokens:check
```

Font-family tokens are emitted as `var(--font-dm-sans, "DM Sans")`. The actual font is loaded in [`app/layout.tsx`](app/layout.tsx) with `next/font/local`, which exposes the `--font-dm-sans` variable. To change the typeface, update both the token file and the font loader.

## Testing

```bash
npm test
node --test scripts/convert-design-tokens.test.js
```

The Vitest suite renders the home page, activation screen and legal views, and checks metadata behavior. The converter tests validate token parsing, reference handling and generated CSS. A production build (`npm run build`) also runs TypeScript checks.

## Working in this repository

Read [`AGENTS.md`](AGENTS.md) before making changes, and consult the rules in [`.agent/Rules/`](.agent/Rules/) for the area you are touching. Highlights:

- Only the five server modules named in `AGENTS.md` may import the Prisma client.
- Payment and ledger rows are append-only; corrections are offsetting entries.
- Private member data must only be read through the member's own session scope.
- Member, staff and owner sessions use separate cookies and session tables.
- Keep one logical change per commit, referencing the PRD requirement it serves.

## License

No project-wide license has been chosen yet. The bundled DM Sans font is licensed under the SIL Open Font License; see [`app/fonts/dm-sans/OFL.txt`](app/fonts/dm-sans/OFL.txt).
