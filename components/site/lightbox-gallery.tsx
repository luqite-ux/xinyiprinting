'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

export type GalleryItem = { src: string; alt: string; position?: string }

type Props = {
  items: GalleryItem[]
  layout?: 'feature' | 'grid'
  className?: string
}

export function LightboxGallery({ items, layout = 'grid', className }: Props) {
  const [index, setIndex] = useState<number | null>(null)
  const current = index === null ? null : items[index]

  const step = (dir: 1 | -1) =>
    setIndex((i) => (i === null ? i : (i + dir + items.length) % items.length))

  const isFive = layout !== 'feature' && items.length === 5
  const gridCols =
    layout === 'feature'
      ? 'grid-cols-2'
      : items.length <= 1
        ? 'grid-cols-1 max-w-3xl'
        : items.length === 2
          ? 'grid-cols-1 sm:grid-cols-2'
          : isFive
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-6'
            : items.length === 3 || items.length === 6
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-2 lg:grid-cols-4'

  return (
    <>
      <div
        className={cn(
          'grid gap-4',
          gridCols,
          className,
        )}
      >
        {items.map((item, i) => (
          <button
            key={`${item.src}-${i}`}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Zoom: ${item.alt}`}
            className={cn(
              'group relative overflow-hidden rounded-lg bg-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
              layout === 'feature' && i === 0 ? 'col-span-2 aspect-[4/3]' : 'aspect-[4/3]',
              isFive && (i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'),
            )}
          >
            <img
              src={item.src || '/placeholder.svg'}
              alt={item.alt}
              loading="lazy"
              style={{ objectPosition: item.position }}
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-white/90 text-foreground opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <ZoomIn className="size-4" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      <Dialog open={index !== null} onOpenChange={(o) => !o && setIndex(null)}>
        <DialogContent
          className="max-w-[calc(100vw-1.5rem)] gap-0 border-0 bg-ink p-2 sm:max-w-5xl"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') step(1)
            if (e.key === 'ArrowLeft') step(-1)
          }}
        >
          <DialogTitle className="sr-only">{current?.alt ?? 'Image preview'}</DialogTitle>
          <DialogDescription className="sr-only">Enlarged image preview</DialogDescription>
          {current && (
            <div className="relative flex max-h-[80vh] items-center justify-center">
              <img src={current.src || '/placeholder.svg'} alt={current.alt} className="max-h-[80vh] w-auto max-w-full rounded object-contain" />
              {items.length > 1 && (
                <>
                  <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="absolute left-2 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-foreground shadow hover:bg-white">
                    <ChevronLeft className="size-5" />
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label="Next image" className="absolute right-2 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-foreground shadow hover:bg-white">
                    <ChevronRight className="size-5" />
                  </button>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
