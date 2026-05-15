'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/utils'

const priceCards = [
  {
    icon: '💡',
    title: 'Um interruptor inteligente',
    value: formatCurrency(180),
    detail: 'Controle pelo celular, por voz ou programado. Instalado.',
    accent: '#F5A623',
    bg: 'from-orange-50 to-amber-50',
    border: 'border-orange-100',
  },
  {
    icon: '🪟',
    title: 'Uma persiana motorizada',
    value: formatCurrency(350),
    detail: 'Abre e fecha sozinha. Programável por horário ou sensor de luz.',
    accent: '#0F3460',
    bg: 'from-blue-50 to-indigo-50',
    border: 'border-blue-100',
    featured: true,
  },
  {
    icon: '🛋️',
    title: 'Kit sala completa',
    value: formatCurrency(1000),
    detail: 'Iluminação + tomada inteligente + persiana. Sala transformada.',
    accent: '#34D399',
    bg: 'from-emerald-50 to-teal-50',
    border: 'border-emerald-100',
  },
  {
    icon: '📺',
    title: 'Automação de controles remotos',
    value: formatCurrency(220),
    detail: 'Um hub por ambiente. Seu ar, sua TV e seu ventilador obedecem o app, a voz ou o horário que você programar.',
    accent: '#F5A623',
    bg: 'from-rose-50 to-pink-50',
    border: 'border-rose-100',
  },
]

export default function ObjectionBreaker() {
  const ref  = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const scrollToSimulator = () =>
    document.getElementById('simulador')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="bg-white py-24 px-4">
      <div className="container mx-auto max-w-6xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-casaiq-blue mb-4 leading-tight">
            Automatizar sua casa custa menos
            <br className="hidden sm:block" />
            <span className="text-casaiq-orange"> do que você imagina</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            A maioria das pessoas acha que automação residencial é coisa de mansão.{' '}
            <strong className="text-gray-700">A CasaIQ mudou isso.</strong>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {priceCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className={`relative rounded-2xl border ${card.border} bg-gradient-to-br ${card.bg} p-8 shadow-md hover:shadow-xl transition-shadow ring-1 ring-inset ring-white/60 ${card.featured ? 'ring-2 ring-casaiq-blue/20 shadow-lg' : ''}`}
            >
              {card.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-casaiq-blue text-white text-xs font-bold px-4 py-1 rounded-full shadow">
                  Mais popular
                </span>
              )}
              <div className="text-4xl mb-4">{card.icon}</div>
              <h3 className="text-lg font-heading font-bold text-casaiq-blue mb-2">{card.title}</h3>
              <p className="text-3xl font-heading font-extrabold mb-3" style={{ color: card.accent }}>
                A partir de {card.value}
              </p>
              <p className="text-sm text-gray-500 leading-relaxed">{card.detail}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="text-center flex flex-col items-center gap-4"
        >
          <p className="text-gray-500 text-base">
            Quer saber quanto custaria na sua casa?{' '}
            <ArrowRight className="inline-block ml-1" size={16} />
          </p>
          <Button size="lg" onClick={scrollToSimulator} className="shadow-xl shadow-orange-200">
            Usar o simulador gratuito
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
