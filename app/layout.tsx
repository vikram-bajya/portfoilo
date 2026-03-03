import React from 'react'
import '../styles/globals.css'
import Header from '../components/Header'
import Footer from '../components/Footer'

export const metadata = {
  title: 'Portfolio - Full-Stack Web Developer',
  description: 'Polished, animated portfolio for a Full-Stack Web Developer with Next.js, Tailwind, and a lightweight backend.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
