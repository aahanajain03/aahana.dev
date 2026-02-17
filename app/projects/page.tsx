'use client'

import { useState } from 'react'

const projects = [
  {
    title: "Autism Communication Assistant",
    status: "In Progress",
    description: "ML-powered tool to help autistic individuals and families, building on research from UBC and UC Berkeley.",
    tech: ["Python", "PyTorch", "Computer Vision", "NLP"],
    link: "/blog",
    color: "#00d4ff"
  },
  {
    title: "Kokoro Chatbot",
    status: "Complete",
    description: "Music-themed AI web app. Won 2nd Best Overall Hack, 3rd Place Most Business Potential, and 1st Place Most Viral Project among 100+ participants.",
    tech: ["React", "LLMs", "API Integration"],
    github: "https://github.com/aahana",
    color: "#00ffc8"
  },
  {
    title: "Alita Health Chatbot",
    status: "Complete",
    description: "AI health chatbot prototype using LLM-based conversation logic and prompt engineering with response filtering.",
    tech: ["Python", "LLMs", "Prompt Engineering"],
    github: "https://github.com/aahana",
    color: "#4d7cfe"
  },
  {
    title: "Dino Game",
    status: "Complete",
    description: "JavaScript browser-based game with scoring, collision detection, and obstacle generation. Won $300 CodeDex Scholarship.",
    tech: ["JavaScript", "HTML5 Canvas", "Game Dev"],
    github: "https://github.com/aahana",
    color: "#00ffc8"
  }
]

const research = [
  {
    title: "Neural Networks + Autism Research",
    org: "UC Berkeley",
    date: "Jun–Jul 2025",
    desc: "Built and tested neural network models for autism-related research using Python ML tools. Improved performance through preprocessing, feature selection, and architecture tuning.",
    color: "#00d4ff"
  },
  {
    title: "Autism Funding Equity Research",
    org: "UBC",
    date: "Jun–Jul 2025",
    desc: "Modeled national autism funding disparities using statistical analysis and predictive modeling. Built visualizations to compare funding gaps across regions and demographics.",
    color: "#4d7cfe"
  }
]

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const [hoveredResearch, setHoveredResearch] = useState<number | null>(null)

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
            ✦ WHAT I'VE BUILT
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
          Projects
        </h1>
        <p style={{ color: '#b8c5db', fontSize: '1.1rem', lineHeight: '1.8', maxWidth: '600px' }}>
          Things I've built, shipped, and learned from. Each one a dive into something new.
        </p>
      </section>

      <div className="accent-line" />

      {/* Projects Grid */}
      <section>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {projects.map((project, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredProject(idx)}
              onMouseLeave={() => setHoveredProject(null)}
              style={{
                background: 'rgba(13, 27, 42, 0.6)',
                backdropFilter: 'blur(10px)',
                border: hoveredProject === idx
                  ? `1px solid rgba(0, 212, 255, 0.4)`
                  : `1px solid rgba(0, 212, 255, 0.12)`,
                borderLeft: `3px solid ${project.color}`,
                borderRadius: '16px',
                padding: '2rem',
                transition: 'all 0.4s ease',
                transform: hoveredProject === idx ? 'translateX(8px)' : 'translateX(0)',
                boxShadow: hoveredProject === idx
                  ? `0 8px 32px rgba(0, 212, 255, 0.1), -4px 0 20px ${project.color}30`
                  : 'none',
                cursor: 'default',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <h2 style={{
                  fontSize: '1.4rem',
                  fontWeight: '700',
                  color: '#e0e7ff',
                  fontFamily: "'Space Mono', monospace",
                }}>
                  {project.title}
                </h2>
                <span style={{
                  padding: '0.3rem 0.9rem',
                  borderRadius: '20px',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  letterSpacing: '0.5px',
                  background: project.status === 'In Progress'
                    ? 'rgba(0, 212, 255, 0.15)'
                    : 'rgba(0, 255, 200, 0.15)',
                  border: project.status === 'In Progress'
                    ? '1px solid rgba(0, 212, 255, 0.4)'
                    : '1px solid rgba(0, 255, 200, 0.4)',
                  color: project.status === 'In Progress' ? '#00d4ff' : '#00ffc8',
                }}>
                  {project.status === 'In Progress' ? '⚡ IN PROGRESS' : '✓ COMPLETE'}
                </span>
              </div>

              <p style={{ color: '#b8c5db', lineHeight: '1.7', marginBottom: '1.25rem', fontSize: '0.95rem' }}>
                {project.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
                {project.tech.map((tech, i) => (
                  <span key={i} style={{
                    background: 'rgba(0, 212, 255, 0.08)',
                    border: '1px solid rgba(0, 212, 255, 0.2)',
                    color: '#b8c5db',
                    padding: '0.3rem 0.75rem',
                    borderRadius: '6px',
                    fontSize: '0.8rem',
                    fontFamily: "'Space Mono', monospace",
                  }}>
                    {tech}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" style={{
                    color: project.color,
                    textDecoration: 'none',
                    fontWeight: '600',
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    transition: 'all 0.3s ease',
                  }}>
                    View on GitHub →
                  </a>
                )}
                {project.link && (
                  <a href={project.link} style={{
                    color: project.color,
                    textDecoration: 'none',
                    fontWeight: '600',
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                  }}>
                    Follow Progress →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="accent-line" />

      {/* Research Section */}
      <section>
        <div style={{ marginBottom: '2rem' }}>
          <span style={{
            color: 'rgba(0, 212, 255, 0.8)',
            fontSize: '0.85rem',
            letterSpacing: '2px',
            fontWeight: '500',
          }}>
            ✦ ACADEMIC WORK
          </span>
          <h2 style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
            fontFamily: "'Space Mono', monospace",
            fontWeight: '600',
            color: '#e0e7ff',
            letterSpacing: '1px',
            marginTop: '0.5rem',
          }}>
            Research
          </h2>
        </div>

        <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          {research.map((item, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredResearch(idx)}
              onMouseLeave={() => setHoveredResearch(null)}
              style={{
                background: 'rgba(13, 27, 42, 0.6)',
                backdropFilter: 'blur(10px)',
                border: hoveredResearch === idx
                  ? '1px solid rgba(0, 212, 255, 0.4)'
                  : '1px solid rgba(0, 212, 255, 0.12)',
                borderTop: `3px solid ${item.color}`,
                borderRadius: '16px',
                padding: '2rem',
                transition: 'all 0.4s ease',
                transform: hoveredResearch === idx ? 'translateY(-6px)' : 'translateY(0)',
                boxShadow: hoveredResearch === idx
                  ? `0 8px 32px rgba(0, 212, 255, 0.1)`
                  : 'none',
              }}
            >
              <div style={{
                display: 'inline-block',
                padding: '0.25rem 0.75rem',
                background: 'rgba(0, 212, 255, 0.1)',
                border: `1px solid ${item.color}40`,
                borderRadius: '20px',
                fontSize: '0.75rem',
                color: item.color,
                fontWeight: '600',
                marginBottom: '1rem',
                letterSpacing: '0.5px',
              }}>
                {item.org} · {item.date}
              </div>
              <h3 style={{
                fontWeight: '700',
                marginBottom: '0.75rem',
                color: '#e0e7ff',
                fontSize: '1.1rem',
                fontFamily: "'Space Mono', monospace",
              }}>
                {item.title}
              </h3>
              <p style={{ color: '#b8c5db', lineHeight: '1.7', fontSize: '0.9rem' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}