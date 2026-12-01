# 构建阶段：先用 Maven 编译 Spring Boot 后端，生成 fs-admin.jar
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY . .
RUN mvn clean install -DskipTests

# 运行阶段：轻量 JRE 镜像，去掉 LibreOffice，Office 预览暂不用
FROM eclipse-temurin:21-jre-alpine

# 复制构建阶段编译好的 Jar 包
COPY --from=build /app/fs-admin/target/fs-admin.jar /app.jar

EXPOSE 8080

ENTRYPOINT ["sh", "-c", "java -Dserver.port=${PORT:-8080} -jar /app.jar --spring.profiles.active=docker"]
