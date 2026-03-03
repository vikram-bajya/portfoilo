"use client";
import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <motion.footer aria-label="Footer" className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 text-slate-100 border-t border-white/10 mt-12" initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once: true }}>
      <div className="container mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="flex flex-col items-start gap-2">
          <span className="text-xl font-semibold">DevPortfolio</span>
          <span className="text-sm text-slate-400">Polished, responsive, accessible portfolio</span>
          <code className="text-xs font-mono bg-black/40 text-green-300 p-1 rounded">const role = "Full-Stack Developer"</code>
        </div>
        {/* Quick links */}
        <div>
          <h4 className="text-xs uppercase mb-2 tracking-wide text-slate-200">Navigate</h4>
          <ul className="space-y-1 text-xs sm:text-sm text-slate-100/90">
            <li><Link href="/" className="hover:underline">Home</Link></li>
            <li><Link href="/projects" className="hover:underline">Projects</Link></li>
            <li><Link href="/about" className="hover:underline">About</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>
        {/* Socials */}
        <div>
          <h4 className="text-xs uppercase mb-2 tracking-wide text-slate-200">Social</h4>
          <div className="flex items-center gap-3 flex-wrap text-sm sm:text-base">
            <a href="https://github.com/your-username" target="_blank" rel="noreferrer" aria-label="GitHub" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-label="GitHub" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.5 2.87 8.32 6.84 9.68.5.1.68-.22.68-.5 0-.25-.01-1.08-.01-1.96-2.78.6-3.37-1.2-3.37-1.2-.46-1.18-1.12-1.5-1.12-1.5-.92-.63.07-.62.07-.62 1.02.07 1.56 1.07 1.56 1.07.9 1.6 2.36 1.14 2.93.87.09-.69.28-1.14.52-1.4-2.22-.26-4.55-1.12-4.55-4.97 0-1.1.38-2 .1-2.72 0 0-.95-.31-3.12 1.04a10.9 10.9 0 0 0-.95 0c-2.17-1.35-3.12-1.04-3.12-1.04-.2.66-.1 1.37-.1 2.08 0 3.03 2.32 4.7 4.54 4.94-.23.2-.45.58-.45 1.18 0 .85.01 1.54.01 1.75 0 .28.18.62.69.52A10.5 10.5 0 0 0 12 2z"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/your-profile" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-label="LinkedIn" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM0 8h5v16H0V8zm7.5 0h4.8v2.2h.1c.6-1.2 2-2.2 4.2-2.2C21.4 8 22 9.66 22 11.9V24h-5v-9.3c0-2.2-.8-3.6-2.7-3.6-1.7 0-2.6 1.1-3 2-0.2 0.4-0.2 1-0.2 1.5V24h-5V8z"/></svg>
            </a>
            <a href="https://twitter.com/your_handle" target="_blank" rel="noreferrer" aria-label="Twitter" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-label="Twitter" aria-hidden="true"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.43 1s-4.15 0-7.1 2.27A4.52 4.52 0 0 0 6.5 4.14 4.48 4.48 0 0 0 4 8.2c0 .3.03.62.1.92A12.94 12.94 0 0 1 3 4.86s-2 6 4 9c-.93 0-2-.25-2.88-.9A12.9 12.9 0 0 0 8 15c-4.42 2.7-4.56 1.84-4.56 1.84 1.02 2.64 3.54 4 6.42 4.5A13 13 0 0 0 24 6.57C23.34 5.92 22.58 5.4 23 3z"/></svg>
            </a>
          </div>
        </div>
        {/* Email */}
        <div>
          <h4 className="text-xs uppercase mb-2 tracking-wide text-slate-200">Email</h4>
          <a href="mailto:you@example.com" className="text-sm underline">you@example.com</a>
          <p className="text-xs text-gray-400 mt-2">Available for freelance and full-time opportunities</p>
        </div>
        {/* Copy/CTA */}
        <div className="hidden lg:block text-right">
          <span className="text-xs text-slate-400">© {year} Your Name</span>
        </div>
      </div>
    </motion.footer>
  )
}
