import Image from "next/image"
import {
  BadgeCheck,
  CircleDollarSign,
  FileSearch,
  Handshake,
  Layers3,
  Mail,
  Phone,
  ShieldCheck,
  Target,
  TrendingUp,
} from "lucide-react"
import { GlassCard, Hero, SectionHeading } from "@/components/page-ui"
import { images } from "@/lib/images"
import { site } from "@/lib/site"

const filters = [
  {
    icon: CircleDollarSign,
    title: "Výnos",
    text: "Nájemní příjem, provozní náklady a potenciál zlepšení hodnoty bez přikrášlení.",
  },
  {
    icon: ShieldCheck,
    title: "Riziko",
    text: "Právní, technické a časové otázky řeším dřív, než se transakce zrychlí.",
  },
  {
    icon: Layers3,
    title: "Využití",
    text: "Bydlení, komerce, ubytování nebo kombinace funkcí. Rozhoduje realistický scénář.",
  },
]

const models = [
  {
    title: "Mandát na akvizici",
    label: "Kupující strana",
    text: "Vyhledání a prověření příležitosti mimo veřejný trh. Vhodné pro investory, kteří chtějí filtrovat kvalitu před objemem.",
    bullets: [
      "kritéria na míru",
      "diskrétní oslovení",
      "základní prověrka před sdílením detailů",
    ],
  },
  {
    title: "Mandát na exit",
    label: "Prodávající strana",
    text: "Příprava prodeje bez veřejné publicity. Cílem je ukázat hodnotu aktiva správnému okruhu kupujících.",
    bullets: [
      "anonymizovaná prezentace",
      "výběr kupujících",
      "kontrola informačního toku",
    ],
  },
]

export const metadata = {
  title: "Investice",
}

export default function InvesticePage() {
  return (
    <>
      <Hero
        align="center"
        image={images.investmentsHero}
        alt="Panorama Prahy během modré hodiny"
        eyebrow="Investice"
        title={<>Stabilita v proměnlivé době</>}
        description="Investiční příležitost hodnotím přes výnos, riziko, technický stav a budoucí využití. Ne přes prezentaci, která zní lépe než realita."
        sectionClassName="min-h-[88svh] flex items-center py-24 md:py-32">
        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            href={`tel:${site.phone.replace(/\s+/g, "")}`}
            className="button-primary">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Konzultace
          </a>
          <a href={`mailto:${site.email}`} className="button-secondary">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Napsat
          </a>
        </div>
      </Hero>

      <section className="section-band bg-[#111a4a]">
        <div className="shell">
          <SectionHeading
            align="center"
            eyebrow="Investiční filtr"
            title="Adresa je začátek. Rozhoduje celá ekonomika objektu."
            description="Kvalitní investice musí obstát v číslech, technice i čase. Pokud nedává smysl, je lepší to vědět hned."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {filters.map((filter) => (
              <GlassCard key={filter.title} className="p-8">
                <filter.icon
                  className="h-10 w-10 text-secondary"
                  aria-hidden="true"
                />
                <h3 className="mt-8 font-display text-headline-sm text-on-surface">
                  {filter.title}
                </h3>
                <p className="mt-4 text-body-md text-on-surface-variant">
                  {filter.text}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section-band border-y border-white/5 bg-[#111415]">
        <div className="shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <GlassCard className="overflow-hidden">
            <div className="relative aspect-[4/5]">
              <Image
                src={images.investmentsFeature}
                alt="Moderní architektonický detail ze skla a betonu"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111415]/95 via-[#111415]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary">
                  Řízení rizika
                </p>
                <h2 className="mt-3 max-w-md font-display text-headline-md text-on-surface">
                  Nejdražší chyba je koupit dobrý příběh místo dobrého aktiva.
                </h2>
              </div>
            </div>
          </GlassCard>

          <div>
            <SectionHeading
              eyebrow="Co musí sedět"
              title="Investiční rozhodnutí musí přežít due diligence."
              description="První dojem nestačí. Dívám se na aktivum tak, aby slabá místa vyšla na povrch včas."
            />
            <div className="mt-10 grid gap-5">
              <GlassCard className="p-6">
                <div className="flex gap-5">
                  <FileSearch
                    className="mt-1 h-6 w-6 shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-headline-sm text-on-surface">
                      Prověřit před zájmem
                    </h3>
                    <p className="mt-2 text-body-md text-on-surface-variant">
                      Základní rizika mají být jasná dřív, než se sdílí citlivé
                      informace nebo otevírá cena.
                    </p>
                  </div>
                </div>
              </GlassCard>
              <GlassCard className="p-6">
                <div className="flex gap-5">
                  <Target
                    className="mt-1 h-6 w-6 shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-headline-sm text-on-surface">
                      Zacílit správný horizont
                    </h3>
                    <p className="mt-2 text-body-md text-on-surface-variant">
                      Jiné rozhodování potřebuje krátký exit, dlouhodobý výnos i
                      držení rodinného kapitálu.
                    </p>
                  </div>
                </div>
              </GlassCard>
              <GlassCard className="p-6">
                <div className="flex gap-5">
                  <TrendingUp
                    className="mt-1 h-6 w-6 shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-headline-sm text-on-surface">
                      Vidět hodnotu v čase
                    </h3>
                    <p className="mt-2 text-body-md text-on-surface-variant">
                      Hodnota není jen dnešní cena. Záleží na možnosti úprav,
                      nájemním modelu a likviditě.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      <section className="section-band bg-[#111a4a]">
        <div className="shell">
          <SectionHeading
            align="center"
            eyebrow="Spolupráce"
            title="Model podle role v transakci"
            description="Jiný přístup potřebuje investor na nákupu, jiný majitel při exitu. Oba režimy drží stejnou diskrétnost."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {models.map((model) => (
              <GlassCard key={model.title} className="p-8 md:p-10">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="section-kicker">{model.label}</p>
                    <h3 className="font-display text-headline-md text-on-surface">
                      {model.title}
                    </h3>
                  </div>
                  <Handshake
                    className="h-10 w-10 text-secondary"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-6 text-body-md text-on-surface-variant">
                  {model.text}
                </p>
                <ul className="mt-8 space-y-3">
                  {model.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-3 text-on-surface-variant">
                      <BadgeCheck
                        className="mt-0.5 h-5 w-5 shrink-0 text-secondary"
                        aria-hidden="true"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section-band bg-[#111415]">
        <div className="shell">
          <GlassCard className="p-8 md:p-12">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="section-kicker">Přímý kontakt</p>
                <h2 className="font-display text-headline-lg-mobile text-on-surface md:text-headline-lg">
                  Máte zájem o kompletní investiční portfolio?
                </h2>
                <p className="section-copy">
                  Pokud hledáte konkrétní typ nemovitosti nebo chcete nahlédnout
                  do detailů aktuálních projektů, spojme se.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:justify-end">
                <a
                  href={`tel:${site.phone.replace(/\s+/g, "")}`}
                  className="flex justify-center items-center gap-3 font-display  text-headline-md text-on-surface text-secondary">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {site.phone}
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="flex justify-center items-center gap-3 font-display text-headline-sm text-on-surface text-primary">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{site.email}</span>
                </a>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>
    </>
  )
}
