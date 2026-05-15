import { Instagram, Facebook, MessageSquare } from 'lucide-react'

const WA_NUMBER = '5561995774906' // Change your WhatsApp number here

const serviceLinks = [
  'Iluminação Inteligente',
  'Fechaduras e Acesso',
  'Câmeras e Segurança',
  'Tomadas Inteligentes',
  'Cortinas e Persianas',
]

const quickLinks = [
  { label: 'Início',          href: '#inicio' },
  { label: 'Serviços',        href: '#servicos' },
  { label: 'Simulador',       href: '#simulador' },
  { label: 'Como Funciona',   href: '#como-funciona' },
  { label: 'Contato',         href: '#contato' },
]

function LogoIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 3L2 14h4v15h8v-9h4v9h8V14h4L16 3z" fill="white" opacity="0.9" />
      <circle cx="16" cy="14" r="3" fill="#F5A623" />
    </svg>
  )
}

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-casaiq-dark text-white border-t border-white/10">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div className="md:col-span-1 space-y-5">
            <button onClick={() => scrollTo('#inicio')} className="flex items-center gap-2 group">
              <LogoIcon />
              <span className="text-xl font-heading font-extrabold">
                <span className="text-white">Casa</span>
                <span className="text-casaiq-orange">IQ</span>
              </span>
            </button>
            <p className="text-sm text-white/50 leading-relaxed max-w-[200px]">
              Sua casa mais inteligente, do seu jeito.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram CasaIQ"
                className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white/60 hover:bg-casaiq-orange hover:text-white transition-all duration-200"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook CasaIQ"
                className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white/60 hover:bg-blue-600 hover:text-white transition-all duration-200"
              >
                <Facebook size={16} />
              </a>
              <a
                href={`https://wa.me/${WA_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp CasaIQ"
                className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white/60 hover:bg-green-500 hover:text-white transition-all duration-200"
              >
                <MessageSquare size={16} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-white/90 text-sm uppercase tracking-widest">Serviços</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map(s => (
                <li key={s}>
                  <button
                    onClick={() => scrollTo('#servicos')}
                    className="text-sm text-white/50 hover:text-casaiq-orange transition-colors text-left"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-white/90 text-sm uppercase tracking-widest">Links Rápidos</h4>
            <ul className="space-y-2.5">
              {quickLinks.map(l => (
                <li key={l.href}>
                  <button
                    onClick={() => scrollTo(l.href)}
                    className="text-sm text-white/50 hover:text-casaiq-orange transition-colors text-left"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-white/90 text-sm uppercase tracking-widest">Contato</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`https://wa.me/${WA_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/50 hover:text-casaiq-orange transition-colors flex items-center gap-2"
                >
                  <MessageSquare size={13} /> WhatsApp
                </a>
              </li>
              <li className="text-sm text-white/50">
                📍 Resende/RJ
                <br />
                <span className="text-white/35 text-xs">Sul Fluminense</span>
              </li>
              <li className="text-sm text-white/50">
                🕐 Seg–Sex: 8h–18h
                <br />
                <span className="text-white/35 text-xs">Sáb: 8h–12h</span>
              </li>
            </ul>

            {/* Simulator CTA */}
            <button
              onClick={() => scrollTo('#simulador')}
              className="inline-flex items-center gap-1.5 text-xs text-casaiq-orange font-semibold hover:underline"
            >
              Simular orçamento gratuito →
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/35 text-center sm:text-left">
            © 2025 CasaIQ Automação Residencial · Resende/RJ
          </p>
          <p className="text-xs text-white/25 text-center sm:text-right">
            Tecnologia acessível para o Sul Fluminense
          </p>
        </div>
      </div>
    </footer>
  )
}
