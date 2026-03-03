"use client";
import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import type { Project } from '../types/project'

export default function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ scale: 1.01 }}
      className="rounded-xl overflow-hidden shadow-lg bg-white/5 hover:bg-white/8 transition-colors cursor-pointer"
      onClick={onOpen}
    >
      <div className="relative w-full h-48 md:h-40">
        <Image src={project.image} alt={project.title} fill style={{ objectFit: 'cover' }} />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-1">{project.title}</h3>
        <p className="text-sm text-slate-300 mb-2">{project.description}</p>
        <div className="flex flex-wrap gap-2 mt-2">
          {project.tech.map((t) => (
            <span key={t} className="px-2 py-1 text-xs rounded-full bg-white/10 border border-white/20">{t}</span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}
