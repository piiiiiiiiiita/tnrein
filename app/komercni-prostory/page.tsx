import Image from "next/image"
import {
  Building2,
  Globe2,
  Mail,
  Phone,
  Search,
  Store,
  Warehouse,
} from "lucide-react"
import { GlassCard, Hero, SectionHeading } from "@/components/page-ui"
import { images } from "@/lib/images"
import { site } from "@/lib/site"
import { referenceItems } from "@/lib/reference-items"
import { ReferenceCarousel } from "@/components/reference-carousel"

const focusAreas = [
  {
    icon: Store,
    title: "Retail a služby",
    text: "Lokalita, průchodnost a obchodní logika prostoru. Ne jen hezké okno do ulice.",
  },
  {
    icon: Globe2,
    title: "Gastro",
    text: "Technické limity, vzduchotechnika, dispozice a provoz, který má v reálu šanci fungovat.",
  },
  {
    icon: Building2,
    title: "Hotel & Apartmány",
    text: "Budovy a mix-use adresy, kde dává smysl pracovat s výnosem, ne s dojmem.",
  },
  {
    icon: Warehouse,
    title: "Provozní zázemí",
    text: "Sklady, back-office a doplňkové plochy, které drží koncept pohromadě.",
  },
]

const comercial_why_me = [
  {
    step: "01",
    title: "Exkluzivní off-market nabídky",
    text: "Většina mých realizací proběhla bez veřejné inzerce. Znám záměry majitelů dříve, než se prostory uvolní.",
  },
  {
    step: "02",
    title: "Žádné „kolečko“ s asistenty",
    text: "Jednáte přímo se mnou. Znám každý detail smlouvy i technický stav nabízených prostor.",
  },
  {
    step: "03",
    title: "Kompromisní vyjednávání",
    text: "Pohlídám, abyste neplatili víc, než je tržní realita.",
  },
]

export const metadata = {
  title: "Komerční prostory",
}

export default function KomercniProstoryPage() {
  return (
    <>
      <Hero
        align="center"
        image={images.commercialHero}
        alt="Komerční nemovitost v městském prostředí"
        eyebrow="Komerční prostory"
        title={
          <>Ty nejzajímavější prostory se neobjevují na realitních portálech.</>
        }
        description="Retail, gastro, služby i celé budovy řeším jako obchodní nástroj. Hledám adresu, která sedí provozu, rozpočtu i značce."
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

      <section className="section-band">
        <div className="shell">
          <SectionHeading
            align="center"
            eyebrow="Komerční prostory"
            title="Nejzajímavější off-market nabídky"
            description="Hledáte prostor pro svůj vlajkový obchod, restauraci nebo zvažujete otevření hotelového konceptu v centru Prahy? Díky 15 letům v oboru a přímým vazbám na majitele domů vám zajistím přístup k prostorám, které nikde jinde nenajdete."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {focusAreas.map((area) => (
              <GlassCard key={area.title} className="p-7">
                <area.icon
                  className="h-10 w-10 text-secondary"
                  aria-hidden="true"
                />
                <h3 className="mt-8 font-display text-headline-sm text-on-surface">
                  {area.title}
                </h3>
                <p className="mt-4 text-body-md text-on-surface-variant">
                  {area.text}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section-band-bottom pb-(section-band) bg-[#111415]">
        <div className="shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <GlassCard className="overflow-hidden">
            <div className="relative aspect-[4/5]">
              <Image
                src={images.commercialFeature}
                alt="Tmavý komerční interiér s architektonickým detailem"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111415]/95 via-[#111415]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary">
                  TN Real Estate & Investment
                </p>
                <h2 className="mt-3 max-w-md font-display text-headline-md text-on-surface">
                  Proč naše spolupráce dává smysl?
                </h2>
              </div>
            </div>
          </GlassCard>

          <div className="grid gap-5">
            {comercial_why_me.map((item) => (
              <GlassCard key={item.step} className="p-6">
                <div className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-secondary/30 bg-secondary/10 font-display text-xl text-secondary">
                    {item.step}
                  </div>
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
            <GlassCard className="p-6">
              <div className="flex items-start gap-4">
                <Search
                  className="mt-1 h-5 w-5 text-secondary"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-headline-sm text-on-surface">
                    Hledám i to, co není na první pohled vidět
                  </h3>
                  <p className="mt-2 text-body-md text-on-surface-variant">
                    Nájemní struktura, technické limity a provozní logika jsou
                    často důležitější než první dojem z výlohy.
                  </p>
                </div>
              </div>
            </GlassCard>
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
          <GlassCard className="p-8 md:p-12">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="section-kicker">Diskrétní kontakt</p>
                <h2 className="font-display text-headline-lg-mobile text-on-surface md:text-headline-lg">
                  Máte zájem o neveřejnou nabídku?
                </h2>
                <p className="section-copy">
                  Právě teď mám v portfoliu několik prostor v centru Prahy,
                  které čekají na vhodného nájemce.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:justify-end">
                <a
                  href={`tel:${site.phone.replace(/\s+/g, "")}`}
                  className="flex justify-center items-center justify-center gap-3 font-display  text-headline-md text-on-surface text-secondary">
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
