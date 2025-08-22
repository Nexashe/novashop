# Runbook

## Local
- `docker compose -f infra/docker/compose.yml up -d` to bring up Postgres/Redis.
- Start services one by one; ensure `SPRING_DATASOURCE_*` point to Postgres.
- Angular dev server: `npm run start` in `frontend/webapp`.

## Health
- Spring Boot Actuator at `/actuator/health` per service (add dependency).

## Troubleshooting
- DB connection: confirm `localhost:5432`, user/postgres, DB/novashop.
- Port conflicts: stop old containers `docker ps` → `docker stop <id>`.
