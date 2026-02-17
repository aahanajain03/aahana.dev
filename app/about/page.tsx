'use client'

import { useState } from 'react'

const experience = [
  {
    role: "Software Engineering Intern",
    org: "Jammy",
    date: "June 2025 – Present",
    bullets: [
      "Built a product showcase feature, increasing waitlist signups by 1,000+",
      "Developed a mood-based album creation competition: users vs Jammy AI",
      "Implemented voting system and weekly top creator rankings",
      "Integrated AI personalization into core product",
    ],
    color: "#00ffc8"
  },
  {
    role: "AI/ML Intern",
    org: "Genzeon",
    date: "Feb 2023 – Aug 2024",
    bullets: [
      "Built multimodal document AI pipelines using Python, OCR, HuggingFace, Pandas",
      "Improved extraction accuracy using Guardrails-AI, PyMuPDF, and Pydantic",
      "Tested and optimized end-to-end LLM workflows for enterprise document automation",
    ],
    color: "#00d4ff"
  },
  {
    role: "Southeast Regional Ambassador",
    org: "HackAlphaX",
    date: "July 2023 – Present",
    bullets: [
      "Led 4+ online hackathons, securing $15,000+ in funding and 2,000 attendees",
      "Managed end-to-end logistics including outreach, judging, and technical support",
    ],
    color: "#4d7cfe"
  },
  {
    role: "Stanford SPINWIP",
    org: "Stanford University",
    date: "Jun – Jul 2023",
    bullets: [
      "Selected as 1 of 80 students from 2,700+ applicants",
      "Applied Python to physics-based computational projects",
      "Collaborated in research teams with Stanford undergraduates",
    ],
    color: "#00ffc8"
  },
]

const tools = ["AWS", "Git", "Vercel", "React", "HuggingFace", "PyMuPDF", "Pandas", "scikit-learn", "PyTorch"]

const languages = [
  { name: "Python", years: "3 yrs" },
  { name: "JavaScript", years: "2 yrs" },
  { name: "Swift", years: "3 yrs" },
  { name: "Java", years: "1 yr" },
  { name: "C++", years: "Beginner" },
]

const leadership = [
  "President, ASCEND",
  "President, Data Science Club",
  "Vice President, RecSTEM",
  "Southeast Regional Ambassador, HackAlphaX",
  "Lego Ambassador",
  "National Honor Society Member",
]

