'use client'

import { Check } from 'lucide-react'
import { Reveal } from '@/components/ui/reveal'
import { PillButton } from '@/components/ui/pill-button'
import {
  TextureCard,
  TextureCardContent,
  TextureCardFooter,
  TextureSeparator,
} from '@/components/ui/texture-card'

const WHATSAPP_URL =
  'https://wa.me/543775439981?text=Hola%20quiero%20empezar%20con%20Gymple'

const included = [
  'Alumnos, usuarios y sedes ilimitados',
  'Agentes de IA para armar rutinas y ejercicios',
  'Recordatorios automáticos por WhatsApp y email',
  'Cobros, membresías, asistencias y finanzas',
  'Rutinas digitales y seguimiento de progreso',
  'Soporte por WhatsApp',
]

export function Pricing() {
  return (
    <section id="precio" className="px-4 py-10 md:py-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Precio
          </p>
          <h2 className="mt-3 max-w-2xl text-balance font-heading text-3xl font-extrabold md:text-4xl">
            Un solo plan. Todo incluido.
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
            Sin límites de alumnos, usuarios ni sedes. Un único pago mensual con
            todo lo que necesitás para gestionar tu gimnasio.
          </p>
        </Reveal>

        <Reveal delay={1}>
          <TextureCard className="mt-10 max-w-4xl">
            <TextureCardContent className="p-6 md:p-10">
              <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-start">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                    Plan único
                  </p>
                  <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-neutral-900 dark:text-neutral-100">
                    <span className="font-heading text-5xl font-extrabold tabular-nums md:text-6xl">
                      $25.000
                    </span>
                    <span className="text-base font-semibold text-muted-foreground">
                      ARS / mes
                    </span>
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    Un pago por mes de $25.000 ARS. Todo ilimitado: agentes de IA
                    para rutinas y ejercicios, recordatorios por WhatsApp y email,
                    y toda la gestión del gimnasio en una sola plataforma.
                  </p>
                </div>

                <div>
                  <h3 className="font-heading text-lg font-extrabold text-neutral-900 dark:text-neutral-100">
                    Todo lo incluido
                  </h3>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-1">
                    {included.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                          <Check className="size-3.5" strokeWidth={3} aria-hidden />
                        </span>
                        <span className="text-foreground/80">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TextureCardContent>

            <TextureSeparator />

            <TextureCardFooter className="flex-col items-start gap-4 p-6 md:flex-row md:items-center md:justify-between md:p-10">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                <PillButton href={WHATSAPP_URL} target="_blank" variant="accent">
                  Empezar ahora
                </PillButton>
                <span className="text-xs font-medium text-muted-foreground">
                  14 días de prueba gratis. Sin tarjeta.
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Sin costo de instalación. Precio en pesos argentinos.
              </p>
            </TextureCardFooter>
          </TextureCard>
        </Reveal>
      </div>
    </section>
  )
}
