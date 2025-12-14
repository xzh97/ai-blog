import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getCategories } from '../api/categories'
import { getPosts } from '../api/posts'
import { Category, Post } from '../types'
import './Categories.css'

const Categories = () => {
  const [categories, setCategories] = useState<Category[]>([])
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [searchParams] = useSearchParams()
  const categoryName = searchParams.get('name')

  useEffect(() => {
    fetchCategories()
    if (categoryName) {
      fetchPostsByCategory()
    }
  }, [categoryName])

  const fetchCategories = async () => {
    try {
      const data = await getCategories()
      setCategories(data)
    } catch (error) {
      console.error('Failed to fetch categories:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchPostsByCategory = async () => {
    if (!categoryName) return
    try {
      const data = await getPosts({ category: categoryName })
      setPosts(data)
    } catch (error) {
      console.error('Failed to fetch posts:', error)
    }
  }

  if (loading) {
    return <div className="container">加载中...</div>
  }

  return (
    <div className="container">
      <div className="categories-page">
        <h1 className="page-title">Categories</h1>
        {categoryName ? (
          <div>
            <p className="page-subtitle">分类: {categoryName}</p>
            <div className="posts-list">
              {posts.length === 0 ? (
                <p>该分类下暂无文章</p>
              ) : (
                posts.map((post) => (
                  <article key={post.id} className="post-card">
                    <h2 className="post-title">
                      <Link to={`/posts/${post.id}`}>{post.title}</Link>
                    </h2>
                    <div className="post-meta">
                      <span className="post-date">{new Date(post.createdAt).toLocaleDateString('zh-CN')}</span>
                    </div>
                    <p className="post-excerpt">{post.excerpt || post.content?.substring(0, 150)}...</p>
                    <Link to={`/posts/${post.id}`} className="post-read-more">
                      阅读更多 →
                    </Link>
                  </article>
                ))
              )}
            </div>
          </div>
        ) : (
          <div className="categories-list">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/categories?name=${category.name}`}
                className="category-card"
              >
                <h3 className="category-name">{category.name}</h3>
                <p className="category-count">{category.postCount || 0} 篇文章</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Categories

