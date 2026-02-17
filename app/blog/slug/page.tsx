import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import Link from 'next/link'

async function getPost(slug: string) {
  const postsDirectory = path.join(process.cwd(), 'posts')
  const filePath = path.join(postsDirectory, `${slug}.md`)
  if (!fs.existsSync(filePath)) return null
  const fileContents = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(fileContents)
  return { title: data.title, date: data.date, tags: data.tags || [], content }
}

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug)
  if (!post) notFound()

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', paddingTop: '2rem' }}>

      <Link href="/blog" style={{
        color: '#00d4ff',
        textDecoration: 'none',
        fontWeight: '600',
        fontSize: '0.9rem',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        marginBottom: '2rem',
        fontFamily: "'Space Mono', monospace",
        letterSpacing: '0.5px',
      }}>
        ← Back to Blog
      </Link>

      {/* Post Header */}
      <div style={{
        background: 'rgba(13, 27, 42, 0.6)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(0, 212, 255, 0.15)',
        borderTop: '3px solid #00d4ff',
        borderRadius: '16px',
        padding: '2.5rem',
        marginBottom: '2rem',
      }}>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          {post!.tags.map((tag: string) => (
            <span key={tag} style={{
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

        <h1 style={{
          fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
          fontFamily: "'Space Mono', monospace",
          fontWeight: '700',
          color: '#e0e7ff',
          lineHeight: '1.3',
          marginBottom: '1rem',
        }}>
          {post!.title}
        </h1>

        <p style={{
          color: 'rgba(184, 197, 219, 0.6)',
          fontSize: '0.85rem',
          fontFamily: "'Space Mono', monospace",
        }}>
          {new Date(post!.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </p>
      </div>

      {/* Post Content */}
      <div style={{
        background: 'rgba(13, 27, 42, 0.4)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(0, 212, 255, 0.08)',
        borderRadius: '16px',
        padding: '2.5rem',
        color: '#b8c5db',
        lineHeight: '1.9',
        fontSize: '1.05rem',
      }}
        className="blog-content"
      >
        <ReactMarkdown>{post!.content}</ReactMarkdown>
      </div>

    </div>
  )
}

export async function generateStaticParams() {
  const postsDirectory = path.join(process.cwd(), 'posts')
  if (!fs.existsSync(postsDirectory)) return []
  const filenames = fs.readdirSync(postsDirectory)
  return filenames
    .filter(filename => filename.endsWith('.md'))
    .map(filename => ({ slug: filename.replace('.md', '') }))
}