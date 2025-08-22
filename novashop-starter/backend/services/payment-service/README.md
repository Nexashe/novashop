# Service starter notes

This folder is the home for a Spring Boot service. Suggested steps:

1. Create a new Spring Boot app (Spring Initializr or your IDE) with:
   - Spring Web, Spring Data JPA, Validation, Lombok, Springdoc OpenAPI, Flyway
2. Set Java to 17 and Spring Boot to 3.3.x.
3. Add Dockerfile (see sample below).
4. Add tests (JUnit 5, Testcontainers if you connect to Postgres/Redis).

## Sample Dockerfile
```dockerfile
FROM eclipse-temurin:17-jdk
WORKDIR /app
# Copy the built jar from target, adjust artifact name as needed
COPY target/app.jar app.jar
ENTRYPOINT ["java","-jar","/app/app.jar"]
```

## Local dev DB
Use the Postgres that comes from `infra/docker/compose.yml`.
