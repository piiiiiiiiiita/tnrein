import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"
import { navItems, site } from "@/lib/site"

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5 bg-[#111a4a]">
      <div className="mx-auto grid max-w-container-max gap-12 px-gutter py-16 md:grid-cols-3">
        <div className="space-y-5">
          <div className="font-display text-headline-sm text-on-surface">
            {site.name}
          </div>
          <p className="max-w-sm text-body-md text-on-surface-variant">
            {site.description}
          </p>
          <p className="text-[11px] uppercase tracking-[0.18em] text-secondary">
            Diskrétní přístup. Přímé jednání. Bez veřejného katalogu.
          </p>
          <p className="pt-4 text-[11px] uppercase tracking-[0.18em] text-on-surface-variant">
            © {year} {site.name}. Všechna práva vyhrazena |{" "}
            <a
              href="https://www.maiweb.zip"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-primary">
              MAIweb
            </a>
          </p>
        </div>

        <div className="grid gap-3 lg:grid-cols-2">
          <div className="space-y-3">
            <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-secondary">
              Navigace
            </div>
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-on-surface-variant transition-colors duration-300 hover:text-secondary">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-secondary">
              Kontakt
            </div>
            <a
              className="flex items-center gap-2 text-on-surface-variant transition-colors duration-300 hover:text-secondary"
              href={`tel:${site.phone.replace(/\s+/g, "")}`}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              {site.phone}
            </a>
            <a
              className="flex items-center gap-2 text-on-surface-variant transition-colors duration-300 hover:text-secondary"
              href={`mailto:${site.email}`}>
              <Mail className="h-4 w-4" aria-hidden="true" />
              {site.email}
            </a>
            <div className="flex items-center gap-2 text-on-surface-variant">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Praha, Česká republika
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
