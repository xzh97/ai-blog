import { useState, useEffect, ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Layout.css'

interface LayoutProps {
  children: ReactNode
}

interface NavItem {
  path: string
  label: string
}

const Layout = ({ children }: LayoutProps) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(() => {
    // 检查 localStorage 或系统偏好
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('darkMode')
      if (saved !== null) {
        return saved === 'true'
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    return false
  })
  const location = useLocation()

  useEffect(() => {
    // 应用初始主题
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [])

  const navItems: NavItem[] = [
    { path: '/posts', label: 'Posts' },
    { path: '/categories', label: 'Categories' },
    { path: '/tags', label: 'Tags' },
    { path: '/demos', label: 'Demos' },
    { path: '/about', label: 'About' },
  ]

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)
    localStorage.setItem('darkMode', String(newDarkMode))
    if (newDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  return (
    <div className="layout">
      <header className="header">
        <div className="container">
          <div className="header-content">
            <Link to="/" className="logo">
              xzh97's Blog
            </Link>
            <div className="header-right">
              <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`nav-link ${
                      location.pathname === item.path || 
                      (item.path !== '/' && location.pathname.startsWith(item.path))
                        ? 'active' 
                        : ''
                    }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <button 
                className="theme-toggle" 
                onClick={toggleDarkMode}
                aria-label="Toggle theme"
              >
                <span className={`toggle-slider ${darkMode ? 'dark' : ''}`}></span>
              </button>
              <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
                ☰
              </button>
            </div>
          </div>
        </div>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">
        <div className="container">
          <p className="copyright">
            © xzh | Powered by Hexo & Chic
          </p>
        </div>
      </footer>
    </div>
  )
}

export default Layout
