# Node.js 版本要求

## ⚠️ 重要提示

当前项目使用的 Node.js 版本是 **20.0.0**，但某些依赖包需要更高版本：

### 版本要求

- **Next.js 15**: 需要 Node.js >= 18.0.0 ✅ (当前版本满足)
- **Next.js 16**: 需要 Node.js >= 20.9.0 ❌ (当前版本不满足)
- **TypeScript ESLint**: 需要 Node.js >= 18.18.0 或 >= 20.9.0 ❌
- **Vite 7**: 需要 Node.js >= 20.19.0 ❌

### 解决方案

#### 方案 1: 升级 Node.js（推荐）

升级到 Node.js 20.9.0 或更高版本：

**Windows (使用 Chocolatey)**
```bash
choco upgrade nodejs --version=20.9.0
```

**Windows (使用 nvm-windows)**
```bash
nvm install 20.9.0
nvm use 20.9.0
```

**macOS (使用 Homebrew)**
```bash
brew upgrade node@20
```

**Linux (使用 nvm)**
```bash
nvm install 20.9.0
nvm use 20.9.0
```

#### 方案 2: 使用当前版本（已配置）

项目已配置为使用 Next.js 15，兼容 Node.js 20.0.0：

- ✅ Next.js 15.1.0
- ✅ React 18.3.1
- ✅ 兼容 Node.js 20.0.0

### 验证 Node.js 版本

```bash
node -v
```

应该显示 `v20.9.0` 或更高版本。

### 升级后的好处

升级到 Node.js 20.9.0+ 后，可以：
- 使用 Next.js 16（最新版本）
- 使用 React 19（最新版本）
- 使用最新的 TypeScript ESLint
- 使用 Vite 7（最新版本）

### 当前配置

为了兼容 Node.js 20.0.0，项目已配置：
- Next.js 15.1.0（而不是 16）
- React 18.3.1（而不是 19）

这些版本仍然功能完整，只是不是最新版本。

