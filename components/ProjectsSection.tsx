"use client";
import React, { useEffect, useState } from 'react'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import type { Project } from '../types/project'

import { AnimatePresence, motion } from 'framer-motion'

export default function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>([])
  const [selected, setSelected] = useState<Project | null>(null)

  useEffect(() => {
    // Fetch projects from API (server endpoint) or fallback to local data
    fetch('/api/projects')
      .then((r) => r.json())
      .then((data) => {
        if (data?.projects) setProjects(data.projects)
      })
      .catch(() => {
        // Fallback: no-op, data will be injected by server route.
      })
  }, [])

      return (
        <motion.section
          aria-label="Projects" id="projects" className="container mx-auto py-12"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-6">Projects</h2>
          {projects.length === 0 ? (
            <p className="text-slate-300">Loading projects...</p>
          ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} onOpen={() => setSelected(p)} />
            ))}
          </div>
          )}
      {selected && (
        <AnimatePresence>
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        </AnimatePresence>
      )}
    </motion.section>
  )
}
