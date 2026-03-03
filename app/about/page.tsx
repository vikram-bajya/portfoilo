"use client";
import React from 'react'
import About from '../../components/About'
import { motion } from 'framer-motion'

export default function AboutPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <About />
    </motion.div>
  )
}
