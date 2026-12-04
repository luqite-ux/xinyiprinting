import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

type Props = {
  eyebrow: string
  title: string
  description?: string
  className?: string
  invert?: boolean
  headingStyle?: CSSProperties
  bodyStyle?: CSSProperties
  headingTypoId?: string
  bodyTypoId?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  invert,
  headingStyle,
  bodyStyle,
  headingTypoId,
  bodyTypoId,
}: Props) {
  return (
    <div className={cn('max-w-2xl', className)}>
      <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-primary">
        <span className="h-0.5 w-6 bg-primary" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        data-hq-typo={headingTypoId}
        style={headingStyle}
        className={cn(
          'hq-typography mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl',
          invert ? 'text-ink-foreground' : 'text-foreground',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          data-hq-typo={bodyTypoId}
          style={bodyStyle}
          className={cn(
            'hq-typography mt-4 text-base leading-relaxed text-pretty',
            invert ? 'text-slate-300' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
