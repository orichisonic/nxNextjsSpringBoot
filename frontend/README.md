# Frontend - Next.js 应用

这是一个集成在 Nx monorepo 中的 Next.js 前端应用，与 Spring Boot 后端集成。

## 📋 项目信息

- **框架**: Next.js 15.1
- **React**: 18.3
- **TypeScript**: 支持
- **端口**: 3000（开发模式）
- **Node.js**: 需要 >= 18.0.0（当前配置兼容 20.0.0）

## 🚀 快速开始

### 前置要求

1. **Node.js 20+**
2. **后端服务运行中**（端口 8080）

### 环境变量配置

复制环境变量示例文件：

```bash
cp .env.example .env.local
```

或者手动创建 `.env.local`：

```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

### 运行应用

```bash
# 开发模式
npx nx serve frontend

# 构建
npx nx build frontend

# 生产模式预览
npx nx start frontend
```

应用将在 `http://localhost:3000` 启动。

## 📡 API 集成

### API 客户端

项目包含统一的 API 客户端工具（`src/lib/api-client.ts`），用于与后端通信。

### 可用 API

- `getHello()` - 获取 Hello 消息
- `getHealth()` - 获取健康检查状态

### 使用示例

```typescript
import { getHello, getHealth } from '@/lib/api-client';

// 在组件中使用
const helloData = await getHello();
const healthData = await getHealth();
```

## 🎨 页面

- **首页** (`/`) - 欢迎页面
- **API 演示** (`/api-demo`) - 后端 API 集成演示页面

## 🔧 开发

### 项目结构

```
frontend/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── page.tsx      # 首页
│   │   ├── api-demo/     # API 演示页面
│   │   └── layout.tsx    # 根布局
│   └── lib/
│       └── api-client.ts # API 客户端工具
├── public/               # 静态资源
├── .env.local           # 环境变量（本地）
└── next.config.js       # Next.js 配置
```

### 添加新 API 调用

在 `src/lib/api-client.ts` 中添加新函数：

```typescript
export async function getNewEndpoint(): Promise<ApiResponse<YourType>> {
  return apiRequest<YourType>('/your-endpoint');
}
```

## 🔗 与后端集成

### CORS 配置

后端已配置 CORS，允许以下源：
- `http://localhost:3000` (Next.js)
- `http://localhost:4200` (Angular)
- `http://localhost:5173` (Vite)

### 后端 API 端点

- `GET /api/hello` - Hello 端点
- `GET /api/health` - 健康检查

## 📚 相关文档

- [Next.js 官方文档](https://nextjs.org/docs)
- [Nx Next.js 插件文档](https://nx.dev/nx-api/next)
- [后端 API 文档](../backend/README.md)
- [前后端集成指南](../../FRONTEND_INTEGRATION.md)

## 🐛 故障排除

### 问题：无法连接到后端 API

**解决方案**：
1. 确保后端服务正在运行：`npx nx serve backend`
2. 检查 `.env.local` 中的 `NEXT_PUBLIC_API_URL` 配置
3. 检查浏览器控制台的 CORS 错误

### 问题：环境变量不生效

**解决方案**：
- Next.js 中只有以 `NEXT_PUBLIC_` 开头的变量才会暴露给客户端
- 修改环境变量后需要重启开发服务器

