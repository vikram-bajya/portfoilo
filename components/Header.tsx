"use client";
import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Header() {
  return (
    <motion.header initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full sticky top-0 z-50 bg-black/60 backdrop-blur-md border-b border-white/10">
      <nav className="container mx-auto flex items-center justify-between h-14">
        <div className="flex items-center space-x-3">
          <span className="text-xl font-semibold" aria-label="Site Logo">DevPortfolio</span>
        </div>
        <ul className="flex items-center space-x-6 text-sm uppercase tracking-wide">
          <li><Link href="/" className="hover:underline">Home</Link></li>
          <li><Link href="/projects" className="hover:underline">Projects</Link></li>
          <li><Link href="/about" className="hover:underline">About</Link></li>
          <li><Link href="/contact" className="hover:underline">Contact</Link></li>
        </ul>
      </nav>
    </motion.header>
  )
}
