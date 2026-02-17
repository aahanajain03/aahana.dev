'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Post {
  slug: string
  title: string
  date: string
  excerpt: string
  tags: string[]
}

export default function Blog() {
  const [hoveredPost, setHoveredPost] = useState<number | null>(null)
  const [posts, setPosts] = useState<Post[]>([])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>

      {/* Header */}
      <section style={{ paddingTop: '2rem' }}>
        <div style={{ marginBottom: '1rem' }}>
          <span style={{
            color: 'rgba(0, 212, 255, 0.8)',
            fontSize: '0.95rem',
            letterSpacing: '2px',
            fontWeight: '500',
          }}>
            ✦ THOUGHTS & LOGS
          </span>
        </div>
        <h1 style={{
          fontSize: 'clamp(2.5rem, 8vw, 4rem)',
          fontFamily: "'Space Mono', monospace",
          fontWeight: '700',
          background: 'linear-gradient(135deg, #00d4ff 0%, #00ffc8 50%, #4d7cfe 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '1rem',
          lineHeight: '1.2',
        }}>
          Blog
        </h1>
        <p style={{ color: '#b8c5db', fontSize: '1.1rem', lineHeight: '1.8', maxWidth: '600px' }}>
          Dev logs, ML deep dives, and whatever else is on my mind. 
          Following along as I build the Autism Communication Assistant.
        </p>
      </section>

      <div className="accent-line" />

      {/* First post hardcoded since we know it exists */}
      <section>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Example post card */}
          <Link href="/blog/why-autism-communication-assistant" style={{ textDecoration: 'none' }}>
            <div
              onMouseEnter={() => setHoveredPost(0)}
              onMouseLeave={() => setHoveredPost(null)}
              style={{
                background: 'rgba(13, 27, 42, 0.6)',
                backdropFilter: 'blur(10px)',
                border: hoveredPost === 0 ? '1px solid rgba(0, 212, 255, 0.4)' : '1px solid rgba(0, 212, 255, 0.12)',
                borderLeft: '3px solid #00d4ff',
                borderRadius: '16px',
                padding: '2rem',
                transition: 'all 0.4s ease',
                transform: hoveredPost === 0 ? 'translateX(8px)' : 'translateX(0)',
                boxShadow: hoveredPost === 0 ? '0 8px 32px rgba(0, 212, 255, 0.1)' : 'none',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {['ML', 'Social Impact', 'Project Updates'].map((tag, i) => (
                    <span key={i} style={{
                      background: 'rgba(0, 212, 255, 0.1)',
                      border: '1px solid rgba(0, 212, 255, 0.25)',
                      color: '#00d4ff',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '20px',
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      letterSpacing: '0.5px',
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
                <span style={{
                  color: 'rgba(184, 197, 219, 0.6)',
                  fontSize: '0.8rem',
                  fontFamily: "'Space Mono', monospace",
                }}>
                  Feb 17, 2026
                </span>
              </div>

              <h2 style={{
                fontSize: '1.4rem',
                fontWeight: '700',
                color: '#e0e7ff',
                fontFamily: "'Space Mono', monospace",
                marginBottom: '0.75rem',
                lineHeight: '1.4',
              }}>
                Why I'm Building an Autism Communication Assistant
              </h2>

              <p style={{ color: '#b8c5db', lineHeight: '1.7', fontSize: '0.95rem', marginBottom: '1.25rem' }}>
                After researching autism funding disparities at UBC and neural networks at UC Berkeley, 
                I kept coming back to one question: what can I actually build that helps? Here's what I'm working on.
              </p>

              <span style={{
                color: '#00d4ff',
                fontWeight: '600',
                fontSize: '0.9rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
                transition: 'all 0.3s ease',
                transform: hoveredPost === 0 ? 'translateX(4px)' : 'translateX(0)',
              }}>
                Read more →
              </span>
            </div>
          </Link>

        </div>
      </section>

      <div className="accent-line" />

      {/* Coming Soon */}
      <section style={{
        background: 'rgba(0, 212, 255, 0.03)',
        border: '1px dashed rgba(0, 212, 255, 0.2)',
        borderRadius: '16px',
        padding: '3rem 2rem',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🌊</div>
        <h3 style={{
          fontFamily: "'Space Mono', monospace",
          color: '#e0e7ff',
          fontSize: '1.2rem',
          marginBottom: '0.75rem',
        }}>
          More posts incoming
        </h3>
        <p style={{ color: '#b8c5db', fontSize: '0.95rem', lineHeight: '1.7', maxWidth: '400px', margin: '0 auto' }}>
          I'll be documenting the Autism Communication Assistant build here — 
          technical deep dives, failures, lessons learned.
        </p>
      </section>

    </div>
  )
}