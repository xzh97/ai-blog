import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getTags } from '../api/tags'
import { getPosts } from '../api/posts'
import { Tag, Post } from '../types'
import './Tags.css'

const Tags = () => {
  const [tags, setTags] = useState<Tag[]>([])
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [searchParams] = useSearchParams()
  const tagName = searchParams.get('name')

  useEffect(() => {
    fetchTags()
    if (tagName) {
      fetchPostsByTag()
    }
  }, [tagName])

  const fetchTags = async () => {
    try {
      const data = await getTags()
      setTags(data)
    } catch (error) {
      console.error('Failed to fetch tags:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchPostsByTag = async () => {
    if (!tagName) return
    try {
      const data = await getPosts({ tag: tagName })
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
      <div className="tags-page">
        <h1 className="page-title">Tags</h1>
        {tagName ? (
          <div>
            <p className="page-subtitle">标签: {tagName}</p>
            <div className="posts-list">
              {posts.length === 0 ? (
                <p>该标签下暂无文章</p>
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
          <div className="tags-list">
            {tags.map((tag) => (
              <Link
                key={tag.id}
                to={`/tags?name=${tag.name}`}
                className="tag-item"
              >
                <span className="tag-name">{tag.name}</span>
                <span className="tag-count">{tag.postCount || 0}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Tags

