-- 示例数据脚本
-- 在 Supabase SQL Editor 中执行此文件来插入测试数据

-- 插入分类
INSERT INTO categories (name) VALUES 
  ('技术'),
  ('生活'),
  ('随笔'),
  ('前端'),
  ('后端')
ON CONFLICT (name) DO NOTHING;

-- 插入标签
INSERT INTO tags (name) VALUES 
  ('React'),
  ('TypeScript'),
  ('Webpack'),
  ('Vue'),
  ('HTTP'),
  ('CSS'),
  ('信息安全'),
  ('组件设计'),
  ('Hexo')
ON CONFLICT (name) DO NOTHING;

-- 插入 2020 年的文章
INSERT INTO posts (title, content, excerpt, category_id, created_at, updated_at) VALUES
  ('【Webpack】项目优化', 
   '<h2>Webpack 项目优化实践</h2><p>本文介绍如何优化 Webpack 项目的构建速度和打包体积...</p>',
   '本文介绍如何优化 Webpack 项目的构建速度和打包体积，包括代码分割、懒加载等优化策略。',
   (SELECT id FROM categories WHERE name = '前端'),
   '2020-12-03 10:00:00',
   '2020-12-03 10:00:00'
  ),
  ('【Webpack】基础配置', 
   '<h2>Webpack 基础配置指南</h2><p>从零开始学习 Webpack 的基础配置...</p>',
   '从零开始学习 Webpack 的基础配置，包括入口、输出、加载器等核心概念。',
   (SELECT id FROM categories WHERE name = '前端'),
   '2020-11-20 14:30:00',
   '2020-11-20 14:30:00'
  ),
  ('信息安全学习', 
   '<h2>信息安全基础知识</h2><p>学习信息安全的基本概念和防护措施...</p>',
   '学习信息安全的基本概念和防护措施，包括加密、认证、授权等核心内容。',
   (SELECT id FROM categories WHERE name = '技术'),
   '2020-08-23 09:15:00',
   '2020-08-23 09:15:00'
  ),
  ('HTTP协议学习(一)', 
   '<h2>HTTP 协议基础</h2><p>深入了解 HTTP 协议的工作原理...</p>',
   '深入了解 HTTP 协议的工作原理，包括请求方法、状态码、头部信息等。',
   (SELECT id FROM categories WHERE name = '技术'),
   '2020-08-01 16:20:00',
   '2020-08-01 16:20:00'
  ),
  ('组件设计思考-Custom Transfer', 
   '<h2>自定义 Transfer 组件设计</h2><p>探讨如何设计一个可复用的 Transfer 组件...</p>',
   '探讨如何设计一个可复用的 Transfer 组件，包括数据结构、交互设计等思考。',
   (SELECT id FROM categories WHERE name = '前端'),
   '2020-07-22 11:45:00',
   '2020-07-22 11:45:00'
  ),
  ('Vue源码学习(一):响应式-1', 
   '<h2>Vue 响应式系统原理</h2><p>深入学习 Vue 的响应式系统实现原理...</p>',
   '深入学习 Vue 的响应式系统实现原理，包括依赖收集、派发更新等核心机制。',
   (SELECT id FROM categories WHERE name = '前端'),
   '2020-05-12 13:30:00',
   '2020-05-12 13:30:00'
  ),
  ('从输入URL到页面展示的过程', 
   '<h2>浏览器渲染流程</h2><p>详细解析从输入 URL 到页面展示的完整过程...</p>',
   '详细解析从输入 URL 到页面展示的完整过程，包括 DNS 解析、TCP 连接、HTTP 请求等步骤。',
   (SELECT id FROM categories WHERE name = '技术'),
   '2020-01-15 10:00:00',
   '2020-01-15 10:00:00'
  )
ON CONFLICT DO NOTHING;

