# Nx Monorepo 集成 Java Spring Boot 指南

## 📋 概述

Nx 支持在同一个 monorepo 中管理 TypeScript/JavaScript 和 Java/Spring Boot 项目。本指南将说明如何在现有的 TypeScript monorepo 中添加 Java Spring Boot 项目。

## 🎯 集成方案

Nx 提供了两种主要方式来集成 Java 项目：

### 方案 1: 使用 @nx/gradle 插件（推荐用于 Gradle 项目）

### 方案 2: 使用 @nx/maven 插件（用于 Maven 项目）

### 方案 3: 手动配置项目（灵活但需要更多配置）

---

## 🚀 快速开始

### 步骤 1: 安装 Nx Java 插件

根据你的构建工具选择：

**对于 Gradle 项目：**
```bash
npm install --save-dev @nx/gradle
```

**对于 Maven 项目：**
```bash
npm install --save-dev @nx/maven
```

### 步骤 2: 创建 Spring Boot 项目结构

在 monorepo 中创建 Java 项目目录：

```
plm/
├── packages/          # 现有的 TypeScript 包
├── apps/              # 新建：应用目录
│   └── backend/       # Spring Boot 后端应用
│       ├── src/
│       │   └── main/
│       │       ├── java/
│       │       │   └── com/org/backend/
│       │       │       └── BackendApplication.java
│       │       └── resources/
│       │           └── application.properties
│       ├── build.gradle  # 或 pom.xml (Maven)
│       └── project.json  # Nx 项目配置
```

### 步骤 3: 配置 Nx 项目

在 `apps/backend/project.json` 中配置：

**Gradle 配置示例：**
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
      }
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
    },
    "lint": {
      "executor": "@nx/gradle:lint",
      "options": {
        "root": "apps/backend"
      }
    }
  }
}
```

**Maven 配置示例：**
```json
{
  "name": "backend",
  "$schema": "../../node_modules/nx/schemas/project-schema.json",
  "sourceRoot": "apps/backend/src",
  "projectType": "application",
  "tags": ["scope:backend", "type:app"],
  "targets": {
    "build": {
      "executor": "@nx/maven:build",
      "options": {
        "root": "apps/backend"
      }
    },
    "serve": {
      "executor": "@nx/maven:exec",
      "options": {
        "root": "apps/backend",
        "command": "spring-boot:run"
      }
    },
    "test": {
      "executor": "@nx/maven:test",
      "options": {
        "root": "apps/backend"
      }
    }
  }
}
```

### 步骤 4: 更新 nx.json

在 `nx.json` 中添加 Java 相关的插件配置：

```json
{
  "plugins": [
    // ... 现有的 TypeScript 插件
    {
      "plugin": "@nx/gradle/plugin",
      "options": {
        "testTargetName": "test",
        "buildTargetName": "build"
      }
    }
  ]
}
```

### 步骤 5: 配置模块边界（可选）

在 `eslint.config.mjs` 中添加 Java 项目的边界规则：

```javascript
{
  rules: {
    '@nx/enforce-module-boundaries': [
      'error',
      {
        allow: [],
        depConstraints: [
          {
            sourceTag: 'scope:backend',
            onlyDependOnLibsWithTags: ['scope:shared'],
          },
          // TypeScript 包可以依赖后端（通过 API）
          {
            sourceTag: 'scope:frontend',
            onlyDependOnLibsWithTags: ['scope:shared', 'scope:backend'],
          },
        ],
      },
    ],
  },
}
```

---

## 📁 推荐的目录结构

```
plm/
├── apps/
│   ├── backend/              # Spring Boot 后端
│   │   ├── src/
│   │   ├── build.gradle      # 或 pom.xml
│   │   └── project.json
│   └── frontend/             # 前端应用（可选）
│       └── ...
├── packages/                 # 现有的 TypeScript 包
│   ├── strings/
│   ├── async/
│   ├── colors/
│   └── utils/
└── libs/                     # 共享库（可选）
    └── shared-types/         # TypeScript 和 Java 共享的类型定义
