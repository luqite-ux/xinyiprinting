import { CountUp } from '@/components/site/count-up'
import { KPIS } from '@/lib/data'

export function KpiMetrics() {
  return (
    <section id="home-kpi-metrics" aria-label="Key figures" className="bg-ink text-ink-foreground">
      <dl className="container-x grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:grid-cols-3 lg:grid-cols-5 lg:py-12">
        {KPIS.map((k, i) => (
          <div key={k.label} className={`lg:border-l lg:border-white/15 lg:pl-6 first:lg:border-l-0 first:lg:pl-0 ${i === 4 ? 'col-span-2 md:col-span-1' : ''}`}>
            <dd className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              <CountUp value={k.value} decimals={k.decimals} prefix={k.prefix} suffix={k.suffix} group={k.group} />
            </dd>
            <dt className="mt-1 text-sm font-semibold text-white">{k.label}</dt>
            <p className="mt-0.5 text-xs text-slate-400">{k.note}</p>
          </div>
        ))}
      </dl>
    </section>
  )
}
