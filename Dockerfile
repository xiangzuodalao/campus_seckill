FROM maven:3.8.8-eclipse-temurin-8 AS build

WORKDIR /build

COPY pom.xml .
RUN mvn -B dependency:go-offline

COPY src ./src
RUN mvn -B package -DskipTests

FROM eclipse-temurin:8-jre

WORKDIR /app

ENV SERVER_PORT=8081 \
    IMAGE_UPLOAD_DIR=/app/data/imgs

RUN mkdir -p /app/data/imgs

COPY --from=build /build/target/hm-dianping-0.0.1-SNAPSHOT.jar /app/app.jar

EXPOSE 8081

ENTRYPOINT ["java", "-jar", "/app/app.jar"]
