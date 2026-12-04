'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { IMG, IMG_ALT } from '@/lib/data'
import { siteTypographyStyle } from '@/lib/site-content/typography'
import { cn } from '@/lib/utils'

const SLIDES = [
  {
    image: IMG.heroFactory,
    side: 'left' as const,
    eyebrow: 'Source factory since 2006',
    title: 'Instruction manuals and self-adhesive labels, printed at the source.',
    text: 'A 3,600 m² plant in Hefei, Anhui with six workshops and four lines, built for custom manuals and labels on a 15-day standard lead time.',
  },
  {
    image: IMG.heroPress,
    side: 'right' as const,
    eyebrow: '80% automated production',
    title: 'Rotary label presses and digital color lines under one roof.',
    text: 'Four high-speed digital printers, a double-sided web press and a six-color rotary label press keep color and registration consistent.',
  },
  {
    image: IMG.heroProducts,
    side: 'left' as const,
    eyebrow: 'OEM / ODM printing',
    title: 'Manuals and labels, produced as a matched set.',
    text: 'Package inserts, booklets, roll labels and die-cut color labels for export products, approved by sample before every run.',
  },
]

export function HeroCarousel({
  heroValues,
  heroStyles,
}: {
  heroValues?: Record<string, unknown>
  heroStyles?: Record<string, unknown>
} = {}) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)

  const titleStyle = siteTypographyStyle(heroStyles, 'title')
  const subtitleStyle = siteTypographyStyle(heroStyles, 'subtitle')
  const primaryTitle = typeof heroValues?.title === 'string' && heroValues.title.trim() ? heroValues.title.trim() : SLIDES[0].title
  const primarySubtitle = typeof heroValues?.subtitle === 'string' && heroValues.subtitle.trim() ? heroValues.subtitle.trim() : SLIDES[0].text
  const slides = SLIDES.map((s, idx) => (idx === 0 ? { ...s, title: primaryTitle, text: primarySubtitle } : s))

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  const go = useCallback((n: number) => setIndex((n + SLIDES.length) % SLIDES.length), [])

  useEffect(() => {
    if (paused || reduced) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 7000)
    return () => window.clearInterval(id)
  }, [paused, reduced])

  return (
    <section
      id="home-hero-carousel"
      aria-roledescription="carousel"
      aria-label="Featured capabilities"
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(index - 1)
        if (e.key === 'ArrowRight') go(index + 1)
      }}
      className="relative bg-white outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
    >
      <div className="grid">
        {slides.map((s, i) => {
          const active = i === index
          return (
            <div
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              aria-hidden={!active}
              className={cn(
                'col-start-1 row-start-1 flex flex-col transition-opacity duration-700 lg:relative lg:block',
                active ? 'z-10 opacity-100' : 'pointer-events-none opacity-0',
              )}
            >
              <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[2/1] lg:absolute lg:inset-0 lg:aspect-auto">
                <img
                  src={s.image || '/placeholder.svg'}
                  alt={active ? IMG_ALT[s.image] : ''}
                  className="size-full object-cover"
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                />
                <div
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-0 hidden lg:block',
                    s.side === 'left'
                      ? 'bg-gradient-to-r from-white via-white/75 to-transparent to-[58%]'
                      : 'bg-gradient-to-l from-white via-white/75 to-transparent to-[58%]',
                  )}
                />
              </div>
              <div
                className={cn(
                  'container-x relative flex flex-1 items-center py-8 lg:min-h-[600px] lg:py-0',
                  s.side === 'right' && 'lg:justify-end',
                )}
              >
                <div className="max-w-xl">
                  <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-primary">
                    <span className="h-0.5 w-6 bg-primary" aria-hidden="true" />
                    {s.eyebrow}
                  </p>
                  <h1
                    data-hq-typo={i === 0 ? 'home.hero.title' : undefined}
                    style={i === 0 ? titleStyle : undefined}
                    className={cn('hq-typography mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-balance text-ink sm:text-4xl lg:text-5xl', i !== 0 && 'hidden')}
                  >
                    {s.title}
                  </h1>
                  <h2 className={cn('mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-balance text-ink sm:text-4xl lg:text-5xl', i === 0 && 'hidden')}>
                    {s.title}
                  </h2>
                  <p
                    data-hq-typo={i === 0 ? 'home.hero.subtitle' : undefined}
                    style={i === 0 ? subtitleStyle : undefined}
                    className="hq-typography mt-4 text-base leading-relaxed text-pretty text-slate-700 lg:text-lg"
                  >
                    {s.text}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary-hover">
                      <Link href="/contact" tabIndex={active ? 0 : -1}>
                        Request a Quote <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                    <Button asChild size="lg" variant="outline" className="border-ink bg-white/70 text-ink hover:bg-ink hover:text-white">
                      <Link href="/products" tabIndex={active ? 0 : -1}>Browse Products</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="container-x pointer-events-none absolute inset-x-0 bottom-4 z-20 hidden items-center justify-between lg:flex">
        <div className="pointer-events-auto flex items-center gap-2" role="tablist" aria-label="Choose slide">
          {SLIDES.map((s, i) => (
            <button
              key={s.title}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => go(i)}
              className={cn('h-2 rounded-full transition-all', i === index ? 'w-8 bg-primary' : 'w-2 bg-ink/40 hover:bg-ink/70')}
            />
          ))}
        </div>
        <div className="pointer-events-auto flex gap-2">
          <ArrowButton dir="prev" onClick={() => go(index - 1)} />
          <ArrowButton dir="next" onClick={() => go(index + 1)} />
        </div>
      </div>

      <div className="container-x flex items-center justify-between pb-6 lg:hidden">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
          {SLIDES.map((s, i) => (
            <button
              key={s.title}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => go(i)}
              className={cn('h-2 rounded-full transition-all', i === index ? 'w-8 bg-primary' : 'w-2 bg-ink/30')}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <ArrowButton dir="prev" onClick={() => go(index - 1)} />
          <ArrowButton dir="next" onClick={() => go(index + 1)} />
        </div>
      </div>
    </section>
  )
}

function ArrowButton({ dir, onClick }: { dir: 'prev' | 'next'; onClick: () => void }) {
  const Icon = dir === 'prev' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === 'prev' ? 'Previous slide' : 'Next slide'}
      className="flex size-10 items-center justify-center rounded-full border border-ink/20 bg-white text-ink shadow-sm transition-colors hover:bg-ink hover:text-white"
    >
      <Icon className="size-5" />
    </button>
  )
}
