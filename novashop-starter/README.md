# NovaShop — E‑Commerce Microservices (Starter)

This is a **starter skeleton** for a 1‑month portfolio project using Java 17, Spring Boot 3, Angular 17, Docker, and Prometheus/Grafana.

## What’s included
- Monorepo folder layout (backend services, Angular app, infra).
- Docker Compose for Postgres and Redis (extend for services).
- GitHub Actions CI for backend + frontend builds.
- PR template and basic docs folder.
- Jira CSV you can import to create Epics/Stories/Tasks.

## Quick start
```bash
# 1) Start infra (DB, cache) — extend as you add services
docker compose -f infra/docker/compose.yml up -d

# 2) Backend: create a Spring Boot service (see README in each service folder)
# 3) Frontend: create Angular app under frontend/webapp
# 4) Commit, push, create PRs; CI will run builds
```

## Next steps
- Implement `product-service` first (Spring Boot + JPA + Flyway + tests).
- Scaffold Angular app and fetch products through an API gateway.
- Add security (JWT), then orders, then observability.
