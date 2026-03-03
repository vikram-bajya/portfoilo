"use client";
import React from 'react'

import { motion } from 'framer-motion'
import ContactForm from './ContactForm'

export default function ContactSection() {
  return (
    <section id="contact" aria-label="Contact" className="container mx-auto py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <h2 className="text-3xl font-bold mb-4">Get in touch</h2>
        <p className="text-slate-300 mb-6">
          Have a project in mind? Reach out and I’ll get back to you shortly.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div>
            <p className="text-slate-300 mb-4">Alternatively, you can email me at <strong>you@example.com</strong>.</p>
            <div className="grid grid-cols-2 gap-2 text-sm text-slate-400">
              {['Location: Remote', 'Timezone: GMT+0', 'Open to freelance', 'Available for full-time'].map((t) => (
                <span key={t} className="px-2 py-1 rounded bg-white/5 border border-white/20">{t}</span>
              ))}
            </div>
          </div>
          <div>
            <ContactForm />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
