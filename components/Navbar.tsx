'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

const navLinks = [
  { href: '#inicio',         label: 'Início' },
  { href: '#servicos',       label: 'Serviços' },
  { href: '#simulador',      label: 'Simulador' },
  { href: '#como-funciona',  label: 'Como Funciona' },
  { href: '#contato',        label: 'Contato' },
]

function LogoIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 3L2 14h4v15h8v-9h4v9h8V14h4L16 3z" fill="white" opacity="0.9" />
      <circle cx="16" cy="14" r="3" fill="#F5A623" />
      <path d="M13 17h6v1.5h-6z" fill="#F5A623" opacity="0.7" />
    </svg>
  )
}

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href: string) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-casaiq-dark/80 backdrop-blur-md shadow-lg shadow-black/20 border-b border-white/10'
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-center justify-between h-18 py-4">
            {/* Logo */}
            <button
              onClick={() => handleNav('#inicio')}
              className="flex items-center gap-2 group"
              aria-label="CasaIQ — Início"
            >
              <LogoIcon />
              <span className="text-xl font-heading font-extrabold">
                <span className="text-white">Casa</span>
                <span className="text-casaiq-orange">IQ</span>
              </span>
            </button>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1" role="navigation">
              {navLinks.map(link => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="px-4 py-2 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-200"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:block">
              <Button size="default" onClick={() => handleNav('#simulador')} className="font-semibold shadow-lg">
                Simular meu orçamento
              </Button>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden text-white p-2 rounded-xl hover:bg-white/10 transition-colors"
              onClick={() => setMenuOpen(v => !v)}
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            >
              <motion.div animate={{ rotate: menuOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.div>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[70px] inset-x-0 z-40 bg-casaiq-dark/95 backdrop-blur-md border-b border-white/10 shadow-2xl"
          >
            <nav className="container mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNav(link.href)}
                  className="w-full text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-all font-medium"
                >
                  {link.label}
                </motion.button>
              ))}
              <Button onClick={() => handleNav('#simulador')} className="mt-3 w-full">
                Simular meu orçamento
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
