import { useEffect, useState, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getPostsWithPagination } from '../api/posts'
import { Post } from '../types'
import './Posts.css'

interface GroupedPosts {
  year: number
  posts: Post[]
}

const Posts = () => {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [totalPages, setTotalPages] = useState(1)
  const [currentPage, setCurrentPage] = useState(1)
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category')
  const page = parseInt(searchParams.get('page') || '1', 10)

  useEffect(() => {
    setCurrentPage(page)
    fetchPosts(page)
  }, [page, category])

  const fetchPosts = async (pageNum: number) => {
    try {
      setLoading(true)
      const params: any = { page: pageNum, pageSize: 10 }
      if (category) {
        params.category = category
      }
      const response = await getPostsWithPagination(params)
      setPosts(response.posts)
      setTotalPages(response.totalPages)
    } catch (error) {
      console.error('Failed to fetch posts:', error)
    } finally {
      setLoading(false)
    }
  }

  // 按年份分组
  const groupedPosts = useMemo(() => {
    const groups: GroupedPosts[] = []
    const yearMap = new Map<number, Post[]>()

    posts.forEach((post) => {
      const year = new Date(post.createdAt).getFullYear()
      if (!yearMap.has(year)) {
        yearMap.set(year, [])
      }
      yearMap.get(year)!.push(post)
    })

    // 按年份降序排序
    const sortedYears = Array.from(yearMap.keys()).sort((a, b) => b - a)
    
    sortedYears.forEach((year) => {
      groups.push({
        year,
        posts: yearMap.get(year)!.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        ),
      })
    })

    return groups
  }, [posts])

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return
    const newSearchParams = new URLSearchParams(searchParams)
    newSearchParams.set('page', String(newPage))
    setSearchParams(newSearchParams)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // 生成分页按钮数组
  const getPaginationButtons = () => {
    const buttons: (number | string)[] = []
    const maxButtons = 7 // 最多显示7个按钮（包括省略号）

    if (totalPages <= maxButtons) {
      // 如果总页数少于等于7，显示所有页码
      for (let i = 1; i <= totalPages; i++) {
        buttons.push(i)
      }
    } else {
      // 总页数大于7，需要显示省略号
      if (currentPage <= 3) {
        // 当前页在前3页
        for (let i = 1; i <= 4; i++) {
          buttons.push(i)
        }
        buttons.push('ellipsis')
        buttons.push(totalPages)
      } else if (currentPage >= totalPages - 2) {
        // 当前页在后3页
        buttons.push(1)
        buttons.push('ellipsis')
        for (let i = totalPages - 3; i <= totalPages; i++) {
          buttons.push(i)
        }
      } else {
        // 当前页在中间
        buttons.push(1)
        buttons.push('ellipsis')
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          buttons.push(i)
        }
        buttons.push('ellipsis')
        buttons.push(totalPages)
      }
    }

    return buttons
  }

  if (loading) {
    return <div className="container">加载中...</div>
  }

  return (
    <div className="container">
      <div className="posts-page">
        {category && <p className="page-subtitle">分类: {category}</p>}
        
        {posts.length === 0 ? (
          <p className="posts-empty">暂无文章</p>
        ) : (
          <>
            <div className="posts-archive">
              {groupedPosts.map((group) => (
                <div key={group.year} className="posts-year-group">
                  <h2 className="year-title">{group.year}</h2>
                  <ul className="posts-year-list">
                    {group.posts.map((post) => (
                      <li key={post.id} className="post-item">
                        <Link to={`/posts/${post.id}`} className="post-link">
                          <span className="post-link-title">{post.title}</span>
                          <span className="post-link-date">
                            {new Date(post.createdAt).toLocaleDateString('en-US', {
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                <button
                  className="pagination-btn pagination-btn-nav"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  aria-label="上一页"
                >
                  ←
                </button>
                
                {getPaginationButtons().map((item, index) => {
                  if (item === 'ellipsis') {
                    return (
                      <span key={`ellipsis-${index}`} className="pagination-ellipsis">
                        ...
                      </span>
                    )
                  }
                  const pageNum = item as number
                  return (
                    <button
                      key={pageNum}
                      className={`pagination-btn ${currentPage === pageNum ? 'active' : ''}`}
                      onClick={() => handlePageChange(pageNum)}
                      aria-label={`第 ${pageNum} 页`}
                    >
                      {pageNum}
                    </button>
                  )
                })}
                
                <button
                  className="pagination-btn pagination-btn-nav"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  aria-label="下一页"
                >
                  →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Posts
