'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const differentials = [
  {
    icon: '📍',
    title: 'Local e de confiança',
    description: 'Somos de Resende. Atendemos rápido, sem intermediários. Você fala direto com quem instala.',
    stat: 'Resende/RJ',
    statLabel: 'e Sul Fluminense',
  },
  {
    icon: '💰',
    title: 'Preço justo e transparente',
    description: 'Simule online antes de falar com a gente. Sem surpresas, sem taxas escondidas.',
    stat: 'R$ 0',
    statLabel: 'Visita técnica',
  },
  {
    icon: '🛠️',
    title: 'Instalação profissional',
    description: 'Técnicos certificados, instalação limpa e organizada. Respeito ao seu imóvel.',
    stat: '12 meses',
    statLabel: 'de garantia',
  },
  {
    icon: '🤝',
    title: 'Suporte real',
    description: 'Problemas? WhatsApp. A gente resolve no mesmo dia. Sem robô, sem fila de espera.',
    stat: 'Mesmo dia',
    statLabel: 'de resposta',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}
const itemVariants = {
  hidden:   { opacity: 0, y: 32 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function WhyCasaIQ() {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="bg-white py-24 px-4">
      <div className="container mx-auto max-w-6xl" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-casaiq-orange font-semibold text-sm uppercase tracking-widest mb-3">
            Nossos Diferenciais
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-casaiq-blue leading-tight">
            Por que escolher
            <span className="text-casaiq-orange"> a CasaIQ?</span>
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {differentials.map(d => (
            <motion.div
              key={d.title}
              variants={itemVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group rounded-2xl border border-gray-100 bg-casaiq-blue-light p-7 shadow-md hover:shadow-xl hover:border-casaiq-blue/20 transition-all cursor-default"
            >
              <div className="text-4xl mb-5">{d.icon}</div>
              <h3 className="font-heading font-bold text-casaiq-blue text-base mb-2 leading-snug">{d.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-5">{d.description}</p>
              <div className="pt-4 border-t border-casaiq-blue/10">
                <p className="text-2xl font-heading font-extrabold text-casaiq-orange leading-none">{d.stat}</p>
                <p className="text-xs text-gray-400 mt-0.5">{d.statLabel}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
