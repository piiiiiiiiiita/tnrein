import Image from "next/image"
import {
  BadgeCheck,
  FileSearch,
  Mail,
  Phone,
  ShieldCheck,
  TrendingUp,
} from "lucide-react"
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

const ownerBullets = [
  "Analýza zvýšení výnosnosti",
  "Diskrétní oslovení vybraných investorů",
  "Přímý přístup k prověřeným investorům",
]

const investorBullets = [
  "Off-market příležitosti",
  "Investujeme s vámi",
  "Absolutní diskrétnost a servis",
]

const reviewItems = [
  {
    icon: TrendingUp,
    title: "Výnos",
    text: "Nájemní struktura, provozní náklady a reálný potenciál zlepšení hodnoty.",
  },
  {
    icon: FileSearch,
    title: "Stav domu",
    text: "Technika, opravy, dispozice, společné prostory a možné investice po převzetí.",
  },
  {
    icon: ShieldCheck,
    title: "Riziko",
    text: "Citlivé body transakce řeším dřív, než se pustí dál do jednání.",
  },
]

export const metadata = {
  title: "Činžovní domy",
}

export default function CinzovniDomyPage() {
  return (
    <>
      <Hero
        align="center"
        image={images.buildingsHero}
        alt="Historický činžovní dům v Praze při večerním světle"
        eyebrow="Činžovní domy"
        title="Realizace investičního potenciálu pražských činžovních domů."
        description="Prodej nebo nákup činžovního domu v centru Prahy není běžná realitní transakce. Je to strategické rozhodnutí, které vyžaduje hlubokou znalost trhu, technický vhled architekta a absolutní diskrétnost."
        sectionClassName="min-h-[88svh] flex items-center py-24 md:py-32">
        <div className="flex flex-col gap-4 sm:flex-row">
          <a href="#majitele" className="button-primary">
            Pro majitele
          </a>
          <a href="#investory" className="button-secondary">
            Pro investory
          </a>
        </div>
      </Hero>

      <section className="section-band">
        <div className="shell grid gap-6 lg:grid-cols-2">
          <GlassCard id="majitele" className="p-8 md:p-10">
            <p className="section-kicker">Pro majitele</p>
            <h2 className="font-display text-headline-lg-mobile text-on-surface md:text-headline-[38px] md:text-[38px]">
              Zhodnoťte svůj majetek na maximum
            </h2>
            <p className="section-copy">
              Veřejná inzerce často přinese zvědavost, ne kupní sílu. U
              citlivých domů je lepší připravit rámec a oslovit správné lidi.
            </p>
            <ul className="mt-8 space-y-4">
              {ownerBullets.map((bullet) => (
                <li key={bullet} className="flex gap-3">
                  <BadgeCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  {bullet}
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard
            id="investory"
            className="p-8 md:p-10 transition-colors duration-300 border-background/15 bg-secondary text-background shadow-glow group-hover:border-background/25 group-hover:bg-secondary-container">
            <p className="section-kicker text-background">Pro investory</p>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-[38px] md:text-[38px] text-background">
              Příležitost musí obstát i po prvním dojmu.
            </h2>
            <p className="section-copy text-background">
              Dům má smysl jen tehdy, když sedí čísla, stav a budoucí využití.
              Detail sdílím až s ověřeným záměrem.
            </p>
            <ul className="mt-8 space-y-4 text-background/90">
              {investorBullets.map((bullet) => (
                <li key={bullet} className="flex gap-3">
                  <BadgeCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-background"
                    aria-hidden="true"
                  />
                  {bullet}
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </section>

      <section className="section-band bg-[#111415]">
        <div className="shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <GlassCard className="overflow-hidden">
            <div className="relative aspect-[4/5]">
              <Image
                src={images.buildingsFeature}
                alt="Detail pražského činžovního domu"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111415]/95 via-[#111415]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary">
                  Analýza výnosů
                </p>
                <h2 className="mt-3 max-w-md font-display text-headline-md text-on-surface">
                  Analýza jako standard, ne jako příplatek.
                </h2>
              </div>
            </div>
          </GlassCard>

          <div>
            <SectionHeading
              eyebrow="Prověrka"
              title="Co musí být jasné před jednáním"
              description="Zájem o dům nestačí. Důležité je, jestli čísla, stav a rizika dovolí bezpečně uzavřít obchod."
            />
            <div className="mt-10 grid gap-5">
              {reviewItems.map((item) => (
                <GlassCard key={item.title} className="p-6">
                  <div className="flex gap-5">
                    <item.icon
                      className="mt-1 h-6 w-6 shrink-0 text-secondary"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-headline-sm text-on-surface">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-body-md text-on-surface-variant">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-band bg-[#111415]">
        <div className="shell">
          <ReferenceCarousel
            eyebrow="Reference"
            title="Moje práce je vidět v ulicích, kterými denně procházíte."
            description="Za každým úspěšným pronájmem nebo prodejem v historickém centru Prahy stojí detailní znalost lokality, technický vhled architekta a důvěra."
            items={referenceItems}
          />
        </div>
      </section>

      <section className="section-band bg-[#111a4a]">
        <div className="shell">
          <div className="grid gap-4 md:grid-cols-3">
            <MetricCard value="Cena" label="tržní rámec" />
            <MetricCard value="Výnos" label="nájemní logika" />
            <MetricCard value="Stav" label="technická prověrka" />
          </div>
          <GlassCard className="mt-8 p-8 md:p-12">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="section-kicker">Další krok</p>
                <h2 className="font-display text-headline-lg-mobile text-on-surface md:text-headline-lg">
                  Chceš prodat nebo prověřit dům?
                </h2>
                <p className="section-copy">
                  Začni stručně. Lokalitu a citlivé údaje můžeme řešit až v
                  osobním hovoru.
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
