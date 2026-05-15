import type { Metadata } from 'next'
import { Montserrat, Open_Sans } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/toaster'

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['400', '600', '700', '800', '900'],
  display: 'swap',
})

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-open-sans',
  weight: ['400', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'CasaIQ — Automação Residencial em Resende/RJ',
  description:
    'Automação residencial acessível para quem mora em Resende e região do Sul Fluminense. Iluminação inteligente, fechaduras, câmeras, cortinas motorizadas. A partir de R$ 1.000.',
  keywords: [
    'automação residencial', 'Resende RJ', 'casa inteligente',
    'iluminação inteligente', 'persiana motorizada', 'fechadura inteligente',
    'Sul Fluminense', 'smarthome', 'home automation',
  ],
  openGraph: {
    title: 'CasaIQ — Automação Residencial em Resende/RJ',
    description: 'Sua casa mais inteligente, do seu jeito. Automação residencial acessível para o Sul Fluminense.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'CasaIQ',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CasaIQ — Automação Residencial em Resende/RJ',
    description: 'Sua casa mais inteligente, do seu jeito.',
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%230F3460'/><text x='50%25' y='56%25' font-family='Arial Black,sans-serif' font-size='14' font-weight='900' fill='%23F5A623' text-anchor='middle' dominant-baseline='middle'>CQ</text></svg>",
        type: 'image/svg+xml',
      },
    ],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${montserrat.variable} ${openSans.variable}`}>
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
