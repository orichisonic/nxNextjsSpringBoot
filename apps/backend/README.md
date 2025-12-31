# Backend - Spring Boot 应用

这是一个集成在 Nx monorepo 中的 Spring Boot 后端应用。

## 📋 项目信息

- **框架**: Spring Boot 3.2.0
- **Java 版本**: 17
- **构建工具**: Maven
- **端口**: 8080

## 🚀 快速开始

### 前置要求

1. **安装 Java 17+**
   ```bash
   java -version  # 检查 Java 版本
   ```

2. **Maven Wrapper（已配置）**
   
   项目已包含 Maven Wrapper，无需系统安装 Maven。首次运行时会自动下载 Maven。
   
   如果需要重新生成 Maven Wrapper：
   ```bash
   cd apps/backend
   powershell -ExecutionPolicy Bypass -File setup-maven-wrapper.ps1
   ```

3. **安装 Nx Maven 插件（已完成）**
   ```bash
   npm install --save-dev @nx/maven
   ```

### 运行应用

```bash
# 启动 Spring Boot 应用
npx nx serve backend

# 应用将在 http://localhost:8080 启动
```

### 构建项目

```bash
# 构建项目
npx nx build backend

# 构建输出在 apps/backend/target 目录
```

### 运行测试

```bash
# 运行所有测试
npx nx test backend

# 运行特定测试类
npx nx test backend --tests BackendApplicationTests
```

### 清理构建

```bash
# 清理构建文件
npx nx clean backend
```

## 📡 API 端点

应用启动后，可以访问以下端点：

- **健康检查**: `GET http://localhost:8080/api/health`
- **Hello**: `GET http://localhost:8080/api/hello`

### 测试 API

```bash
# 使用 curl 测试
curl http://localhost:8080/api/hello
curl http://localhost:8080/api/health
```

## 📁 项目结构

```
apps/backend/
├── src/
│   ├── main/
│   │   ├── java/com/org/backend/
│   │   │   ├── BackendApplication.java    # Spring Boot 主类
│   │   │   └── controller/
│   │   │       └── HelloController.java   # REST 控制器
│   │   └── resources/
│   │       └── application.properties     # 应用配置
│   └── test/
│       └── java/com/org/backend/
│           ├── BackendApplicationTests.java
│           └── controller/
│               └── HelloControllerTest.java
├── pom.xml                                 # Maven 构建配置
├── project.json                            # Nx 项目配置
└── README.md                               # 本文件
```

## 🔧 配置

### application.properties

主要配置在 `src/main/resources/application.properties`：

- `server.port=8080` - 服务器端口
- `spring.application.name=backend` - 应用名称
- CORS 配置已启用，允许前端访问

### pom.xml

包含以下主要依赖：

- `spring-boot-starter-web` - Web 支持
- `spring-boot-starter-data-jpa` - JPA 数据访问
- `spring-boot-starter-validation` - 数据验证
- `spring-boot-devtools` - 开发工具（热重载）

## 🔗 与 TypeScript 包集成

TypeScript 包可以通过 HTTP 调用后端 API：

```typescript
// 在 TypeScript 包中使用
import { fetch } from 'node-fetch';

const response = await fetch('http://localhost:8080/api/hello');
const data = await response.json();
console.log(data); // { message: "Hello from Spring Boot!", status: "success" }
```

## 🧪 测试

项目包含以下测试：

1. **BackendApplicationTests** - 测试 Spring 上下文加载
2. **HelloControllerTest** - 测试 REST 端点

运行测试：
```bash
npx nx test backend
```

## 📦 依赖管理

使用 Maven 管理依赖，在 `pom.xml` 中添加新的依赖：

```xml
<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    <!-- 添加更多依赖... -->
</dependencies>
```

## 🚀 部署

### 构建可执行 JAR

```bash
npx nx build backend
# JAR 文件位于: apps/backend/target/backend-0.0.1-SNAPSHOT.jar
```

### 运行 JAR

```bash
java -jar apps/backend/target/backend-0.0.1-SNAPSHOT.jar
```

## 📚 相关文档

- [Spring Boot 官方文档](https://spring.io/projects/spring-boot)
- [Nx Maven 插件文档](https://nx.dev/nx-api/maven)
- [JAVA_INTEGRATION.md](../../JAVA_INTEGRATION.md) - Java 集成指南

## 🐛 故障排除

### 问题：找不到 @nx/maven 插件

**解决方案**：
```bash
npm install --save-dev @nx/maven
```

### 问题：Java 版本不匹配

**解决方案**：确保使用 Java 17 或更高版本：
```bash
java -version  # 应该显示 17 或更高
```

### 问题：端口被占用

**解决方案**：修改 `application.properties` 中的端口：
```properties
server.port=8081
```

