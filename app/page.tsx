'use client'

import { useState } from 'react'

export default function Home() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const [hoveredJourney, setHoveredJourney] = useState(false)
  const [hoveredLogs, setHoveredLogs] = useState(false)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>

      {/* Hero Section */}
      <section style={{ paddingTop: '2rem' }}>
        <div style={{ marginBottom: '1rem' }}>
          <span style={{
            color: 'rgba(0, 212, 255, 0.8)',
            fontSize: '0.95rem',
            letterSpacing: '2px',
            fontWeight: '500',
          }}>
            ✦ WELCOME TO THE DEEP
          </span>
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 8vw, 5rem)',
          fontFamily: "'Space Mono', monospace",
          fontWeight: '700',
          background: 'linear-gradient(135deg, #00d4ff 0%, #00ffc8 50%, #4d7cfe 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '1rem',
          lineHeight: '1.2',
        }}>
          Hi, I'm Aahana
        </h1>

        <p style={{
          fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
          color: '#b8c5db',
          marginBottom: '2rem',
          maxWidth: '700px',
          lineHeight: '1.8',
        }}>
          CS student diving deep into{' '}
          <span style={{ color: '#00d4ff', fontWeight: '600' }}>machine learning</span>
          {' '}and building tools that make waves in healthcare and education.
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="/about" className="glow-button">
            <span>Dive Deeper</span>
          </a>
          <a
            href="/blog"
            style={{
              background: hoveredLogs ? 'rgba(0, 212, 255, 0.05)' : 'transparent',
              border: hoveredLogs ? '1px solid #00d4ff' : '1px solid rgba(0, 212, 255, 0.3)',
              color: hoveredLogs ? '#00d4ff' : '#b8c5db',
              padding: '1rem 2rem',
              borderRadius: '8px',
              fontWeight: '600',
              textDecoration: 'none',
              display: 'inline-block',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={() => setHoveredLogs(true)}
            onMouseLeave={() => setHoveredLogs(false)}
          >
            Read My Logs
          </a>
        </div>
      </section>

      <div className="accent-line" />

      {/* Recent Expeditions */}
      <section>
        <h2 style={{
          fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
          fontFamily: "'Space Mono', monospace",
          fontWeight: '600',
          marginBottom: '2rem',
          color: '#e0e7ff',
          letterSpacing: '1px',
        }}>
          Recent Expeditions
        </h2>

        <div style={{
          display: 'grid',
          gap: '1.5rem',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        }}>
          {[
            { title: 'AI/ML Intern @ Genzeon', desc: 'Built multimodal document AI pipelines, improved extraction accuracy with OCR and LLMs', color: '#00d4ff' },
            { title: 'Research @ UC Berkeley & UBC', desc: 'Neural networks and autism funding equity research using statistical modeling', color: '#00ffc8' },
            { title: 'Stanford SPINWIP', desc: 'Selected as 1 of 80 students from 2,700+ applicants for physics program', color: '#4d7cfe' },
          ].map((item, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                background: 'rgba(13, 27, 42, 0.6)',
                backdropFilter: 'blur(10px)',
                border: hoveredCard === idx ? '1px solid rgba(0, 212, 255, 0.4)' : '1px solid rgba(0, 212, 255, 0.15)',
                borderLeft: '3px solid ' + item.color,
                borderRadius: '16px',
                padding: '2rem',
                transition: 'all 0.4s ease',
                transform: hoveredCard === idx ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: hoveredCard === idx ? '0 8px 32px rgba(0, 212, 255, 0.15)' : '0 0 20px ' + item.color + '20',
                cursor: 'default',
              }}
            >
              <h3 style={{ fontWeight: '600', marginBottom: '0.75rem', color: '#e0e7ff', fontSize: '1.1rem' }}>
                {item.title}
              </h3>
              <p style={{ color: '#b8c5db', lineHeight: '1.7', fontSize: '0.95rem' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="accent-line" />

      {/* Current Project */}
      <section>
        <h2 style={{
          fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
          fontFamily: "'Space Mono', monospace",
          fontWeight: '600',
          marginBottom: '2rem',
          color: '#e0e7ff',
          letterSpacing: '1px',
        }}>
          Current Depths
        </h2>

        <div style={{
          background: 'rgba(0, 212, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          border: '1px solid #00d4ff',
          borderRadius: '16px',
          padding: '2rem',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute',
            top: '-50%',
            right: '-10%',
            width: '200px',
            height: '200px',
            background: 'radial-gradient(circle, rgba(0, 212, 255, 0.2) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none',
          }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{
              display: 'inline-block',
              padding: '0.4rem 1rem',
              background: 'rgba(0, 212, 255, 0.2)',
              border: '1px solid #00d4ff',
              borderRadius: '20px',
              fontSize: '0.8rem',
              fontWeight: '600',
              color: '#00d4ff',
              marginBottom: '1rem',
              letterSpacing: '1px',
            }}>
              ACTIVE PROJECT
            </div>

            <h3 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '1rem', color: '#e0e7ff' }}>
              Autism Communication Assistant
            </h3>

            <p style={{ color: '#b8c5db', marginBottom: '1.5rem', lineHeight: '1.8', fontSize: '1.05rem' }}>
              Building an ML-powered tool to help autistic individuals and their families,
              based on my research at UBC and Berkeley. Diving deep into computer vision and NLP to create meaningful impact.
            </p>

            <a
              href="/blog"
              onMouseEnter={() => setHoveredJourney(true)}
              onMouseLeave={() => setHoveredJourney(false)}
              style={{
                color: '#00d4ff',
                textDecoration: 'none',
                fontWeight: '600',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'all 0.3s ease',
                transform: hoveredJourney ? 'translateX(5px)' : 'translateX(0)',
                textShadow: hoveredJourney ? '0 0 20px rgba(0, 212, 255, 0.8)' : 'none',
              }}
            >
              Follow the journey →
            </a>
          </div>
        </div>
      </section>

    </div>
  )
}