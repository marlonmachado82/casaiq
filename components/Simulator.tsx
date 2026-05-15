'use client'

import { useRef, useState, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Minus, Plus, MessageSquare, Calendar, Package } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/utils'

// PRECOS — to change prices, update these constants
const PRECOS = {
  INTERRUPTOR: 180,
  CORTINA:     350,
  JANELA:      420,
  HUB_IR:      220,
  INSTALACAO:  500,
} as const

const WA_NUMBER = '5561995774906' // Change your WhatsApp number here

interface SimulatorProps {
  onRequestVisit: (service: string) => void
}

interface StepperProps {
  icon: string
  label: string
  sublabel: string
  value: number
  onChange: (v: number) => void
  unitPrice: number
}

function Stepper({ icon, label, sublabel, value, onChange, unitPrice }: StepperProps) {
  const decrement = () => onChange(Math.max(0, value - 1))
  const increment = () => onChange(Math.min(20, value + 1))

  return (
    <div className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0 gap-4">
      <div className="flex items-start gap-3 flex-1 min-w-0">
        <span className="text-2xl mt-0.5">{icon}</span>
        <div className="min-w-0">
          <p className="font-semibold text-casaiq-blue text-sm leading-snug">{label}</p>
          {sublabel && <p className="text-xs text-gray-400 mt-0.5 leading-tight">{sublabel}</p>}
          <p className="text-xs text-gray-400 mt-0.5">{formatCurrency(unitPrice)} / unid.</p>
        </div>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={decrement}
          disabled={value === 0}
          className="w-9 h-9 rounded-xl border-2 border-gray-200 flex items-center justify-center text-gray-500 hover:border-casaiq-orange hover:text-casaiq-orange disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label={`Remover ${label}`}
        >
          <Minus size={14} />
        </motion.button>
        <AnimatePresence mode="popLayout">
          <motion.span
            key={value}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.15, type: 'spring', stiffness: 500, damping: 30 }}
            className="w-8 text-center font-heading font-bold text-lg text-casaiq-blue tabular-nums"
          >
            {value}
          </motion.span>
        </AnimatePresence>
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={increment}
          disabled={value === 20}
          className="w-9 h-9 rounded-xl bg-casaiq-blue-light border-2 border-transparent flex items-center justify-center text-casaiq-blue hover:bg-casaiq-orange hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label={`Adicionar ${label}`}
        >
          <Plus size={14} />
        </motion.button>
      </div>
    </div>
  )
}

function AnimatedNumber({ value }: { value: number }) {
  return (
    <AnimatePresence mode="popLayout">
      <motion.span
        key={value}
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.2, type: 'spring', stiffness: 400, damping: 28 }}
        className="tabular-nums"
      >
        {formatCurrency(value)}
      </motion.span>
    </AnimatePresence>
  )
}

