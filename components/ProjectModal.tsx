"use client";
import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import type { Project } from '../types/project'

export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-label={project.title}>
      <motion.div className="bg-white/5 border border-white/20 rounded-2xl w-11/12 max-w-3xl overflow-hidden shadow-xl" initial={{ scale: 0.98 }} animate={{ scale: 1 }} exit={{ scale: 0.98 }}>
        <div className="flex items-start justify-between p-4 border-b border-white/20">
          <h3 className="text-xl font-semibold text-white">{project.title}</h3>
          <button onClick={onClose} aria-label="Close" className="text-white">✕</button>
        </div>
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative w-full h-56 md:h-full">
            <Image src={project.image} alt={project.title} fill style={{ objectFit: 'cover' }} />
          </div>
          <div>
            <p className="text-slate-200 mb-2">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-2">
              {project.tech.map((t) => (
                <span key={t} className="px-2 py-1 text-xs rounded-full bg-white/10 border border-white/20">{t}</span>
              ))}
            </div>
            <div className="mt-2 space-x-2">
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer" className="btn">Live</a>
              )}
              {project.repo && (
                <a href={project.repo} target="_blank" rel="noreferrer" className="btn secondary">Repo</a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
