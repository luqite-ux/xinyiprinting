'use client'

import { useState } from 'react'
import { ZoomIn } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { CERTS, type CertItem } from '@/lib/data'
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
                      cert.id === 'rohs-attestation' ? 'object-contain bg-white p-2' : 'object-cover',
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
