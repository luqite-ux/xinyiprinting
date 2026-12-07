'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { NAV, IMG } from '@/lib/data'
import { siteTypographyStyle } from '@/lib/site-content/typography'
import { cn } from '@/lib/utils'

type NavItem = { id?: string; label: string; href: string }

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href)
}

export function Header({
  navItems,
  navStyles,
}: {
  navItems?: NavItem[]
  navStyles?: Record<string, unknown>
} = {}) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const items: NavItem[] = navItems && navItems.length > 0 ? navItems : NAV
  const getLinkStyle = (item: NavItem) =>
    (item.id ? siteTypographyStyle(navStyles, `items.${item.id}.label`) : undefined) ||
    siteTypographyStyle(navStyles, 'items[].label')

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Xinyi Printing home">
          <img src={IMG.logo || '/placeholder.svg'} alt="Xinyi Printing logo" className="h-9 w-auto object-contain" />
          <span className="font-display text-lg font-bold leading-none tracking-tight text-foreground">
            Xinyi Printing
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 whitespace-nowrap xl:flex">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? 'page' : undefined}
              data-hq-typo="home.navigation.items[].label"
              style={getLinkStyle(item)}
              className={cn(
                'hq-typography relative rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:text-primary',
                isActive(pathname, item.href) &&
                  'text-primary after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:bg-primary',
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button asChild className="hidden whitespace-nowrap bg-primary text-primary-foreground hover:bg-primary-hover sm:inline-flex">
            <Link href="/contact">Request a Quote</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="xl:hidden" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav aria-label="Mobile" className="mt-10 flex flex-col px-4">
                {items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    data-hq-typo="home.navigation.items[].label"
                    style={getLinkStyle(item)}
                    className={cn(
                      'hq-typography border-b border-border py-3 text-base font-medium text-slate-800',
                      isActive(pathname, item.href) && 'text-primary',
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
                <Button asChild className="mt-6 bg-primary text-primary-foreground hover:bg-primary-hover">
                  <Link href="/contact" onClick={() => setOpen(false)}>Request a Quote</Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
