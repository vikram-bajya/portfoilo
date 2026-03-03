"use client";
import React, { useState } from 'react'
import { motion } from 'framer-motion'

export default function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus(null)
    if (!name || !email || !message) {
      setStatus('Please fill in all fields.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      })
      const data = await res.json()
      if (res.ok) {
        setStatus(data?.message ?? 'Message sent!')
        setName('')
        setEmail('')
        setMessage('')
      } else {
        setStatus(data?.error ?? 'Failed to send message')
      }
    } catch (err) {
      setStatus('Network error. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="w-full max-w-lg"
      aria-label="Contact form"
      style={{ marginBottom: '5px' }}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <input className="p-3 rounded-md bg-white/5 border border-white/20 text-white" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="p-3 rounded-md bg-white/5 border border-white/20 text-white" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <textarea className="w-full p-3 rounded-md bg-white/5 border border-white/20 text-white h-40" placeholder="Your message" value={message} onChange={(e) => setMessage(e.target.value)} />
      <button className="btn mt-3" type="submit" disabled={loading} aria-label="Send message">
        {loading ? 'Sending...' : 'Send Message'}
      </button>
      {status && <p className="mt-2 text-sm text-slate-300">{status}</p>}
    </motion.form>
  )
}
