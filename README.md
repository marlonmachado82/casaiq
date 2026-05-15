# CasaIQ — Automação Residencial

Site completo para a **CasaIQ**, empresa de automação residencial em Resende/RJ.
Construído com **Next.js 14 (App Router) + Tailwind CSS + shadcn/ui + Framer Motion**.

---

## Rodando localmente

```bash
cd casaiq
npm install
npm run dev
```

Acesse: [http://localhost:3000](http://localhost:3000)

---

## Deploy no Vercel

```bash
npm install -g vercel   # instale o CLI se necessário
vercel --prod
```

Ou conecte o repositório GitHub ao painel do Vercel em [vercel.com/new](https://vercel.com/new).

---

## Personalizações frequentes

### 1. Número do WhatsApp

Busque pelo texto `5524999999999` em todo o projeto. Ele aparece em:

| Arquivo | Uso |
|---|---|
| `components/Simulator.tsx` | Botão "Enviar estimativa pelo WhatsApp" |
| `components/ContactForm.tsx` | Botão "Prefere chamar no WhatsApp?" |
| `components/Footer.tsx` | Links de redes sociais |

Substitua `5524999999999` pelo número real no formato internacional sem espaços: `55` + DDD + número.

---

### 2. Preços do simulador

Abra `components/Simulator.tsx` e localize a constante `PRECOS` (busque por `PRECOS` no arquivo):

```ts
// PRECOS — to change prices, update these constants
const PRECOS = {
  INTERRUPTOR: 180,   // R$ por interruptor inteligente
  CORTINA:     350,   // R$ por cortina/persiana
  JANELA:      420,   // R$ por janela automatizada
  INSTALACAO:  500,   // Taxa fixa de projeto e instalação
} as const
```

Altere os valores conforme necessário. O simulador recalcula em tempo real.

---

### 3. Integrar envio de e-mail no `/api/contact`

Edite `app/api/contact/route.ts`. Há um comentário `TODO` indicando o ponto de integração:

```ts
// TODO: Integrate email sending here (e.g., Resend, SendGrid, Nodemailer)
// Exemplo com Resend:
// import { Resend } from 'resend'
// const resend = new Resend(process.env.RESEND_API_KEY)
// await resend.emails.send({
//   from: 'CasaIQ <noreply@casaiq.com.br>',
//   to: 'contato@casaiq.com.br',
//   subject: `Nova solicitação - ${data.name}`,
//   text: JSON.stringify(data, null, 2),
// })
```

Bibliotecas recomendadas:
- **[Resend](https://resend.com)** — API moderna, plano gratuito generoso
- **[SendGrid](https://sendgrid.com)** — robusto para volume alto
- **Nodemailer + SMTP** — se preferir controle total

Adicione a variável de ambiente em `.env.local` e no painel do Vercel.

---

### 4. Outros textos e conteúdo

Cada componente é autocontido em `components/`. Os principais arquivos:

| Componente | Seção |
|---|---|
| `components/Navbar.tsx` | Menu de navegação |
| `components/Hero.tsx` | Banner principal |
| `components/ObjectionBreaker.tsx` | "Mais barato do que você pensa" |
| `components/Services.tsx` | Cards de serviços |
| `components/Simulator.tsx` | Simulador interativo |
| `components/HowItWorks.tsx` | Os 3 passos |
| `components/WhyCasaIQ.tsx` | Diferenciais |
| `components/ContactForm.tsx` | Formulário de contato |
| `components/Footer.tsx` | Rodapé |

---

## Paleta de cores

As cores da marca estão definidas em `tailwind.config.ts`:

```ts
'casaiq-blue':       '#0F3460'   // azul principal
'casaiq-orange':     '#F5A623'   // laranja CTA
'casaiq-dark':       '#16213E'   // fundo escuro / hero
'casaiq-blue-light': '#E8F0FE'   // fundo de cards
'casaiq-neutral':    '#F4F6FB'   // fundo geral
```

---

## Estrutura de arquivos

```
casaiq/
├── app/
│   ├── layout.tsx          # fonts, metadata, SEO
│   ├── globals.css         # Tailwind base + variáveis CSS
│   ├── page.tsx            # Página principal
│   └── api/contact/
│       └── route.ts        # API de formulário
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── ObjectionBreaker.tsx
│   ├── Services.tsx
│   ├── Simulator.tsx       # ← altere PRECOS aqui
│   ├── HowItWorks.tsx
│   ├── WhyCasaIQ.tsx
│   ├── ContactForm.tsx
│   └── Footer.tsx
├── hooks/
│   └── use-toast.ts
├── lib/
│   └── utils.ts
├── tailwind.config.ts      # ← paleta CasaIQ aqui
└── next.config.js
```

---

## Requisitos

- Node.js ≥ 18
- npm ≥ 9

---

*Desenvolvido para CasaIQ Automação Residencial — Resende/RJ*
