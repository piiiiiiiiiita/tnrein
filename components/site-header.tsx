"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"
import { cn } from "@/lib/cn"
import { navItems, site } from "@/lib/site"

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/"
  }

  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname() || "/"

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#111415]/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-container-max items-center justify-between px-gutter">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-secondary/20 bg-secondary/10 font-display text-headline-sm text-secondary shadow-glow transition-transform duration-500 group-hover:-translate-y-0.5">
            TN
          </span>
          <span className="hidden flex-col md:flex">
            <span className="font-display text-headline-sm text-on-surface">
              {site.name}
            </span>
            <span className="text-[11px] uppercase tracking-[0.24em] text-on-surface-variant">
              {site.tagline}
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-7 xl:flex"
          aria-label="Hlavní navigace">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={cn(
                "pb-1 text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300",
                isActive(pathname, item.href)
                  ? "border-b border-secondary text-secondary"
                  : "text-on-surface-variant hover:text-secondary",
              )}>
              {item.label}
            </Link>
          ))}
        </nav>

        <details className="relative xl:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-on-surface-variant [&::-webkit-details-marker]:hidden">
            <Menu className="h-4 w-4" aria-hidden="true" />
            Menu
          </summary>
          <div className="absolute right-0 top-[calc(100%+0.75rem)] w-[min(90vw,20rem)] rounded-xl border border-white/10 bg-[#111415]/98 p-4 shadow-glow backdrop-blur-2xl">
            <nav className="flex flex-col gap-1" aria-label="Mobilní navigace">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm transition-colors duration-300",
                    isActive(pathname, item.href)
                      ? "bg-secondary/10 text-secondary"
                      : "text-on-surface-variant hover:bg-white/5 hover:text-on-surface",
                  )}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </details>
      </div>
    </header>
  )
}
