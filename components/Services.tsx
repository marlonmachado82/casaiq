'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const services = [
  {
    icon: '💡',
    title: 'Iluminação Inteligente',
    description:
      'Controle as luzes pelo celular, por voz ou por rotinas automáticas. Economize energia sem abrir mão do conforto.',
    gradient: 'from-amber-50 to-orange-50',
    border: 'border-amber-100',
    iconBg: 'bg-amber-100',
  },
  {
    icon: '🔐',
    title: 'Fechaduras e Acesso',
    description:
      'Esqueça as chaves. Acesse sua casa com digital, senha ou smartphone. Libere entrada para visitantes à distância.',
    gradient: 'from-blue-50 to-indigo-50',
    border: 'border-blue-100',
    iconBg: 'bg-blue-100',
  },
  {
    icon: '📷',
    title: 'Câmeras e Segurança',
    description:
      'Monitore sua casa em tempo real de qualquer lugar do mundo. Alertas instantâneos no seu celular.',
    gradient: 'from-purple-50 to-violet-50',
    border: 'border-purple-100',
    iconBg: 'bg-purple-100',
  },
  {
    icon: '🔌',
    title: 'Tomadas Inteligentes',
    description:
      'Automatize eletrodomésticos e elimine o consumo fantasma de energia. Desligue tudo de casa com um toque.',
    gradient: 'from-green-50 to-emerald-50',
    border: 'border-green-100',
    iconBg: 'bg-green-100',
  },
  {
    icon: '🪟',
    title: 'Cortinas e Persianas Motorizadas',
    description:
      'Programáveis por horário, sensor ou comando de voz. Luz natural no horário certo, sem esforço.',
    gradient: 'from-sky-50 to-cyan-50',
    border: 'border-sky-100',
    iconBg: 'bg-sky-100',
  },
  {
    icon: '📺',
    title: 'Automação de Controles Remotos',
    description:
      'Seu ar-condicionado, TV e ventilador ficam inteligentes sem precisar trocar nada. Controle tudo pelo celular, por voz ou por rotinas automáticas — com os aparelhos que você já tem em casa.',
    gradient: 'from-rose-50 to-pink-50',
    border: 'border-rose-100',
    iconBg: 'bg-rose-100',
    badge: '✦ Funciona com seus aparelhos atuais',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export default function Services() {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="servicos" className="bg-casaiq-neutral py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
          ref={ref}
        >
          <span className="inline-block text-casaiq-orange font-semibold text-sm uppercase tracking-widest mb-3">
            Nossos Serviços
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-casaiq-blue leading-tight">
            O que a CasaIQ instala
            <br className="hidden sm:block" />
            <span className="text-casaiq-orange"> na sua casa</span>
          </h2>
        </motion.div>

        {/* Grid — 2 cols on tablet, with last card centred if odd */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.2, ease: 'easeOut' } }}
              className={`group relative rounded-2xl border ${s.border} bg-gradient-to-br ${s.gradient} p-8 shadow-md hover:shadow-xl transition-shadow ring-1 ring-inset ring-white/70 cursor-default`}
            >
              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-14 h-14 ${s.iconBg} rounded-2xl text-3xl mb-5 group-hover:scale-110 transition-transform duration-200`}>
                {s.icon}
              </div>

              <h3 className="text-lg font-heading font-bold text-casaiq-blue mb-3 leading-snug">
                {s.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">{s.description}</p>

              {'badge' in s && s.badge && (
                <span className="inline-block mt-4 px-3 py-1 rounded-full text-xs font-semibold" style={{ background: '#FFF8EC', color: '#F5A623' }}>
                  {s.badge}
                </span>
              )}

              {/* Orange accent bar */}
              <div className="absolute bottom-0 left-8 right-8 h-0.5 bg-casaiq-orange/0 group-hover:bg-casaiq-orange/50 transition-colors duration-300 rounded-full" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