export default function Simulator({ onRequestVisit }: SimulatorProps) {
  const [switches, setSwitches] = useState(0)
  const [curtains, setCurtains] = useState(0)
  const [windows,  setWindows]  = useState(0)
  const [hubs,     setHubs]     = useState(0)

  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const hasItems = switches + curtains + windows + hubs > 0

  const switchesTotal = switches * PRECOS.INTERRUPTOR
  const curtainsTotal = curtains * PRECOS.CORTINA
  const windowsTotal  = windows  * PRECOS.JANELA
  const hubsTotal     = hubs     * PRECOS.HUB_IR
  const installFee    = hasItems ? PRECOS.INSTALACAO : 0
  const grandTotal    = switchesTotal + curtainsTotal + windowsTotal + hubsTotal + installFee

  const getDominantService = useCallback(() => {
    const opts = [
      { service: 'iluminacao', qty: switches },
      { service: 'cortinas',   qty: curtains },
      { service: 'cortinas',   qty: windows  },
      { service: 'hub-ir',     qty: hubs     },
    ]
    return opts.reduce((a, b) => (b.qty > a.qty ? b : a)).service
  }, [switches, curtains, windows, hubs])

  const handleRequestVisit = () => {
    onRequestVisit(getDominantService())
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })
  }

  const buildWaMessage = () => {
    const lines: string[] = ['Olá! Simulei meu orçamento no site da CasaIQ:']
    if (switches > 0) lines.push(`• ${switches} interruptor${switches > 1 ? 'es' : ''} inteligente${switches > 1 ? 's' : ''}`)
    if (curtains > 0) lines.push(`• ${curtains} cortina${curtains > 1 ? 's' : ''}/persiana${curtains > 1 ? 's' : ''} motorizada${curtains > 1 ? 's' : ''}`)
    if (windows  > 0) lines.push(`• ${windows}  janela${windows  > 1 ? 's' : ''} automatizada${windows  > 1 ? 's' : ''}`)
    if (hubs     > 0) lines.push(`• ${hubs} ambiente${hubs > 1 ? 's' : ''} com automação de controle remoto`)
    lines.push(`\nEstimativa: ${formatCurrency(grandTotal)}`)
    lines.push('Gostaria de agendar a visita técnica gratuita.')
    return encodeURIComponent(lines.join('\n'))
  }

  const waLink = `https://wa.me/${WA_NUMBER}?text=${buildWaMessage()}`

  return (
    <section id="simulador" className="py-24 px-4 bg-gradient-to-br from-casaiq-neutral to-casaiq-blue-light">
      <div className="container mx-auto max-w-6xl" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-casaiq-orange/40 bg-casaiq-orange/10 text-casaiq-orange text-sm font-semibold mb-4">
            <span>✦</span> Gratuito e sem compromisso
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-casaiq-blue leading-tight mb-4">
            Quanto custa automatizar
            <br className="hidden sm:block" />
            <span className="text-casaiq-orange"> a sua casa?</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Selecione os itens desejados e veja uma estimativa na hora.
          </p>
        </motion.div>

        {/* Two-column layout */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start"
        >
          {/* LEFT — Controls */}
          <div className="bg-white rounded-3xl shadow-lg ring-1 ring-gray-100 p-8">
            <div className="flex items-center gap-2 mb-6">
              <Package size={18} className="text-casaiq-orange" />
              <h3 className="font-heading font-bold text-casaiq-blue text-lg">Selecione os itens</h3>
            </div>

            <Stepper
              icon="💡" label="Interruptores inteligentes" sublabel=""
              value={switches} onChange={setSwitches} unitPrice={PRECOS.INTERRUPTOR}
            />
            <Stepper
              icon="🪟" label="Cortinas / persianas motorizadas" sublabel=""
              value={curtains} onChange={setCurtains} unitPrice={PRECOS.CORTINA}
            />
            <Stepper
              icon="🏠" label="Janelas automatizadas" sublabel=""
              value={windows} onChange={setWindows} unitPrice={PRECOS.JANELA}
            />
            <Stepper
              icon="📺" label="Ambientes com controle remoto" sublabel="TV, ar-condicionado, ventilador, home theater..."
              value={hubs} onChange={setHubs} unitPrice={PRECOS.HUB_IR}
            />

            <p className="mt-6 text-xs text-gray-400 italic leading-relaxed">
              * Taxa fixa de projeto e instalação: {formatCurrency(PRECOS.INSTALACAO)} (incluída na estimativa quando ao menos 1 item for selecionado)
            </p>
          </div>

          {/* RIGHT — Result (sticky on desktop) */}
          <div className="lg:sticky lg:top-28">
            <div className="bg-white rounded-3xl shadow-xl ring-1 ring-gray-100 overflow-hidden">
              {/* Card header */}
              <div className="bg-casaiq-blue px-6 py-4">
                <p className="text-white/70 text-xs font-semibold uppercase tracking-wider">Estimativa em tempo real</p>
                <p className="text-white font-heading font-extrabold text-2xl mt-1">
                  <AnimatedNumber value={grandTotal} />
                </p>
              </div>

              <div className="p-6">
                <AnimatePresence mode="wait">
                  {!hasItems ? (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center py-8 text-center"
                    >
                      <div className="text-5xl mb-3">🏠</div>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        Adicione itens ao lado<br />para ver sua estimativa
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="breakdown"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="space-y-3"
                    >
                      {/* Breakdown rows */}
                      {switches > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">
                            💡 {switches}× interruptor{switches > 1 ? 'es' : ''} × {formatCurrency(PRECOS.INTERRUPTOR)}
                          </span>
                          <span className="font-semibold text-casaiq-blue tabular-nums">
                            {formatCurrency(switchesTotal)}
                          </span>
                        </div>
                      )}
                      {curtains > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">
                            🪟 {curtains}× cortina{curtains > 1 ? 's' : ''} × {formatCurrency(PRECOS.CORTINA)}
                          </span>
                          <span className="font-semibold text-casaiq-blue tabular-nums">
                            {formatCurrency(curtainsTotal)}
                          </span>
                        </div>
                      )}
                      {windows > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">
                            🏠 {windows}× janela{windows > 1 ? 's' : ''} × {formatCurrency(PRECOS.JANELA)}
                          </span>
                          <span className="font-semibold text-casaiq-blue tabular-nums">
                            {formatCurrency(windowsTotal)}
                          </span>
                        </div>
                      )}
                      {hubs > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">
                            📺 {hubs}× ambiente{hubs > 1 ? 's' : ''} (hub IR) × {formatCurrency(PRECOS.HUB_IR)}
                          </span>
                          <span className="font-semibold text-casaiq-blue tabular-nums">
                            {formatCurrency(hubsTotal)}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between text-sm border-t border-dashed border-gray-200 pt-3">
                        <span className="text-gray-500">🔧 Projeto e instalação</span>
                        <span className="font-semibold text-casaiq-blue tabular-nums">
                          {formatCurrency(PRECOS.INSTALACAO)}
                        </span>
                      </div>
                      <div className="flex justify-between border-t-2 border-casaiq-blue/20 pt-3">
                        <span className="font-heading font-bold text-casaiq-blue">ESTIMATIVA TOTAL</span>
                        <motion.span
                          key={grandTotal}
                          initial={{ scale: 1.15, color: '#F5A623' }}
                          animate={{ scale: 1, color: '#0F3460' }}
                          transition={{ duration: 0.3 }}
                          className="font-heading font-extrabold text-lg tabular-nums"
                        >
                          {formatCurrency(grandTotal)}
                        </motion.span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Disclaimer */}
                <p className="mt-4 text-xs text-gray-400 italic leading-relaxed border-t border-gray-100 pt-4">
                  Esta é uma estimativa indicativa. O valor final pode variar conforme a visita técnica gratuita, que confirma as condições do imóvel.
                </p>

                {/* CTAs */}
                <div className="mt-5 space-y-3">
                  <Button
                    size="lg"
                    onClick={handleRequestVisit}
                    className="w-full font-bold shadow-lg shadow-orange-200"
                  >
                    <Calendar size={16} className="mr-2" />
                    Solicitar visita técnica gratuita →
                  </Button>
                  <Button
                    size="default"
                    variant="outline"
                    asChild
                    className="w-full border-green-500 text-green-600 hover:bg-green-50 rounded-xl"
                  >
                    <a href={waLink} target="_blank" rel="noopener noreferrer">
                      <MessageSquare size={16} className="mr-2" />
                      Enviar estimativa pelo WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
