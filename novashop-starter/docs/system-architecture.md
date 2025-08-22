# System Architecture (Draft)

- **API Gateway (Spring Cloud Gateway)** routes to backend microservices.
- **Services:** product, inventory, order, payment (mock), user/auth.
- **Data:** Postgres for state, Redis for cart/sessions.
- **Security:** JWT with roles (ADMIN/USER).
- **Observability:** Micrometer → Prometheus → Grafana.
