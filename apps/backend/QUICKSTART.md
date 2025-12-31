# Spring Boot 快速启动指南

## ✅ 已完成的配置

所有必要的文件已经创建完成：

- ✅ `project.json` - Nx 项目配置
- ✅ `pom.xml` - Maven 构建配置
- ✅ `BackendApplication.java` - Spring Boot 主类
- ✅ `HelloController.java` - REST API 控制器
- ✅ `application.properties` - 应用配置
- ✅ `CorsConfig.java` - CORS 跨域配置
- ✅ 测试文件
- ✅ `nx.json` 已更新（添加 Maven 插件）
- ✅ `package.json` 已更新（添加 @nx/maven 依赖）

## 🚀 下一步操作

### 1. 安装依赖

```bash
# 安装 Nx Maven 插件（如果还没有安装）
npm install

# 或者单独安装
npm install --save-dev @nx/maven
```

### 2. 验证 Java 环境

```bash
# 检查 Java 版本（需要 Java 17+）
java -version

# 检查 Maven（需要 Maven 3.6+）
mvn -v
```

### 3. 设置 Maven Wrapper（已完成）

Maven Wrapper 已经设置完成，无需系统安装 Maven。项目已包含：
- `mvnw.cmd` - Windows Maven Wrapper 脚本
- `.mvn/wrapper/` - Maven Wrapper 配置文件

首次运行时会自动下载 Maven（如果尚未下载）。

### 4. 运行应用

```bash
# 启动 Spring Boot 应用
npx nx serve backend
```

应用将在 `http://localhost:8080` 启动。

### 5. 测试 API

打开浏览器或使用 curl：

```bash
# 测试 Hello 端点
curl http://localhost:8080/api/hello

# 测试健康检查端点
curl http://localhost:8080/api/health
```

预期响应：
```json
{
  "message": "Hello from Spring Boot!",
  "status": "success"
}
```

## 📋 常用命令

```bash
# 构建项目
npx nx build backend

# 运行应用
npx nx serve backend

# 运行测试
npx nx test backend

# 清理构建
npx nx clean backend

# 查看项目信息
npx nx show project backend

# 查看依赖图（包括后端）
npx nx graph
```

## 🔧 如果遇到问题

### 问题：找不到 @nx/maven

**解决**：
```bash
npm install --save-dev @nx/maven@^22.3.3
```

### 问题：Java 版本错误

**解决**：确保使用 Java 17 或更高版本
```bash
# Windows (使用 Chocolatey)
choco install openjdk17

# macOS (使用 Homebrew)
brew install openjdk@17

# Linux (Ubuntu/Debian)
sudo apt-get install openjdk-17-jdk
```

### 问题：端口被占用

**解决**：修改 `apps/backend/src/main/resources/application.properties`
```properties
server.port=8081
```

### 问题：Maven 构建失败

**解决**：首次构建可能需要下载依赖，请耐心等待。如果网络问题，可以配置 Maven 镜像（在 `~/.m2/settings.xml` 或项目根目录创建 `settings.xml`）。

## 🎉 成功标志

如果一切正常，你应该看到：

1. ✅ `npx nx serve backend` 成功启动
2. ✅ 浏览器访问 `http://localhost:8080/api/hello` 返回 JSON
3. ✅ `npx nx test backend` 所有测试通过
4. ✅ `npx nx graph` 可以看到 backend 项目

## 📚 下一步

- 查看 [README.md](./README.md) 了解详细文档
- 查看 [../../JAVA_INTEGRATION.md](../../JAVA_INTEGRATION.md) 了解集成指南
- 开始开发你的 API！

