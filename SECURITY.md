# Security Policy

Copyright (c) 2026 Vedant Khalshinge. All rights reserved.

## Reporting a Vulnerability

If you discover a security vulnerability in **CivicResolve**, please **do not**
open a public GitHub issue.

Instead, report it privately via GitHub Security Advisories on this repository:
https://github.com/VedantKhalshinge/CivicResolve/security/advisories/new

Please include:
- A clear description of the vulnerability and potential impact
- Steps to reproduce or a minimal proof of concept
- Any affected endpoints, roles, or files

## Pre-Production Security Checklist

Before deploying CivicResolve to production, ensure that you:
- Never commit `.env` files or API secrets (use `.env.example` as a template)
- Generate a strong, unique `JWT_SECRET` and rotate credentials regularly
- Change all demo passwords created by `server/scripts/seed.js`
- Restrict `CLIENT_URL` / CORS origins to trusted production domains
- Restrict MongoDB Atlas IP allowlist (avoid `0.0.0.0/0` in production)
- Add full Zod/Joi request validation on all controller inputs
- Consider refresh tokens, stricter per-route rate limits, and image moderation
- Keep `npm` dependencies updated and monitor `npm audit`