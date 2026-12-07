import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { COMPANY, IMG, NAV } from '@/lib/data'

export function Footer({ email }: { email?: string }) {
  const year = new Date().getFullYear()
  const displayEmail = email || COMPANY.email
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.4fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3" aria-label="Xinyi Printing home">
            <span className="rounded-md bg-white p-1.5">
              <img src={IMG.logo || '/placeholder.svg'} alt="Xinyi Printing logo" className="h-9 w-auto object-contain" />
            </span>
            <span className="font-display text-xl font-bold tracking-tight">Xinyi Printing</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
            Hefei Xinyi Printing Co., Ltd. is a source factory founded in 2006, producing custom instruction manuals,
            leaflets and self-adhesive labels for export customers in Europe, North America and Southeast Asia.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-white">Quick Links</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-slate-300 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-white">Plant & Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{COMPANY.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <a href={COMPANY.phoneHref} className="hover:text-white">{COMPANY.phone}</a>
            </li>
            {displayEmail && (
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <a href={`mailto:${displayEmail}`} className="hover:text-white">{displayEmail}</a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-x py-5 text-sm text-slate-400">
          © {year} Hefei Xinyi Printing Co., Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