```

---

## 🛠️ 常用命令

### 构建和运行

```bash
# 构建 Spring Boot 应用
npx nx build backend

# 运行 Spring Boot 应用
npx nx serve backend

# 运行测试
npx nx test backend

# 同时构建前端和后端
npx nx run-many -t build --projects=backend,strings,async,colors

# 并行运行多个服务
npx nx run-many -t serve --projects=backend,frontend --parallel=2
```

### 依赖管理

```bash
# 查看项目依赖图（包括 Java 项目）
npx nx graph

# 查看特定项目信息
npx nx show project backend
```

---

## 🔗 前后端集成示例

### 1. API 通信

TypeScript 前端可以通过 HTTP 调用 Spring Boot API：

```typescript
// packages/utils/src/lib/api-client.ts
export async function fetchFromBackend<T>(endpoint: string): Promise<T> {
  const response = await fetch(`http://localhost:8080/api${endpoint}`);
  return response.json();
}
```

### 2. 共享类型定义

可以使用工具（如 `openapi-generator`）从 Spring Boot 的 OpenAPI 定义生成 TypeScript 类型：

```bash
# 从 Spring Boot OpenAPI 生成 TypeScript 类型
npx @openapitools/openapi-generator-cli generate \
  -i http://localhost:8080/v3/api-docs \
  -g typescript-axios \
  -o packages/shared-types/src/generated
```

### 3. 统一构建流程

在 `nx.json` 中配置构建顺序：

```json
{
  "targetDefaults": {
    "build": {
      "dependsOn": ["^build"],
      "inputs": ["production", "^production"]
    }
  },
  "tasksRunnerOptions": {
    "default": {
      "runner": "nx/tasks-runners/default",
      "options": {
        "cacheableOperations": ["build", "test"]
      }
    }
  }
}
```

---

## 🎨 完整示例：Spring Boot 项目配置

### build.gradle 示例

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
    testImplementation 'org.springframework.boot:spring-boot-starter-test'
}

tasks.named('test') {
    useJUnitPlatform()
}
```

### Spring Boot 主类示例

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

---

## ⚙️ CI/CD 集成

更新 `.github/workflows/ci.yml` 以包含 Java 构建：

```yaml
jobs:
  main:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      # 设置 Node.js
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
      
      # 设置 Java
      - uses: actions/setup-java@v4
        with:
          java-version: '17'
          distribution: 'temurin'
          cache: 'gradle'  # 或 'maven'
      
      - run: npm ci
      
      # 运行所有测试和构建
      - run: npx nx run-many -t lint test build typecheck
```

---

## 📚 最佳实践

1. **模块边界**: 使用标签系统管理前后端依赖关系
2. **共享代码**: 考虑使用共享的 API 契约（OpenAPI/Swagger）
3. **构建缓存**: 利用 Nx 的缓存机制加速构建
4. **依赖图**: 使用 `nx graph` 可视化项目依赖
5. **统一命令**: 使用 Nx 统一管理所有项目的构建、测试、部署

---

## 🔗 相关资源

- [Nx Gradle Plugin 文档](https://nx.dev/nx-api/gradle)
- [Nx Maven Plugin 文档](https://nx.dev/nx-api/maven)
- [Nx 多语言支持](https://nx.dev/concepts/integrated-vs-package-based)
- [Spring Boot 官方文档](https://spring.io/projects/spring-boot)

---

## ❓ 常见问题

**Q: TypeScript 包可以直接调用 Java 代码吗？**
A: 不能直接调用，需要通过 HTTP API、gRPC 或其他进程间通信方式。

**Q: 可以共享类型定义吗？**
A: 可以，使用 OpenAPI/Swagger 从 Spring Boot 生成 TypeScript 类型，或使用工具如 `ts-java-interop`。

**Q: Nx 会缓存 Java 构建吗？**
A: 是的，Nx 会缓存所有任务的输出，包括 Java 构建和测试。


