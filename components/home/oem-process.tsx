import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { PROCESS } from '@/lib/data'

export function OemProcess() {
  return (
    <section id="home-oem-process" className="bg-muted py-16 lg:py-24">
      <div className="container-x">
        <SectionHeading eyebrow="OEM / ODM Workflow" title="From artwork to dispatch in four steps" />
        <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((s, i) => (
            <Reveal key={s.title} delay={i * 90}>
              <li className="relative h-full rounded-xl border border-border bg-card p-6">
                <span className="font-display text-5xl font-extrabold text-primary/20">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 font-display text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
