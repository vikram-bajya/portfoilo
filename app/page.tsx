"use client";
import React from 'react'
import Hero from '../components/Hero'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <section aria-label="Hero" className="section">
        <Hero />
      </section>
      <section aria-label="Intro" className="container mx-auto py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="p-4 bg-white/5 rounded-xl">
            <h4 className="text-lg font-semibold mb-2">Projects</h4>
            <p className="text-sm text-slate-300">Explore portfolio case studies and demos</p>
            <Link href="/projects" className="inline-block mt-3 btn">View Projects</Link>
          </div>
          <div className="p-4 bg-white/5 rounded-xl">
            <h4 className="text-lg font-semibold mb-2">About</h4>
            <p className="text-sm text-slate-300">Background, skills, and story</p>
            <Link href="/about" className="inline-block mt-3 btn">Learn More</Link>
          </div>
          <div className="p-4 bg-white/5 rounded-xl">
            <h4 className="text-lg font-semibold mb-2">Contact</h4>
            <p className="text-sm text-slate-300">Hire me for projects or talks</p>
            <Link href="/contact" className="inline-block mt-3 btn">Get in Touch</Link>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
