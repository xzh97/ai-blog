import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getPostById } from '../api/posts'
import { Post } from '../types'
import './PostDetail.css'

const PostDetail = () => {
  const { id } = useParams<{ id: string }>()
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) {
      fetchPost()
    }
  }, [id])

  const fetchPost = async () => {
    if (!id) return
    try {
      const data = await getPostById(id)
      setPost(data)
    } catch (error) {
      console.error('Failed to fetch post:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="container">加载中...</div>
  }

  if (!post) {
    return <div className="container">文章不存在</div>
  }

  return (
    <div className="container">
      <article className="post-detail">
        <h1 className="post-detail-title">{post.title}</h1>
        <div className="post-detail-meta">
          <span className="post-date">{new Date(post.createdAt).toLocaleDateString('zh-CN')}</span>
          {post.category && (
            <Link to={`/categories?name=${post.category.name}`} className="post-category">
              {post.category.name}
            </Link>
          )}
          {post.tags && post.tags.length > 0 && (
            <div className="post-tags">
              {post.tags.map((tag) => (
                <Link key={tag.id} to={`/tags?name=${tag.name}`} className="post-tag">
                  {tag.name}
                </Link>
              ))}
            </div>
          )}
        </div>
        <div className="post-content" dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>
    </div>
  )
}

export default PostDetail

