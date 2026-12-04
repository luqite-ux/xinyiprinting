import { Cog, Factory, Globe, Layers, Truck } from 'lucide-react'
import { Check } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { WHY } from '@/lib/data'
import { cn } from '@/lib/utils'

const ICONS = [Factory, Layers, Cog, Truck, Globe]
const LAYOUT = [
  'lg:col-span-3 lg:row-span-2 bg-ink text-ink-foreground border-ink',
  'lg:col-span-3 bg-card',
  'lg:col-span-3 bg-card',
  'lg:col-span-3 bg-secondary',
  'lg:col-span-3 bg-primary text-primary-foreground border-primary',
]

export function WhyUsBento() {
  return (
    <section id="home-why-us-bento" className="bg-muted py-16 lg:py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Why Xinyi" title="A factory built around manuals and labels" />
        <div className="mt-10 grid gap-4 lg:grid-cols-6">
          {WHY.map((w, i) => {
            const Icon = ICONS[i]
            const dark = i === 0 || i === 4
            return (
              <Reveal key={w.title} delay={i * 80} className={cn('flex', LAYOUT[i].split(' ').filter((c) => c.startsWith('lg:')).join(' '))}>
                <article
                  tabIndex={0}
                  className={cn(
                    'group flex w-full flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none motion-reduce:hover:translate-y-0 sm:p-8',
                    LAYOUT[i].split(' ').filter((c) => !c.startsWith('lg:')).join(' '),
                    i === 0 && 'justify-between',
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className={cn('flex size-11 items-center justify-center rounded-lg', dark ? 'bg-white/15' : 'bg-primary/10 text-primary')}>
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className={cn('text-xs font-semibold uppercase tracking-widest', dark ? 'text-white/70' : 'text-primary')}>{w.kicker}</span>
                    </div>
                    <h3 className={cn('mt-6 font-display font-bold leading-tight text-balance', i === 0 ? 'text-3xl sm:text-4xl' : 'text-xl')}>{w.title}</h3>
                    <p className={cn('mt-3 text-sm leading-relaxed sm:text-base', dark ? 'text-white/80' : 'text-muted-foreground')}>{w.body}</p>
                  </div>
                  <ul className="mt-5 grid grid-rows-[1fr] gap-y-2 text-sm md:grid-rows-[0fr] md:opacity-0 md:transition-all md:duration-300 md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100 md:group-focus-visible:opacity-100 md:max-h-0 md:overflow-hidden md:group-hover:max-h-32 md:group-focus-visible:max-h-32 motion-reduce:md:max-h-none motion-reduce:md:opacity-100">
                    {w.points.map((p) => (
                      <li key={p} className="flex items-start gap-2">
                        <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
