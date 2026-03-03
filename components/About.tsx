"use client";
import React from 'react'

import { motion } from 'framer-motion'

export default function About() {
  return (
    <motion.section
      id="about"
      aria-label="About"
      className="container mx-auto py-12"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-3">About Me</h2>
          <p className="text-slate-300 mb-4">
            I design and build scalable web applications with a focus on delightful user experiences,
            performance, and accessibility. Experienced across the entire stack, from databases and APIs
            to modern frontends.
          </p>
          <div className="flex flex-wrap gap-2">
            {['React', 'TypeScript', 'Node.js', 'Next.js', 'Tailwind CSS'].map((t) => (
              <span key={t} className="px-3 py-1 rounded-full bg-white/10 text-sm text-white/90 border border-white/20">{t}</span>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-center">
          <div className="w-64 h-64 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500 shadow-md" aria-label="Brand illustration"></div>
        </div>
      </div>
    </motion.section>
  )
}
