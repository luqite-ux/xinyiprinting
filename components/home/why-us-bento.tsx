import { Cog, Factory, Globe, Layers, Truck } from 'lucide-react'
import { Check } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { WHY } from '@/lib/data'
import { cn } from '@/lib/utils'

const ICONS = [Factory, Layers, Cog, Truck, Globe]
const SPAN_CLASSES = [
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-3',
  'md:col-span-2 lg:col-span-3',
]

export function WhyUsBento() {
  return (
    <section id="home-why-us-bento" className="border-t border-border/60 bg-white py-16 lg:py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Why Xinyi" title="A factory built around manuals and labels" />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {WHY.map((w, i) => {
            const Icon = ICONS[i]
            return (
              <Reveal key={w.title} delay={i * 70} className={cn('flex', SPAN_CLASSES[i])}>
                <article
                  tabIndex={0}
                  className="group flex w-full flex-col justify-between rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none motion-reduce:hover:translate-y-0 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="text-right text-xs font-semibold uppercase tracking-widest text-primary">{w.kicker}</span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold leading-snug text-foreground text-balance">{w.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{w.body}</p>
                  </div>
                  {w.points.length > 0 && (
                    <ul className="mt-5 space-y-2 border-t border-border/60 pt-4 text-sm text-foreground/85">
                      {w.points.map((p) => (
                        <li key={p} className="flex items-start gap-2">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
