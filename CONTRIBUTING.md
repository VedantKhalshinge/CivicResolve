# Contributing to CivicResolve

Copyright (c) 2026 Vedant Khalshinge. All rights reserved.

This project is proprietary and released under **All Rights Reserved** terms
(see [LICENSE](./LICENSE)).

## Collaboration & Permissions

External pull requests, redistribution, and forks for deployment require prior
written permission from the copyright holder (Vedant Khalshinge).

If you are an invited collaborator:
1. Create a feature branch from `main` (e.g., `feat/short-description` or `fix/short-description`).
2. Never commit `.env` files, secrets, `node_modules/`, or build artifacts (`dist/`).
3. Verify locally before opening a pull request:
   - Backend syntax check passes on `server/**/*.js`
   - Frontend production build succeeds via `npm run build` in `client/`
4. Keep commits clear, concise, and scoped to a single change.
5. Open a pull request describing what changed and how it was tested.