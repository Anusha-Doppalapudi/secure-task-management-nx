# Secure Task Management System (NX Monorepo)

A fully working reference implementation of a secure Task Management System using **RBAC** with an **NX** monorepo.

## Tech
- **Backend:** NestJS + TypeORM + SQLite + JWT
- **Frontend:** Angular + Tailwind + Angular CDK (drag & drop)
- **Libs:** Shared DTOs & RBAC helpers
- **Tests:** Jest for backend RBAC/auth

## Quickstart
```bash
# 1) Install
npm install

# 2) Seed sample data (orgs, users, tasks)
npm run seed

# 3) Start API (http://localhost:3333)
npm run serve:api

# 4) Start Dashboard (http://localhost:4200)
npm run serve:dashboard
```

### .env (optional)
Create `apps/api/.env` to override defaults:
```
JWT_SECRET=supersecret
DB_PATH=./apps/api/data.sqlite
PORT=3333
```

## Accounts (seeded)
- **owner@acme.com / owner123** (Owner, Org: Acme)
- **admin@acme.com / admin123** (Admin, Org: Acme)
- **viewer@acme.com / viewer123** (Viewer, Org: Acme)
- **admin@beta.com / admin123** (Admin, Org: Beta)

## API
- `POST /auth/login`  → `{ email, password }` → `{ token }`
- `POST /tasks`
- `GET /tasks`
- `PUT /tasks/:id`
- `DELETE /tasks/:id`
- `GET /audit-log` (Owner/Admin only)

Attach `Authorization: Bearer <token>` to all requests after login.

## Architecture
- `apps/api` — NestJS API with RBAC guards, JWT auth, audit logging
- `apps/dashboard` — Angular UI with login + CRUD + DnD
- `libs/data` — Shared DTOs & interfaces
- `libs/auth` — RBAC decorators & helper functions

See inline comments in code for details.

## Tests
```bash
npm test
```

## Future Considerations
- JWT refresh tokens
- CSRF protection for cookie-based auth
- RBAC caching and policy engine
- Multi-tenant migrations and cross-org role delegation
