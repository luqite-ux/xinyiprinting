import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LightboxGallery } from '@/components/site/lightbox-gallery'
import { PageHero } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'
import { EQUIPMENT, FACTORY_GALLERY, LINES, WORKSHOPS } from '@/lib/data'

export const metadata: Metadata = {
  alternates: { canonical: '/factory' },
  title: 'Factory & Equipment',
  description: 'Tour Hefei Xinyi Printing 3,600 m² plant, six standardized workshops, four lines and 80% automated printing fleet.',
}

export default function FactoryPage() {
  const groups = Array.from(new Set(FACTORY_GALLERY.map((g) => g.group)))

  return (
    <>
      <PageHero
        title="Factory & Equipment"
        description="A 3,600 m² plant in Hefei, Anhui housing six standardized workshops, four production lines and 80% automated printing and finishing machinery."
        crumbs={[{ label: 'Factory' }]}
      />

      <section className="py-12 lg:py-16">
        <div className="container-x">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Core Printing &amp; Finishing Fleet</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EQUIPMENT.map((e, i) => (
              <Reveal key={e.name} delay={i * 70}>
                <div className="h-full rounded-xl border border-border bg-card p-6">
                  <p className="font-display text-3xl font-extrabold text-primary">{e.qty}</p>
                  <h3 className="mt-2 font-display text-lg font-bold">{e.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{e.note}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <h2 className="mt-14 font-display text-2xl font-bold sm:text-3xl">Six Standardized Workshops</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {WORKSHOPS.map((w, i) => (
              <Reveal key={w.name} delay={(i % 3) * 70}>
                <div className="h-full rounded-xl border border-border bg-muted/50 p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">Workshop 0{i + 1}</p>
                  <h3 className="mt-1 font-display text-lg font-bold">{w.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <h2 className="mt-14 font-display text-2xl font-bold sm:text-3xl">Four Standardized Production Lines</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {LINES.map((l, i) => (
              <div key={l.name} className="rounded-xl border border-border bg-card p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">Line 0{i + 1}</p>
                <h3 className="mt-1 font-display text-lg font-bold">{l.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{l.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted py-12 lg:py-16">
        <div className="container-x space-y-12">
          <div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Workshop &amp; Equipment Gallery</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Click any real workshop photograph to enlarge. All 11 press and post-press stations inside our Hefei facility.
            </p>
          </div>
          {groups.map((grp) => {
            const items = FACTORY_GALLERY.filter((x) => x.group === grp).map((x) => ({
              src: x.src,
              alt: x.title,
              caption: `${x.title} — ${x.caption}`,
            }))
            return (
              <div key={grp}>
                <h3 className="font-display text-xl font-bold text-foreground">{grp}</h3>
                <LightboxGallery items={items} className="mt-4" />
              </div>
            )
          })}
          <div className="pt-4">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary-hover">
              <Link href="/contact">
                Schedule a Sample Run or Quote <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
