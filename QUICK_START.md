# 快速开始指南

## 一、Supabase 数据库设置（5分钟）

1. **创建项目**
   - 访问 https://supabase.com
   - 创建新项目，记录数据库密码

2. **运行数据库迁移**
   - SQL Editor > New query
   - 复制并执行 `sql/supabase-migration.sql` 文件内容

3. **获取 API 密钥**
   - Settings > API
   - 复制 Project URL 和 anon/public key

## 二、本地开发

1. **安装依赖**
   ```bash
   npm install
   ```

2. **配置环境变量**
   ```bash
   cp .env.example .env
   ```
   编辑 `.env` 文件，填入 Supabase 配置：
   ```
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

3. **启动开发服务器**
   ```bash
   npm run dev
   ```

## 三、部署到 Vercel

1. **访问 https://vercel.com**

2. **Add New Project > 选择仓库**

3. **Framework Preset: Vite**

4. **设置环境变量**：
   ```
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

5. **Deploy**

## 完成！

访问您的 Vercel 域名即可看到博客。

详细说明请参考 [DEPLOYMENT.md](./DEPLOYMENT.md)
