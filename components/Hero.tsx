"use client";
import React from 'react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      className="py-20 md:py-32"
      aria-label="Hero"
    >
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <Reveal>
          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight"
          >
            Hello, I’m Alex Doe
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 text-lg text-slate-300"
          >
            Full-Stack Web Developer specializing in modern JavaScript, responsive UI, and accessible experiences.
          </motion.p>
          <div className="mt-6 flex space-x-3">
            <a href="#projects" className="btn">View Projects</a>
            <a href="#contact" className="btn secondary" aria-label="Contact me">Contact</a>
          </div>
          </Reveal>
        </div>
        <div className="relative" aria-label="Hero illustration">
          <motion.div
            initial={{ rotate: -6, scale: 0.95, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full h-72 rounded-2xl bg-gradient-to-br from-indigo-500 to-teal-400 shadow-xl"
          >
            {/* decorative shape */}
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
