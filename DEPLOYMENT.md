# 部署指南

本指南将帮助您将前端部署到 Vercel，使用 Supabase 作为数据库。

## 前置要求

- GitHub 账号
- Vercel 账号
- Supabase 账号
- Node.js 和 npm 已安装

## 第一部分：Supabase 数据库设置

### 1. 创建 Supabase 项目

1. 访问 [Supabase](https://supabase.com) 并登录
2. 点击 "New Project"
3. 填写项目信息：
   - 项目名称：`ai-blog`
   - 数据库密码：设置一个强密码（请妥善保存）
   - 区域：选择离您最近的区域
4. 等待项目创建完成（约 2 分钟）

### 2. 运行数据库迁移

1. 在 Supabase 控制台，进入 **SQL Editor**
2. 点击 **New query**
3. 复制 `sql/supabase-migration.sql` 文件内容并执行

或者直接复制以下 SQL：

```sql
-- 分类表
CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_categories_name ON categories(name);

-- 标签表
CREATE TABLE IF NOT EXISTS tags (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tags_name ON tags(name);

-- 文章表
CREATE TABLE IF NOT EXISTS posts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT,
  category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_posts_category_id ON posts(category_id);
CREATE INDEX IF NOT EXISTS idx_posts_created_at ON posts(created_at);

-- 文章标签关联表
CREATE TABLE IF NOT EXISTS post_tags (
  post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  tag_id INTEGER NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);

CREATE INDEX IF NOT EXISTS idx_post_tags_post_id ON post_tags(post_id);
CREATE INDEX IF NOT EXISTS idx_post_tags_tag_id ON post_tags(tag_id);

-- 创建更新时间触发器函数
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- 为表添加更新时间触发器
CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_tags_updated_at BEFORE UPDATE ON tags
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_posts_updated_at BEFORE UPDATE ON posts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 启用 Row Level Security (RLS) - 允许公开读取
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_tags ENABLE ROW LEVEL SECURITY;

-- 创建策略：允许所有人读取
CREATE POLICY "Allow public read access" ON posts FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON categories FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON tags FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON post_tags FOR SELECT USING (true);
```

### 3. 获取 API 密钥

1. 在 Supabase 控制台，进入 **Settings** > **API**
2. 复制以下信息：
   - **Project URL** (例如: `https://xxxxx.supabase.co`)
   - **anon/public key** (在 Project API keys 部分)

### 4. 插入示例数据（可选）

在 Supabase SQL Editor 中执行 `sql/sample-data.sql` 文件内容，或直接复制以下 SQL：

```sql
-- 插入示例分类
INSERT INTO categories (name) VALUES 
  ('技术'),
  ('生活'),
  ('随笔')
ON CONFLICT (name) DO NOTHING;

-- 插入示例标签
INSERT INTO tags (name) VALUES 
  ('React'),
  ('TypeScript'),
  ('Supabase'),
  ('PostgreSQL')
ON CONFLICT (name) DO NOTHING;
```

## 第二部分：前端部署到 Vercel

### 1. 准备代码

确保代码已推送到 GitHub 仓库。

### 2. 部署到 Vercel

1. **访问 [Vercel](https://vercel.com) 并登录**

2. **导入项目**
   - 点击 "Add New..." > "Project"
   - 选择您的 GitHub 仓库

3. **配置项目**
   - Framework Preset: 选择 "Vite"
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **设置环境变量**
   在 "Environment Variables" 中添加：
   ```
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```
   将 `your-project-ref` 和 `your-anon-key` 替换为您实际的 Supabase 值。

5. **部署**
   - 点击 "Deploy"
   - 等待构建完成
   - 复制生成的域名（如：`your-app.vercel.app`）

## 第三部分：验证部署

### 1. 测试前端

访问您的 Vercel 域名，检查：
- 页面是否正常加载
- 导航是否正常工作
- 数据是否从 Supabase 正确加载

### 2. 检查 Supabase 连接

在浏览器开发者工具中检查：
- 网络请求是否成功
- 是否有 CORS 错误
- Supabase API 调用是否正常

## 常见问题

### 1. CORS 错误

Supabase 默认允许所有来源的请求，如果遇到 CORS 错误：
- 检查 Supabase 项目设置中的 API 配置
- 确保使用了正确的 anon key

### 2. RLS (Row Level Security) 错误

如果遇到权限错误：
- 确保已创建了允许公开读取的策略（见数据库迁移 SQL）
- 在 Supabase 控制台检查 RLS 策略

### 3. 环境变量未生效

- Vercel：确保环境变量名称以 `VITE_` 开头
- 重新部署服务以使环境变量生效

## 更新部署

### 更新前端

代码推送到 GitHub 后，Vercel 会自动重新部署。

### 更新数据库结构

1. 在 Supabase SQL Editor 中执行新的 SQL
2. 或使用 Supabase CLI：`supabase db push`

## 生产环境建议

1. **数据库备份**：在 Supabase 中启用自动备份
2. **环境变量安全**：不要在代码中硬编码敏感信息
3. **HTTPS**：确保所有服务都使用 HTTPS
4. **监控**：设置错误监控和日志收集
5. **性能优化**：启用 CDN、数据库索引优化等

## 支持

如遇到问题，请检查：
- Vercel 部署日志
- 浏览器控制台错误
- Supabase 项目日志

祝部署顺利！🎉