export default function About() {
  const [hoveredExp, setHoveredExp] = useState<number | null>(null)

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
            ✦ WHO I AM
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
          marginBottom: '1.5rem',
          lineHeight: '1.2',
        }}>
          About Me
        </h1>
        <p style={{ color: '#b8c5db', fontSize: '1.15rem', lineHeight: '1.9', maxWidth: '700px' }}>
          Junior at Lambert High School in Georgia. I build ML systems and research AI applications
          in healthcare — focused on making technology more accessible and impactful for underserved communities.
        </p>
      </section>

      <div className="accent-line" />

      {/* Experience */}
      <section>
        <div style={{ marginBottom: '2rem' }}>
          <span style={{ color: 'rgba(0, 212, 255, 0.8)', fontSize: '0.85rem', letterSpacing: '2px', fontWeight: '500' }}>
            ✦ WHERE I'VE BEEN
          </span>
          <h2 style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
            fontFamily: "'Space Mono', monospace",
            fontWeight: '600',
            color: '#e0e7ff',
            marginTop: '0.5rem',
          }}>
            Experience
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {experience.map((exp, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredExp(idx)}
              onMouseLeave={() => setHoveredExp(null)}
              style={{
                background: 'rgba(13, 27, 42, 0.6)',
                backdropFilter: 'blur(10px)',
                border: hoveredExp === idx ? '1px solid rgba(0, 212, 255, 0.35)' : '1px solid rgba(0, 212, 255, 0.12)',
                borderLeft: `3px solid ${exp.color}`,
                borderRadius: '16px',
                padding: '1.75rem 2rem',
                transition: 'all 0.4s ease',
                transform: hoveredExp === idx ? 'translateX(8px)' : 'translateX(0)',
                boxShadow: hoveredExp === idx ? `0 8px 32px rgba(0,212,255,0.08), -4px 0 16px ${exp.color}25` : 'none',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <div>
                  <h3 style={{ fontWeight: '700', color: '#e0e7ff', fontSize: '1.1rem', fontFamily: "'Space Mono', monospace" }}>
                    {exp.role}
                  </h3>
                  <span style={{ color: exp.color, fontWeight: '600', fontSize: '0.95rem' }}>
                    {exp.org}
                  </span>
                </div>
                <span style={{
                  color: 'rgba(184, 197, 219, 0.6)',
                  fontSize: '0.8rem',
                  fontFamily: "'Space Mono', monospace",
                  letterSpacing: '0.5px',
                  whiteSpace: 'nowrap',
                }}>
                  {exp.date}
                </span>
              </div>
              <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {exp.bullets.map((b, i) => (
                  <li key={i} style={{ color: '#b8c5db', fontSize: '0.9rem', lineHeight: '1.6' }}>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="accent-line" />

      {/* Skills + Leadership side by side */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>

        {/* Skills */}
        <div style={{
          background: 'rgba(13, 27, 42, 0.6)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(0, 212, 255, 0.12)',
          borderTop: '3px solid #00d4ff',
          borderRadius: '16px',
          padding: '2rem',
        }}>
          <span style={{ color: 'rgba(0, 212, 255, 0.8)', fontSize: '0.8rem', letterSpacing: '2px', fontWeight: '500' }}>
            ✦ TOOLKIT
          </span>
          <h2 style={{
            fontSize: '1.5rem',
            fontFamily: "'Space Mono', monospace",
            fontWeight: '600',
            color: '#e0e7ff',
            margin: '0.5rem 0 1.5rem',
          }}>
            Skills
          </h2>

          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ color: 'rgba(0,212,255,0.7)', fontSize: '0.75rem', letterSpacing: '1px', marginBottom: '0.75rem' }}>
              LANGUAGES
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {languages.map((lang, i) => (
                <div key={i} style={{
                  background: 'rgba(0, 212, 255, 0.08)',
                  border: '1px solid rgba(0, 212, 255, 0.2)',
                  borderRadius: '8px',
                  padding: '0.4rem 0.8rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}>
                  <span style={{ color: '#e0e7ff', fontSize: '0.85rem', fontWeight: '600', fontFamily: "'Space Mono', monospace" }}>
                    {lang.name}
                  </span>
                  <span style={{ color: 'rgba(0,212,255,0.6)', fontSize: '0.7rem' }}>
                    {lang.years}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p style={{ color: 'rgba(0,212,255,0.7)', fontSize: '0.75rem', letterSpacing: '1px', marginBottom: '0.75rem' }}>
              TOOLS & FRAMEWORKS
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {tools.map((tool, i) => (
                <span key={i} style={{
                  background: 'rgba(0, 255, 200, 0.08)',
                  border: '1px solid rgba(0, 255, 200, 0.2)',
                  color: '#b8c5db',
                  padding: '0.3rem 0.7rem',
                  borderRadius: '6px',
                  fontSize: '0.8rem',
                  fontFamily: "'Space Mono', monospace",
                }}>
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Leadership */}
        <div style={{
          background: 'rgba(13, 27, 42, 0.6)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(0, 212, 255, 0.12)',
          borderTop: '3px solid #4d7cfe',
          borderRadius: '16px',
          padding: '2rem',
        }}>
          <span style={{ color: 'rgba(0, 212, 255, 0.8)', fontSize: '0.8rem', letterSpacing: '2px', fontWeight: '500' }}>
            ✦ ROLES
          </span>
          <h2 style={{
            fontSize: '1.5rem',
            fontFamily: "'Space Mono', monospace",
            fontWeight: '600',
            color: '#e0e7ff',
            margin: '0.5rem 0 1.5rem',
          }}>
            Leadership
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {leadership.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ color: '#4d7cfe', fontSize: '0.8rem' }}>◆</span>
                <span style={{ color: '#b8c5db', fontSize: '0.95rem' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

      </section>

      <div className="accent-line" />

      {/* Connect */}
      <section style={{
        background: 'rgba(0, 212, 255, 0.05)',
        border: '1px solid rgba(0, 212, 255, 0.2)',
        borderRadius: '16px',
        padding: '2.5rem',
        textAlign: 'center',
      }}>
        <span style={{ color: 'rgba(0, 212, 255, 0.8)', fontSize: '0.85rem', letterSpacing: '2px', fontWeight: '500' }}>
          ✦ GET IN TOUCH
        </span>
        <h2 style={{
          fontSize: '2rem',
          fontFamily: "'Space Mono', monospace",
          fontWeight: '600',
          color: '#e0e7ff',
          margin: '0.75rem 0 1rem',
        }}>
          Let's Connect
        </h2>
        <p style={{ color: '#b8c5db', lineHeight: '1.8', marginBottom: '1.5rem', maxWidth: '500px', margin: '0 auto 1.5rem' }}>
          Always interested in collaborating on projects in AI/ML and social impact tech.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="mailto:aahanajaindev@gmail.com" className="glow-button">
            <span>Send an Email</span>
          </a>
          <a href="https://www.linkedin.com/in/aahana-j-1975b2295/" target="_blank" rel="noopener noreferrer" style={{
            background: 'transparent',
            border: '1px solid rgba(0, 212, 255, 0.3)',
            color: '#b8c5db',
            padding: '1rem 2rem',
            borderRadius: '8px',
            fontWeight: '600',
            textDecoration: 'none',
            display: 'inline-block',
            transition: 'all 0.3s ease',
          }}>
            LinkedIn →
          </a>
        </div>
      </section>

    </div>
  )
}