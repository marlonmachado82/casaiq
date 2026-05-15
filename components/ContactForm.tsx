'use client'

import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { MapPin, Clock, MessageSquare, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'
import { formatPhone } from '@/lib/utils'

const WA_NUMBER = '5561995774906' // Change your WhatsApp number here

const serviceOptions = [
  { value: 'iluminacao',  label: 'Iluminação inteligente' },
  { value: 'fechaduras',  label: 'Fechaduras e acesso' },
  { value: 'cameras',     label: 'Câmeras e segurança' },
  { value: 'tomadas',     label: 'Tomadas inteligentes' },
  { value: 'cortinas',    label: 'Cortinas e persianas' },
  { value: 'hub-ir',     label: 'Automação de controles remotos (TV, ar, ventilador)' },
  { value: 'tudo',        label: 'Quero automatizar tudo' },
  { value: 'consultoria', label: 'Não sei ainda — quero uma consultoria' },
]

const schema = z.object({
  name:     z.string().min(3,  'Nome deve ter ao menos 3 caracteres'),
  whatsapp: z.string().min(14, 'Informe um número de WhatsApp válido'),
  bairro:   z.string().min(2,  'Informe seu bairro ou cidade'),
  service:  z.string().min(1,  'Selecione um serviço de interesse'),
  message:  z.string().optional(),
})
type FormData = z.infer<typeof schema>

interface ContactFormProps {
  preSelectedService?: string
}

export default function ContactForm({ preSelectedService }: ContactFormProps) {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { toast } = useToast()

  const { register, handleSubmit, setValue, watch, reset, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const serviceValue = watch('service')

  // Pre-select service when coming from simulator
  useEffect(() => {
    if (preSelectedService) {
      setValue('service', preSelectedService, { shouldValidate: false })
    }
  }, [preSelectedService, setValue])

  // Mask phone input
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.target.value = formatPhone(e.target.value)
    register('whatsapp').onChange(e)
  }

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Server error')
      toast({
        variant: 'success' as any,
        title: '🎉 Recebemos sua solicitação!',
        description: 'Entraremos em contato em até 2 horas.',
      })
      reset()
    } catch {
      toast({
        variant: 'destructive',
        title: 'Ops! Algo deu errado.',
        description: 'Tente novamente ou nos chame no WhatsApp.',
      })
    }
  }

  return (
    <section id="contato" className="bg-casaiq-neutral py-24 px-4">
      <div className="container mx-auto max-w-5xl" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-casaiq-orange font-semibold text-sm uppercase tracking-widest mb-3">
            Contato
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-casaiq-blue leading-tight mb-4">
            Agende sua visita técnica
            <span className="text-casaiq-orange"> gratuita</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Sem compromisso. Respondemos em até 2 horas.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10 items-start"
        >
          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-white rounded-3xl shadow-lg ring-1 ring-gray-100 p-8 space-y-5"
            noValidate
          >
            {/* Name */}
            <div className="space-y-1.5">
              <Label htmlFor="name">Nome completo *</Label>
              <Input
                id="name"
                placeholder="Seu nome"
                {...register('name')}
                className={errors.name ? 'border-red-400 focus-visible:ring-red-400' : ''}
              />
              {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
            </div>

            {/* WhatsApp */}
            <div className="space-y-1.5">
              <Label htmlFor="whatsapp">WhatsApp *</Label>
              <Input
                id="whatsapp"
                placeholder="(24) 99999-9999"
                inputMode="tel"
                maxLength={15}
                {...register('whatsapp')}
                onChange={handlePhoneChange}
                className={errors.whatsapp ? 'border-red-400 focus-visible:ring-red-400' : ''}
              />
              {errors.whatsapp && <p className="text-xs text-red-500">{errors.whatsapp.message}</p>}
            </div>

            {/* Bairro */}
            <div className="space-y-1.5">
              <Label htmlFor="bairro">Bairro / Cidade *</Label>
              <Input
                id="bairro"
                placeholder="Ex: Centro, Resende · Itatiaia · Porto Real"
                {...register('bairro')}
                className={errors.bairro ? 'border-red-400 focus-visible:ring-red-400' : ''}
              />
              {errors.bairro && <p className="text-xs text-red-500">{errors.bairro.message}</p>}
            </div>

            {/* Service select */}
            <div className="space-y-1.5">
              <Label htmlFor="service">Serviço de interesse *</Label>
              <Select
                value={serviceValue || ''}
                onValueChange={v => setValue('service', v, { shouldValidate: true })}
              >
                <SelectTrigger
                  id="service"
                  className={errors.service ? 'border-red-400 focus:ring-red-400' : ''}
                >
                  <SelectValue placeholder="Selecione um serviço" />
                </SelectTrigger>
                <SelectContent>
                  {serviceOptions.map(opt => (
                    <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.service && <p className="text-xs text-red-500">{errors.service.message}</p>}
            </div>

            {/* Message */}
            <div className="space-y-1.5">
              <Label htmlFor="message">Mensagem / observações <span className="text-gray-400 font-normal">(opcional)</span></Label>
              <Textarea
                id="message"
                placeholder="Ex: Tenho um apartamento com 2 quartos, quero iluminação na sala e no quarto..."
                rows={4}
                {...register('message')}
              />
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="w-full font-bold shadow-lg shadow-orange-200"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={16} className="mr-2 animate-spin" />
                  Enviando...
                </>
              ) : (
                'Solicitar visita gratuita'
              )}
            </Button>
          </form>

          {/* Info sidebar */}
          <div className="space-y-5">
            {/* WhatsApp CTA */}
            <motion.a
              href={`https://wa.me/${WA_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-4 bg-green-500 text-white rounded-2xl p-5 shadow-lg shadow-green-200 hover:bg-green-600 transition-colors"
            >
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                <MessageSquare size={22} />
              </div>
              <div>
                <p className="font-bold text-sm">Prefere chamar no WhatsApp?</p>
                <p className="text-green-100 text-xs mt-0.5">Clique aqui para conversar agora</p>
              </div>
            </motion.a>

            {/* Hours */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-3">
              <div className="flex items-center gap-3 text-casaiq-blue">
                <div className="w-9 h-9 bg-casaiq-blue-light rounded-xl flex items-center justify-center shrink-0">
                  <Clock size={16} />
                </div>
                <div>
                  <p className="font-semibold text-sm">Horário de atendimento</p>
                  <p className="text-xs text-gray-500 mt-0.5">Seg – Sex: 8h às 18h</p>
                  <p className="text-xs text-gray-500">Sábado: 8h às 12h</p>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
              <div className="flex items-center gap-3 text-casaiq-blue">
                <div className="w-9 h-9 bg-casaiq-blue-light rounded-xl flex items-center justify-center shrink-0">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="font-semibold text-sm">Área de atendimento</p>
                  <p className="text-xs text-gray-500 mt-0.5">Resende/RJ</p>
                  <p className="text-xs text-gray-500">e toda a região do Sul Fluminense</p>
                </div>
              </div>
            </div>

            {/* Reassurance */}
            <div className="bg-casaiq-blue-light rounded-2xl p-5 text-center">
              <p className="text-casaiq-blue text-sm font-semibold">
                🔒 Seus dados são confidenciais
              </p>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                Não enviamos spam. Usamos suas informações apenas para entrar em contato sobre o orçamento.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
