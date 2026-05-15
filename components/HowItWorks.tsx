'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const steps = [
  {
    icon: '🖥️',
    step: '01',
    title: 'Simule online',
    description: 'Use o simulador gratuito e veja uma estimativa em segundos. Sem cadastro, sem compromisso.',
    color: 'from-orange-500 to-amber-500',
    bg:    'bg-orange-50',
    border: 'border-orange-100',
  },
  {
    icon: '🗓️',
    step: '02',
    title: 'Visita técnica',
    description: 'Agendamos uma visita gratuita para confirmar o projeto e apresentar a proposta final sem surpresas.',
    color: 'from-blue-600 to-indigo-600',
    bg:    'bg-blue-50',
    border: 'border-blue-100',
  },
  {
    icon: '🔧',
    step: '03',
    title: 'Instalação profissional',
    description: 'Técnicos certificados instalam tudo com garantia de 12 meses. Sua casa pronta para o futuro.',
    color: 'from-emerald-500 to-teal-500',
    bg:    'bg-emerald-50',
    border: 'border-emerald-100',
  },
]

export default function HowItWorks() {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="como-funciona" className="bg-casaiq-dark py-24 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-1 bg-gradient-to-r from-transparent via-casaiq-orange/60 to-transparent" />

      <div className="container mx-auto max-w-5xl relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-casaiq-orange font-semibold text-sm uppercase tracking-widest mb-3">
            Processo Simples
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-white leading-tight">
            Da simulação à sua casa pronta
            <br />
            <span className="text-casaiq-orange">em 3 passos</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[calc(16.67%+2px)] right-[calc(16.67%+2px)] h-0.5 bg-gradient-to-r from-orange-500/40 via-blue-600/40 to-emerald-500/40" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.1 + i * 0.15 }}
                className="flex flex-col items-center text-center"
              >
                {/* Icon circle */}
                <div className="relative mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-3xl shadow-xl`}>
                    {s.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-casaiq-dark border-2 border-white/20 flex items-center justify-center">
                    <span className="text-xs font-bold text-casaiq-orange font-heading">{s.step}</span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-heading font-bold text-white mb-3">{s.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed max-w-xs">{s.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="text-center mt-16"
        >
          <button
            onClick={() => document.getElementById('simulador')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-8 py-4 bg-casaiq-orange text-white font-bold text-base rounded-full shadow-xl shadow-orange-900/30 hover:bg-orange-500 hover:-translate-y-1 transition-all duration-200"
          >
            Começar agora — é gratuito
          </button>
        </motion.div>
      </div>
    </section>
  )
}
