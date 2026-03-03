import { NextResponse } from 'next/server'
import path from 'path'
import { promises as fs } from 'fs'

type Project = {
  id: string
  title: string
  description: string
  image: string
  tech: string[]
  live?: string
  repo?: string
  date?: string
  highlights?: string[]
}

export async function GET() {
  // Attempt to load from data/projects.json for maintainability; fallback to inline sample data.
  let projects: Project[] = []
  try {
    const dataPath = path.join(process.cwd(), 'data', 'projects.json')
    const raw = await fs.readFile(dataPath, 'utf8')
    const parsed = JSON.parse(raw)
    projects = parsed.projects ?? []
  } catch {
    // Fallback sample data
    projects = [
      {
        id: 'portfolio',
        title: 'Portfolio Website',
        description: 'Animated, responsive portfolio with project filtering and a contact form.',
        image: 'https://images.unsplash.com/photo-1527443154391-507e9dc6c5d6?auto=format&fit=crop&w=1200&q=60',
        tech: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'TypeScript'],
        live: 'https://your-domain.example',
        repo: 'https://github.com/your-username/portfolio',
        date: '2025',
        highlights: ['Animated hero', 'Accessible components', 'SEO-friendly']
      },
      {
        id: 'ecomm',
        title: 'E-Commerce Frontend',
        description: 'Product catalog with search, filters, and cart simulation.',
        image: 'https://images.unsplash.com/photo-1520974738428-58b3f9e2d3f6?auto=format&fit=crop&w=1200&q=60',
        tech: ['React', 'TypeScript', 'Tailwind CSS'],
        live: 'https://example.com/ecommerce',
        repo: 'https://github.com/your-username/ecommerce',
        date: '2024',
        highlights: ['Responsive grid', 'Accessible forms', 'Optimized images']
      }
    ]
  }

  return NextResponse.json({ projects })
}