-- 插入 2019 年的文章
INSERT INTO posts (title, content, excerpt, category_id, created_at, updated_at) VALUES
  ('hexo添加gitalk作为博客评论系统', 
   '<h2>Hexo 集成 Gitalk</h2><p>为 Hexo 博客添加 Gitalk 评论系统...</p>',
   '为 Hexo 博客添加 Gitalk 评论系统，实现基于 GitHub Issues 的评论功能。',
   (SELECT id FROM categories WHERE name = '技术'),
   '2019-12-18 15:00:00',
   '2019-12-18 15:00:00'
  ),
  ('BFC总结', 
   '<h2>BFC 布局详解</h2><p>深入理解 CSS 中的 BFC（块级格式化上下文）...</p>',
   '深入理解 CSS 中的 BFC（块级格式化上下文），包括触发条件、应用场景等。',
   (SELECT id FROM categories WHERE name = '前端'),
   '2019-12-16 11:20:00',
   '2019-12-16 11:20:00'
  ),
  ('CSS总结', 
   '<h2>CSS 核心知识点总结</h2><p>总结 CSS 的核心知识点和常用技巧...</p>',
   '总结 CSS 的核心知识点和常用技巧，包括选择器、布局、动画等内容。',
   (SELECT id FROM categories WHERE name = '前端'),
   '2019-12-15 09:30:00',
   '2019-12-15 09:30:00'
  )
ON CONFLICT DO NOTHING;

-- 关联文章和标签
-- Webpack 相关文章
INSERT INTO post_tags (post_id, tag_id)
SELECT p.id, t.id
FROM posts p, tags t
WHERE p.title = '【Webpack】项目优化' AND t.name = 'Webpack'
ON CONFLICT DO NOTHING;

INSERT INTO post_tags (post_id, tag_id)
SELECT p.id, t.id
FROM posts p, tags t
WHERE p.title = '【Webpack】基础配置' AND t.name = 'Webpack'
ON CONFLICT DO NOTHING;

-- Vue 相关文章
INSERT INTO post_tags (post_id, tag_id)
SELECT p.id, t.id
FROM posts p, tags t
WHERE p.title = 'Vue源码学习(一):响应式-1' AND t.name = 'Vue'
ON CONFLICT DO NOTHING;

-- HTTP 相关文章
INSERT INTO post_tags (post_id, tag_id)
SELECT p.id, t.id
FROM posts p, tags t
WHERE p.title = 'HTTP协议学习(一)' AND t.name = 'HTTP'
ON CONFLICT DO NOTHING;

-- 信息安全相关文章
INSERT INTO post_tags (post_id, tag_id)
SELECT p.id, t.id
FROM posts p, tags t
WHERE p.title = '信息安全学习' AND t.name = '信息安全'
ON CONFLICT DO NOTHING;

-- 组件设计相关文章
INSERT INTO post_tags (post_id, tag_id)
SELECT p.id, t.id
FROM posts p, tags t
WHERE p.title = '组件设计思考-Custom Transfer' AND t.name = '组件设计'
ON CONFLICT DO NOTHING;

-- CSS 相关文章
INSERT INTO post_tags (post_id, tag_id)
SELECT p.id, t.id
FROM posts p, tags t
WHERE p.title IN ('BFC总结', 'CSS总结') AND t.name = 'CSS'
ON CONFLICT DO NOTHING;

-- Hexo 相关文章
INSERT INTO post_tags (post_id, tag_id)
SELECT p.id, t.id
FROM posts p, tags t
WHERE p.title = 'hexo添加gitalk作为博客评论系统' AND t.name = 'Hexo'
ON CONFLICT DO NOTHING;

-- 为 URL 文章添加 HTTP 标签
INSERT INTO post_tags (post_id, tag_id)
SELECT p.id, t.id
FROM posts p, tags t
WHERE p.title = '从输入URL到页面展示的过程' AND t.name = 'HTTP'
ON CONFLICT DO NOTHING;
