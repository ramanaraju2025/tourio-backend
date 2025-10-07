# Tourio Backend - Auth Starter

Minimal starter for authentication using Express + TypeScript + JWT (access + refresh tokens) following SOLID-like structure.

## Quick start

1. Copy `.env.example` to `.env` and set secrets.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run dev server:
   ```bash
   npm run dev
   ```
4. API:
   - POST /api/auth/signup
   - POST /api/auth/login
   - (Refresh & logout endpoints not included in this minimal starter; you can add them)

## Notes
- This project is scaffolded for local development. Build and production readiness (build step, process manager, HTTPS, CORS origins) should be configured before deployment.
