import { Car, Home, Pill, Sparkles, Utensils } from 'lucide-react'
import type { CaseStudy } from '@/lib/data'

const MAP = { appliances: Home, pharma: Pill, food: Utensils, cosmetics: Sparkles, automotive: Car }

export function CaseIcon({ name, className }: { name: CaseStudy['icon']; className?: string }) {
  const Icon = MAP[name]
  return <Icon className={className} aria-hidden="true" />
}
