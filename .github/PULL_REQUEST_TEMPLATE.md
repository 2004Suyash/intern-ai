## Summary

<!-- Describe what this PR changes and why -->

## Type of Change

- [ ] Bug fix
- [ ] New feature
- [ ] Refactor / cleanup
- [ ] CI/CD, Docker, or configuration update
- [ ] Documentation update

## Verification Checklist

- [ ] `npx tsc -p frontend/tsconfig.json --noEmit` passes
- [ ] `npm run lint --prefix frontend` passes
- [ ] `npm run build` succeeds for both backend and frontend
- [ ] `npm run test:backend` passes
- [ ] `docker compose up --build` verified (if Docker/env changes were made)
