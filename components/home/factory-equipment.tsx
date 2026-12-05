import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { EQUIPMENT, IMG } from '@/lib/data'
import { R2 } from '@/lib/r2-assets'

const CARDS = [
  { src: IMG.entrance, title: 'Factory entrance', text: 'Units 102 & 103, Building 13, Hefei', alt: 'Factory entrance with company signage' },
  { src: IMG.rotary, title: 'Rotary label press', text: 'Six-color roll-to-roll label printing', alt: 'Rotary label press in the label workshop' },
  { src: R2.company.digitalColorPress, title: 'Digital color press', text: 'High-speed color and mono digital lines', alt: 'High-speed digital color printing press in the digital workshop' },
  { src: IMG.offset, title: 'Post-press & offset line', text: 'Offset printing feeding binding and finishing', alt: 'Offset press with control platform' },
]

export function FactoryEquipment() {
  return (
    <section id="home-factory-equipment" className="bg-ink py-16 text-ink-foreground lg:py-24">
      <div className="container-x">
        <SectionHeading invert eyebrow="Factory" title="Real workshops, real machinery" description="Printing, die-cutting, folding and binding all happen inside our Hefei plant." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <figure className="group relative aspect-[4/5] overflow-hidden rounded-xl">
                <img src={c.src || '/placeholder.svg'} alt={c.alt} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" aria-hidden="true" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-lg font-bold">{c.title}</p>
                  <p className="mt-1 text-sm text-slate-300">{c.text}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EQUIPMENT.map((e) => (
            <li key={e.name} className="rounded-xl border border-white/10 bg-white/5 p-5">
              <p className="font-display text-2xl font-bold text-primary-foreground"><span className="text-white">{e.qty}</span></p>
              <p className="mt-1 text-sm font-semibold">{e.name}</p>
              <p className="mt-0.5 text-xs text-slate-400">{e.note}</p>
            </li>
          ))}
        </ul>
        <Link href="/factory" className="mt-8 inline-flex items-center gap-2 font-semibold text-white hover:text-slate-300">
          Tour the factory <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  )
}
