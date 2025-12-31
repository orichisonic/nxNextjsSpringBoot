# Next.js 前端集成指南

## 📋 概述

本指南说明如何在 Nx monorepo 中集成 Next.js 前端应用，并与 Spring Boot 后端进行通信。

## 🎯 项目结构

```
plm/
├── apps/
│   ├── backend/          # Spring Boot 后端
│   └── frontend/         # Next.js 前端
├── packages/             # 共享包
│   ├── strings/
│   ├── async/
│   ├── colors/
│   └── utils/
```

## 🚀 快速开始

### 1. 创建 Next.js 应用

```bash
# 使用 Nx 生成器创建 Next.js 应用
npx nx generate @nx/next:application frontend --appDir --src --style=css
```

### 2. 配置 API 基础 URL

在 Next.js 应用中创建环境变量配置：

**apps/frontend/.env.local**
```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

### 3. 创建 API 客户端

创建统一的 API 客户端工具来调用后端接口。

### 4. 运行应用

```bash
# 启动后端（端口 8080）
npx nx serve backend

# 启动前端（端口 3000）
npx nx serve frontend
```

## 📡 API 集成

### 后端 API 端点

- `GET /api/hello` - Hello 端点
- `GET /api/health` - 健康检查

### CORS 配置

后端已配置 CORS，允许以下源：
- `http://localhost:3000` (Next.js)
- `http://localhost:4200` (Angular)
- `http://localhost:5173` (Vite)

## 🔧 开发流程

1. **并行开发**：前后端可以并行运行
2. **API 调用**：前端通过 HTTP 调用后端 API
3. **类型安全**：可以使用 TypeScript 定义 API 响应类型
4. **错误处理**：统一的错误处理机制

## 📚 相关文档

- [Next.js 官方文档](https://nextjs.org/docs)
- [Nx Next.js 插件文档](https://nx.dev/nx-api/next)
- [Spring Boot CORS 配置](../../apps/backend/src/main/java/com/org/backend/config/CorsConfig.java)

