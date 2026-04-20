# Workspace

## Overview

pnpm workspace monorepo using TypeScript for shared backend packages and artifact services.

## Current Artifact

- **Green Exim Traders** (`artifacts/green-exim-traders`): vanilla HTML, CSS, and JavaScript website for a 2W & 3W automotive spare parts export business. It intentionally does not use React or TypeScript in the website source.
- Preview path: `/`
- Key files: `index.html`, `src/styles.css`, `src/main.js`, `public/greenexim-logo.png`

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle), Vite for web artifacts

## Key Commands

- `pnpm run typecheck` — full typecheck across TypeScript packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/green-exim-traders run dev` — run the Green Exim Traders website

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
