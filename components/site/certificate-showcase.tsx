'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Award, ZoomIn } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { CERTS, PATENT_CERTS, type CertItem } from '@/lib/data'
import { Reveal } from '@/components/site/reveal'
import { cn } from '@/lib/utils'

export function CertificateShowcase({ detailed = false }: { detailed?: boolean }) {
  const [active, setActive] = useState<CertItem | null>(null)
  const [showSecondary, setShowSecondary] = useState(false)

  return (
    <>
      <ul className={cn('grid gap-6', detailed ? 'lg:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-4')}>
        {CERTS.map((cert, i) => (
          <li key={cert.id} className="h-full">
            <Reveal delay={i * 75} className="h-full">
              <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:hover:translate-y-0">
                <button
                  type="button"
                  onClick={() => {
                    setShowSecondary(false)
                    setActive(cert)
                  }}
                  aria-label={`Zoom ${cert.title}`}
                  className="group relative aspect-[4/3] overflow-hidden bg-slate-50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <img
                    src={cert.image}
                    alt={`${cert.title} — ${cert.number}`}
                    loading="lazy"
                    className={cn(
                      'size-full transition-transform duration-500 group-hover:scale-105',
                      cert.id === 'rohs' ? 'object-contain bg-white p-2' : 'object-cover',
                    )}
                  />
                  <span className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-white/95 text-slate-900 shadow">
                    <ZoomIn className="size-4" aria-hidden="true" />
                  </span>
                </button>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold text-foreground">{cert.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-primary">{cert.number}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{cert.detail}</p>
                  {detailed && (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{cert.description}</p>
                  )}
                  {detailed && cert.secondaryImage && (
                    <button
                      type="button"
                      onClick={() => {
                        setShowSecondary(true)
                        setActive(cert)
                      }}
                      className="mt-4 inline-flex items-center gap-2 self-start rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
                    >
                      <img src={cert.secondaryImage} alt={cert.secondaryLabel || cert.title} className="size-6 rounded object-cover" />
                      View {cert.secondaryLabel || 'additional view'}
                    </button>
                  )}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      {!detailed && (
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-card px-6 py-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Award className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-base font-bold text-foreground">
                10 Granted CNIPA Utility Model Patents
              </p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                Proprietary printing, ink drying, gluing, creasing, hot foil stamping, lamination and binding equipment patents held by Hefei Xinyi Printing Co., Ltd.
              </p>
            </div>
          </div>
          <Link
            href="/certifications#patents"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-primary/30 bg-primary/5 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            View All 10 Patents
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      )}

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-w-[calc(100vw-1.5rem)] sm:max-w-4xl">
          <DialogTitle>{active?.title}</DialogTitle>
          <DialogDescription>
            {active?.number} · {active?.detail}
          </DialogDescription>
          {active && (
            <div className="space-y-4">
              <img
                src={showSecondary && active.secondaryImage ? active.secondaryImage : active.image}
                alt={active.title}
                className="max-h-[70vh] w-full rounded bg-slate-50 object-contain"
              />
              {active.secondaryImage && (
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setShowSecondary(false)}
                    className={cn(
                      'rounded-md border px-3 py-1.5 text-xs font-semibold',
                      !showSecondary ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-foreground',
                    )}
                  >
                    Primary scan
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSecondary(true)}
                    className={cn(
                      'rounded-md border px-3 py-1.5 text-xs font-semibold',
                      showSecondary ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-foreground',
                    )}
                  >
                    {active.secondaryLabel || 'Additional view'}
                  </button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}

export function PatentShowcase() {
  const [active, setActive] = useState<CertItem | null>(null)

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {PATENT_CERTS.map((patent, i) => (
          <li key={patent.id} className="h-full">
            <Reveal delay={Math.min(i * 50, 250)} className="h-full">
              <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:hover:translate-y-0">
                <button
                  type="button"
                  onClick={() => setActive(patent)}
                  aria-label={`Zoom ${patent.title}`}
                  className="group relative aspect-[3/4] overflow-hidden bg-white p-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <img
                    src={patent.image}
                    alt={`${patent.title} — ${patent.number}`}
                    loading="lazy"
                    className="size-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-2.5 top-2.5 flex size-8 items-center justify-center rounded-full bg-white/95 text-slate-900 shadow">
                    <ZoomIn className="size-3.5" aria-hidden="true" />
                  </span>
                </button>
                <div className="flex flex-1 flex-col border-t border-border/60 p-4">
                  <h3 className="font-display text-sm font-bold leading-snug text-foreground">
                    {patent.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-xs font-semibold text-primary">
                    {patent.number}
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {patent.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-w-[calc(100vw-1.5rem)] sm:max-w-3xl">
          <DialogTitle>{active?.title}</DialogTitle>
          <DialogDescription>
            {active?.number} · {active?.detail}
          </DialogDescription>
          {active && (
            <div className="space-y-3">
              <img
                src={active.image}
                alt={`${active.title} — ${active.number}`}
                className="max-h-[75vh] w-full rounded bg-slate-50 object-contain"
              />
              <p className="text-sm text-muted-foreground">{active.description}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
