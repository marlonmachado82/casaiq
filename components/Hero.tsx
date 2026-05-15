'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

function HouseIllustration() {
  return (
    <svg viewBox="0 0 480 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-[420px]">
      {/* House outline */}
      <rect x="40" y="140" width="400" height="240" rx="8" fill="white" fillOpacity="0.04" stroke="white" strokeOpacity="0.12" strokeWidth="1.5" />

      {/* Roof */}
      <path d="M20 145L240 30L460 145" stroke="white" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round" />

      {/* Room dividers */}
      <line x1="240" y1="140" x2="240" y2="380" stroke="white" strokeOpacity="0.08" strokeWidth="1" />
      <line x1="40" y1="260" x2="440" y2="260" stroke="white" strokeOpacity="0.08" strokeWidth="1" />

      {/* Room labels */}
      <text x="140" y="175" fill="white" fillOpacity="0.25" fontFamily="monospace" fontSize="11" textAnchor="middle">SALA</text>
      <text x="340" y="175" fill="white" fillOpacity="0.25" fontFamily="monospace" fontSize="11" textAnchor="middle">QUARTO</text>
      <text x="140" y="295" fill="white" fillOpacity="0.25" fontFamily="monospace" fontSize="11" textAnchor="middle">COZINHA</text>
      <text x="340" y="295" fill="white" fillOpacity="0.25" fontFamily="monospace" fontSize="11" textAnchor="middle">VARANDA</text>

      {/* Door */}
      <rect x="210" y="310" width="60" height="70" rx="2" fill="white" fillOpacity="0.06" stroke="white" strokeOpacity="0.15" strokeWidth="1" />

      {/* Windows */}
      <rect x="70" y="165" width="50" height="40" rx="3" fill="white" fillOpacity="0.05" stroke="white" strokeOpacity="0.1" strokeWidth="1" />
      <rect x="360" y="165" width="50" height="40" rx="3" fill="white" fillOpacity="0.05" stroke="white" strokeOpacity="0.1" strokeWidth="1" />

      {/* Sala — Light bulb node */}
      <motion.g
        animate={{ scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="140" cy="210" r="22" fill="#F5A623" fillOpacity="0.15" />
        <circle cx="140" cy="210" r="14" fill="#F5A623" fillOpacity="0.9" />
        <text x="140" y="215" fill="white" fontSize="12" textAnchor="middle" dominantBaseline="middle">💡</text>
      </motion.g>

      {/* Quarto — Moon node */}
      <motion.g
        animate={{ scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
      >
        <circle cx="340" cy="210" r="22" fill="#7C9FE8" fillOpacity="0.2" />
        <circle cx="340" cy="210" r="14" fill="#7C9FE8" fillOpacity="0.9" />
        <text x="340" y="215" fill="white" fontSize="12" textAnchor="middle" dominantBaseline="middle">🔒</text>
      </motion.g>

      {/* Cozinha — Plug node */}
      <motion.g
        animate={{ scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
      >
        <circle cx="140" cy="330" r="22" fill="#34D399" fillOpacity="0.15" />
        <circle cx="140" cy="330" r="14" fill="#34D399" fillOpacity="0.85" />
        <text x="140" y="335" fill="white" fontSize="12" textAnchor="middle" dominantBaseline="middle">🔌</text>
      </motion.g>

      {/* Varanda — Camera node */}
      <motion.g
        animate={{ scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      >
        <circle cx="340" cy="330" r="22" fill="#A78BFA" fillOpacity="0.2" />
        <circle cx="340" cy="330" r="14" fill="#A78BFA" fillOpacity="0.85" />
        <text x="340" y="335" fill="white" fontSize="12" textAnchor="middle" dominantBaseline="middle">📷</text>
      </motion.g>

      {/* Connecting lines between nodes */}
      <motion.line x1="154" y1="210" x2="326" y2="210"
        stroke="#F5A623" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 4"
        animate={{ strokeOpacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <motion.line x1="140" y1="224" x2="140" y2="316"
        stroke="#34D399" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 4"
        animate={{ strokeOpacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
      />
      <motion.line x1="340" y1="224" x2="340" y2="316"
        stroke="#A78BFA" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 4"
        animate={{ strokeOpacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 2.2, repeat: Infinity, delay: 1 }}
      />

      {/* WiFi signal at top */}
      <motion.g animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }}>
        <path d="M230 55 Q240 48 250 55" stroke="#F5A623" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M220 62 Q240 52 260 62" stroke="#F5A623" strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity="0.6" />
        <circle cx="240" cy="68" r="3" fill="#F5A623" />
      </motion.g>
    </svg>
  )
}

const badges = [
  { icon: CheckCircle2, text: 'Instalação profissional' },
  { icon: CheckCircle2, text: 'Garantia de 12 meses' },
  { icon: CheckCircle2, text: 'Suporte via WhatsApp' },
]

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden bg-casaiq-dark pt-20"
      style={{ background: 'radial-gradient(ellipse at 65% 40%, rgba(15,52,96,0.9) 0%, #16213E 65%)' }}
    >
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-casaiq-orange/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-casaiq-blue/20 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left column */}
          <div className="space-y-8">
            {/* Animated badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-casaiq-orange/60 bg-casaiq-orange/10 text-white text-sm font-medium animate-badge-pulse">
                <span className="text-casaiq-orange">✦</span>
                Automação a partir de R$ 1.000
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-extrabold text-white leading-tight tracking-tight">
                Sua casa mais{' '}
                <span className="text-casaiq-orange">inteligente,</span>
                <br />
                do seu jeito.
              </h1>
            </motion.div>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg sm:text-xl text-white/65 leading-relaxed max-w-xl"
            >
              Automação residencial acessível para quem mora em Resende e região.
              Mais barato do que você imagina —{' '}
              <span className="text-white/90 font-semibold">simule seu orçamento agora.</span>
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                size="lg"
                onClick={() => scrollTo('simulador')}
                className="group text-base font-bold shadow-2xl shadow-casaiq-orange/30 hover:shadow-casaiq-orange/50"
              >
                Simular meu orçamento
                <motion.span
                  className="ml-2 inline-block"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                >
                  <ArrowRight size={18} />
                </motion.span>
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollTo('servicos')}
                className="text-base font-semibold"
              >
                Ver nossos serviços
              </Button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-wrap gap-x-6 gap-y-2"
            >
              {badges.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-white/60 text-sm">
                  <Icon size={15} className="text-casaiq-orange shrink-0" />
                  {text}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right column — illustration */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="relative flex items-center justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-lg">
              {/* Glow behind illustration */}
              <div className="absolute inset-0 bg-casaiq-blue/20 rounded-3xl blur-2xl scale-95" />
              <div className="relative bg-white/[0.03] border border-white/10 rounded-3xl p-6 backdrop-blur-sm">
                <HouseIllustration />
                {/* Status chips */}
                <motion.div
                  className="absolute -top-3 -right-3 bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                  Ao vivo
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/30"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <div className="w-6 h-9 border-2 border-white/20 rounded-full flex items-start justify-center pt-1.5">
          <motion.div
            className="w-1 h-2 bg-white/40 rounded-full"
            animate={{ opacity: [1, 0], y: [0, 8] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  )
}
