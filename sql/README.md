# SQL 文件说明

本目录包含所有数据库相关的 SQL 文件。

## 文件列表

### 1. `supabase-migration.sql`
数据库迁移文件，用于创建数据库表结构。

**用途：**
- 创建 `categories`（分类）表
- 创建 `tags`（标签）表
- 创建 `posts`（文章）表
- 创建 `post_tags`（文章标签关联）表
- 设置索引和触发器
- 配置 Row Level Security (RLS) 策略

**使用方法：**
1. 登录 Supabase 控制台
2. 进入 **SQL Editor**
3. 复制文件内容并执行

### 2. `sample-data.sql`
示例数据文件，用于插入测试数据。

**用途：**
- 插入示例分类和标签
- 插入示例文章（2020 年和 2019 年）
- 关联文章和标签

**使用方法：**
1. 确保已执行 `supabase-migration.sql`
2. 在 Supabase SQL Editor 中执行此文件
3. 执行后可在博客中看到示例文章

**数据内容：**
- 10 篇文章（2020 年 7 篇，2019 年 3 篇）
- 5 个分类
- 9 个标签

详细说明请参考 [README_SAMPLE_DATA.md](./README_SAMPLE_DATA.md)

## 执行顺序

1. 首先执行 `supabase-migration.sql` 创建表结构
2. 然后执行 `sample-data.sql` 插入示例数据（可选）

## 注意事项

- 所有 SQL 文件都使用了 `ON CONFLICT DO NOTHING`，可以安全地重复执行
- 如果数据已存在，不会重复插入
- 建议在生产环境使用前先备份数据

