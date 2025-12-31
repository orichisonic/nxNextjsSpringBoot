# Spring Boot 后端集成示例

这是一个示例配置，展示如何在 Nx monorepo 中添加 Spring Boot 项目。

## 快速开始步骤

### 1. 安装 Gradle 插件

```bash
npm install --save-dev @nx/gradle
```

### 2. 创建项目结构

```bash
mkdir -p apps/backend/src/main/java/com/org/backend
mkdir -p apps/backend/src/main/resources
mkdir -p apps/backend/src/test/java/com/org/backend
```

### 3. 创建 project.json

创建 `apps/backend/project.json`：

```json
{
  "name": "backend",
  "$schema": "../../node_modules/nx/schemas/project-schema.json",
  "sourceRoot": "apps/backend/src",
  "projectType": "application",
  "tags": ["scope:backend", "type:app"],
  "targets": {
    "build": {
      "executor": "@nx/gradle:build",
      "options": {
        "root": "apps/backend"
      },
      "outputs": ["{projectRoot}/build"]
    },
    "serve": {
      "executor": "@nx/gradle:run",
      "options": {
        "root": "apps/backend",
        "args": ["bootRun"]
      }
    },
    "test": {
      "executor": "@nx/gradle:test",
      "options": {
        "root": "apps/backend"
      }
    }
  }
}
```

### 4. 创建 build.gradle

创建 `apps/backend/build.gradle`：

```gradle
plugins {
    id 'org.springframework.boot' version '3.2.0'
    id 'io.spring.dependency-management' version '1.1.4'
    id 'java'
}

group = 'com.org'
version = '0.0.1-SNAPSHOT'
sourceCompatibility = '17'

repositories {
    mavenCentral()
}

dependencies {
    implementation 'org.springframework.boot:spring-boot-starter-web'
    implementation 'org.springframework.boot:spring-boot-starter-data-jpa'
    implementation 'org.springframework.boot:spring-boot-starter-validation'
    
    // 开发工具
    developmentOnly 'org.springframework.boot:spring-boot-devtools'
    
    // 测试
    testImplementation 'org.springframework.boot:spring-boot-starter-test'
}

tasks.named('test') {
    useJUnitPlatform()
}
```

### 5. 创建 Spring Boot 主类

创建 `apps/backend/src/main/java/com/org/backend/BackendApplication.java`：

```java
package com.org.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class BackendApplication {
    public static void main(String[] args) {
        SpringApplication.run(BackendApplication.class, args);
    }
}
```

### 6. 创建 application.properties

创建 `apps/backend/src/main/resources/application.properties`：

```properties
server.port=8080
spring.application.name=backend

# 数据库配置（示例）
# spring.datasource.url=jdbc:h2:mem:testdb
# spring.datasource.driverClassName=org.h2.Driver
# spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
```

### 7. 创建简单的 REST Controller（可选）

创建 `apps/backend/src/main/java/com/org/backend/controller/HelloController.java`：

```java
package com.org.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class HelloController {
    
    @GetMapping("/hello")
    public String hello() {
        return "Hello from Spring Boot!";
    }
}
```

## 运行命令

```bash
# 构建项目
npx nx build backend

# 运行 Spring Boot 应用
npx nx serve backend

# 运行测试
npx nx test backend

# 查看项目信息
npx nx show project backend

# 查看依赖图
npx nx graph
```

## 与 TypeScript 包集成

TypeScript 包可以通过 HTTP 调用后端 API：

```typescript
// packages/utils/src/lib/api.ts
export async function callBackend(endpoint: string) {
  const response = await fetch(`http://localhost:8080/api${endpoint}`);
  return response.json();
}
```

## 注意事项

1. 确保已安装 Java 17 或更高版本
2. 确保已安装 Gradle（或使用 Gradle Wrapper）
3. 首次运行可能需要下载依赖，请耐心等待
4. 后端和前端可以并行运行，使用不同的端口


