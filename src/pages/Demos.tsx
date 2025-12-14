import { useState } from 'react'
import './Demos.css'

interface Demo {
  id: number
  title: string
  description: string
  url: string
  tags: string[]
  thumbnail?: string
}

const Demos = () => {
  // 示例数据，你可以后续从 Supabase 或其他数据源获取
  const [demos] = useState<Demo[]>([
    // 这里可以添加你的 demo 项目
    // {
    //   id: 1,
    //   title: '示例 Demo',
    //   description: '这是一个示例 demo 的描述',
    //   url: 'https://example.com',
    //   tags: ['React', 'TypeScript'],
    // },
  ])

  return (
    <div className="container">
      <div className="demos-page">
        <h1 className="page-title">Demos</h1>
        <p className="page-subtitle">这里展示我的各种前端 demo 项目</p>
        
        {demos.length === 0 ? (
          <div className="demos-empty">
            <p>暂无 demo 项目</p>
            <p className="demos-empty-hint">后续会在这里添加各种前端 demo</p>
          </div>
        ) : (
          <div className="demos-grid">
            {demos.map((demo) => (
              <a
                key={demo.id}
                href={demo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="demo-card"
              >
                {demo.thumbnail && (
                  <div className="demo-thumbnail">
                    <img src={demo.thumbnail} alt={demo.title} />
                  </div>
                )}
                <div className="demo-content">
                  <h3 className="demo-title">{demo.title}</h3>
                  <p className="demo-description">{demo.description}</p>
                  <div className="demo-tags">
                    {demo.tags.map((tag, index) => (
                      <span key={index} className="demo-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Demos

