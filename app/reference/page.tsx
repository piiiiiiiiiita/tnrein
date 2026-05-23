import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Mail, Phone } from "lucide-react"
import {
  GlassCard,
  Hero,
  MetricCard,
  SectionHeading,
} from "@/components/page-ui"
import { images } from "@/lib/images"
import { site } from "@/lib/site"

import { referenceItems } from "@/lib/reference-items"
import { ReferenceCarousel } from "@/components/reference-carousel"

export const metadata = {
  title: "Reference",
}

export default function ReferencePage() {
  return (
    <>
      <Hero
        align="center"
        image={images.referenceHero}
        alt="Detail pražské architektury ve večerním světle"
        eyebrow="Reference"
        title="Historie úspěšných transakcí"
        description="Naše působení na trhu je definováno absolutní diskrétností a precizním výběrem příležitostí. Každá transakce je důkazem naší schopnosti propojovat výjimečné subjekty s exkluzivními aktivy."
        sectionClassName="min-h-[78svh] flex items-center py-24 md:py-32">
        <div className="flex flex-col gap-4 sm:flex-row">
          <Link href="/kontakt" className="button-primary">
            Probrat transakci
          </Link>
          <a href={`mailto:${site.email}`} className="button-secondary">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Napsat
          </a>
        </div>
      </Hero>

      <section className="section-band-bottom bg-[#111415]">
        <div className="shell">
          <SectionHeading align="center" eyebrow="" title="" />
          <div className="shell">
            <ReferenceCarousel eyebrow="" title="" items={referenceItems} />
          </div>
        </div>
      </section>

      <section className="section-band border-y border-white/5 bg-[#111a4a]">
        <div className="shell grid gap-4 md:grid-cols-4">
          <MetricCard value="0" label="veřejných adres" />
          <MetricCard value="3" label="typy transakcí" />
          <MetricCard value="1" label="osobní kontakt" />
          <MetricCard value="VIP" label="service režim" />
        </div>
      </section>

      <section className="section-band bg-[#111415]">
        <div className="shell">
          <GlassCard className="p-8 md:p-12">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="section-kicker">Reference osobně</p>
                <h2 className="font-display text-headline-lg-mobile text-on-surface md:text-headline-lg">
                  Konkrétní detaily patří do rozhovoru, ne na veřejnou stránku.
                </h2>
                <p className="section-copy">
                  Pokud potřebuješ ověřit styl práce, domluvíme vhodný způsob.
                  Bez zveřejňování citlivých adres.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <a
                  href={`tel:${site.phone.replace(/\s+/g, "")}`}
                  className="button-primary">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {site.phone}
                </a>
                <a href={`mailto:${site.email}`} className="button-secondary">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {site.email}
                </a>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>
    </>
  )
}
