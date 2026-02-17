import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Aahana Jain',
  description: 'CS student, ML engineer, builder',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        {/* Animated background */}
        <div className="ocean-bg">
          <div className="wave wave1"></div>
          <div className="wave wave2"></div>
          <div className="wave wave3"></div>
        </div>
        
        {/* Floating particles */}
        <div className="particles">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="particle" style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 10}s`
            }}></div>
          ))}
        </div>

        {/* Navigation */}
        <nav className="nav">
          <div className="nav-container">
            <Link href="/" className="nav-logo">
              <span className="logo-text">AAHANA</span>
              <span className="logo-subtitle">JAIN</span>
            </Link>
            <div className="nav-links">
              <Link href="/about" className="nav-link">
                <span className="link-text">About</span>
                <span className="link-glow"></span>
              </Link>
              <Link href="/projects" className="nav-link">
                <span className="link-text">Projects</span>
                <span className="link-glow"></span>
              </Link>
              <Link href="/blog" className="nav-link">
                <span className="link-text">Blog</span>
                <span className="link-glow"></span>
              </Link>
            </div>
          </div>
        </nav>

        <main className="main-content">
          {children}
        </main>

        <footer className="footer">
          <div className="footer-container">
            <div className="footer-links">
              <a href="https://github.com/aahana" target="_blank" rel="noopener noreferrer" className="footer-link">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/aahana-j-1975b2295/" target="_blank" rel="noopener noreferrer" className="footer-link">
                LinkedIn
              </a>
              <a href="mailto:aahanajaindev@gmail.com" className="footer-link">
                Email
              </a>
            </div>
            <p className="footer-text">© 2026 Aahana Jain • Built with curiosity</p>
          </div>
        </footer>
      </body>
    </html>
  )
}