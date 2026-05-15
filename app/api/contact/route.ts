import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const contactSchema = z.object({
  name:     z.string().min(3),
  whatsapp: z.string().min(10),
  bairro:   z.string().min(2),
  service:  z.string().min(1),
  message:  z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = contactSchema.parse(body)

    // TODO: Integrate email sending here (e.g., Resend, SendGrid, Nodemailer)
    // Example: await sendEmail({ to: 'contato@casaiq.com.br', subject: 'Nova solicitação', data })
    console.log('[CasaIQ] Nova solicitação de contato:', {
      ...data,
      timestamp: new Date().toISOString(),
    })

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error('[CasaIQ] Erro no formulário:', error)
    return NextResponse.json({ success: false, error: 'Dados inválidos' }, { status: 400 })
  }
}
