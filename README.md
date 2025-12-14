# AI Blog - 基于 Supabase 的博客系统

基于 React + Supabase 的现代化博客系统，参考 Hexo Chic 主题设计。

## 技术栈

### 前端
- React 18
- React Router 6
- Vite
- TypeScript
- Supabase Client

### 数据库
- Supabase (PostgreSQL)

## 项目结构

```
ai-blog/
├── src/
│   ├── components/    # 组件
│   ├── pages/         # 页面
│   ├── api/           # Supabase API 调用
│   ├── lib/           # Supabase 客户端配置
│   ├── types/         # TypeScript 类型定义
│   └── ...
├── package.json
├── vite.config.ts
└── ...
```

## 快速开始

### 环境要求
- Node.js >= 16
- Supabase 账号

### Supabase 设置

1. **创建 Supabase 项目**
   - 访问 [Supabase](https://supabase.com) 并登录
   - 创建新项目
   - 等待项目创建完成

2. **运行数据库迁移**
   - 在 Supabase 控制台，进入 **SQL Editor**
   - 点击 **New query**
   - 复制并执行 `sql/supabase-migration.sql` 文件内容

3. **获取 API 密钥**
   - 在 Supabase 控制台，进入 **Settings** > **API**
   - 复制以下信息：
     - Project URL (例如: `https://xxxxx.supabase.co`)
     - anon/public key

### 安装依赖

```bash
npm install
```

### 配置环境变量

1. 复制环境变量示例文件：
```bash
cp .env.example .env
```

2. 编辑 `.env` 文件，填入你的 Supabase 配置：
```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 运行项目

```bash
npm run dev
```

服务运行在 http://localhost:3000

## 功能特性

- ✅ 文章列表和详情
- ✅ 分类管理
- ✅ 标签管理
- ✅ 响应式设计
- ✅ 简洁优雅的 UI 设计
- ✅ 完整的 TypeScript 支持
- ✅ 直接使用 Supabase，无需后端服务器

## 开发

### 开发模式
```bash
npm run dev
```

### 构建
```bash
npm run build
```

## 部署

详细的部署指南请参考 [DEPLOYMENT.md](./DEPLOYMENT.md)

### 快速部署

1. **Supabase 数据库设置**
   - 创建 Supabase 项目
   - 运行数据库迁移（执行 `sql/supabase-migration.sql`）
   - 获取 API 密钥

2. **前端部署到 Vercel**
   - 连接 GitHub 仓库
   - 设置环境变量 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`
   - 部署

## 数据管理

### 在 Supabase 中管理数据

1. **添加文章**
   - 在 Supabase 控制台，进入 **Table Editor** > **posts**
   - 点击 "Insert" 添加新文章

2. **添加分类和标签**
   - 在 **Table Editor** 中分别管理 `categories` 和 `tags` 表

3. **关联文章和标签**
   - 在 `post_tags` 表中添加关联记录

## License

MIT
