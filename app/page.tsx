import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  Building2,
  ChartNoAxesCombined,
  Hotel,
  LineChart,
  Mail,
  Phone,
  Puzzle,
  TrendingUp,
} from "lucide-react"
import { GlassCard, Hero, SectionHeading } from "@/components/page-ui"
import { ReferenceCarousel } from "@/components/reference-carousel"
import { cn } from "@/lib/cn"
import { images } from "@/lib/images"
import { referenceItems } from "@/lib/reference-items"
import { site } from "@/lib/site"

const hotelAuditImage =
  "https://images.unsplash.com/photo-1724230758718-406bab979e67?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

const services = [
  {
    href: "/investice",
    icon: ChartNoAxesCombined,
    title: "Komerční pronájmy",
    text: "Najdu pro váš byznys ideální adresu v Praze 1 – od obchodních jednotek a restaurací až po celé objekty pro hotelové koncepty. Díky off-market kontaktům vám zajistím přístup k prostorám dříve, než se stanou veřejně dostupnými.  Ukážu vám, kde má nemovitost rezervy a jak z ní získat maximum.",
  },
  {
    href: "/investice",
    icon: LineChart,
    title: "Odhad nemovitosti",
    text: "Získejte reálný obraz o hodnotě vašeho majetku v centru Prahy bez nerealistických příslibů. Technická expertíza s detailní znalostí lokálních specifik, díky čemuž určíme cenu, která maximalizuje váš zisk a zároveň odpovídá tržní realitě.",
    featured: true,
  },
  {
    href: "/komercni-prostory",
    icon: Puzzle,
    title: "Řešení kritických bodů",
    text: "Technické limity, legislativní nároky a skrytá rizika stavby. Díky vhledu architekta vidím do jádra problému a nacházím funkční řešení pro úspěšnou realizaci vašeho záměru.",
  },
  {
    href: "/cinzovni-domy",
    icon: Hotel,
    title: "Analýza výnosového potenciálu",
    text: "Ukážu vám, kde má nemovitost rezervy a jak z ní získat maximum.",
    image: hotelAuditImage,
  },
]

/* const approach = [
  {
    title: "Krátký úvod",
    text: "Rychle vyjasním, co hledáte, co prodáváte a kde má obchod hranice.",
  },
  {
    title: "Prověření",
    text: "Zkontroluji, jestli má prostor, dům nebo investice reálný smysl.",
  },
  {
    title: "Osobní péče",
    text: "Jednáte přímo se mnou. Garantuji vám diskrétnost a servis bez korporátního šumu.",
  },
] */

const workflow = [
  {
    step: "01",
    title: "Dlouhodobý vztah",
    text: "Zakládám si na osobním vztahu s každým klientem a investorem, protože vaše důvěra je pro mě cennější než uzavřený obchod. Více než jednorázová provize je pro mě důležitý náš dlouhodobý vztah",
  },
  {
    step: "02",
    title: "Upřímnost",
    text: "Pokud investice nedává ekonomický smysl, řeknu vám to narovinu.",
  },
  {
    step: "03",
    title: "Diskrétnost",
    text: "Jednáte přímo se mnou. Garantuji vám diskrétnost a servis bez korporátního šumu.",
  },
]

export const metadata = {
  title: "TNREIN",
}

export default function HomePage() {
  return (
    <>
      <Hero
        align="center"
        image={images.homeHero}
        alt="Panoramatický záběr historické Prahy v jemném podvečerním světle"
        eyebrow="TNREIN · TN Real Estate & Investment"
        title={
          <>
            Exkluzivní přístup k <br className="hidden md:block" />
            neveřejným komerčním realitám
            <br className="hidden md:block" /> a investicím v Praze
          </>
        }
        description=""
        sectionClassName="min-h-[90svh] items-center py-24 md:py-32 flex">
        <div
          className="flex flex-col items-center justify-center
 gap-4 sm:flex-row">
          <Link href="/komercni-prostory" className="button-primary">
            <Building2 className="h-4 w-4" aria-hidden="true" />
            PRO MAJITELE
          </Link>
          <Link href="/investice" className="button-secondary">
            <TrendingUp className="h-4 w-4" aria-hidden="true" />
            PRO INVESTORY
          </Link>
        </div>
        <div className="mt-20 grid w-full gap-3 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/10">
          <div className="rounded-lg px-4 py-3 text-left backdrop-blur-xl sm:px-8">
            <p className="text-[11px] uppercase tracking-[0.18em] text-secondary">
              15 let v centru Prahy
            </p>
            <p className="mt-1 text-sm text-on-surface-variant">
              Prahu znám zevnitř, ne z mapy.
            </p>
          </div>
          <div className="rounded-lg px-4 py-3 text-left backdrop-blur-xl sm:px-8">
            <p className="text-[11px] uppercase tracking-[0.18em] text-secondary">
              Off-market přístup
            </p>
            <p className="mt-1 text-sm text-on-surface-variant">
              Mám přímé vazby na majitele domů.
            </p>
          </div>
          <div className="rounded-lg px-4 py-3 text-left backdrop-blur-xl sm:px-8">
            <p className="text-[11px] uppercase tracking-[0.18em] text-secondary">
              Osobní péče
            </p>
            <p className="mt-1 text-sm text-on-surface-variant">
              100% dohled nad výsledkem.
            </p>
          </div>
        </div>
      </Hero>

      <section className="section-band">
        <div className="shell">
          <SectionHeading
            align="center"
            eyebrow="Specializace"
            title="Standard, který jinde nekoupíte"
            description="Moje práce nekončí podpisem smlouvy – s investory a klienty zůstávám v úzkém kontaktu i po uzavření obchodu. Pro úspěšný výsledek je klíčové dívat se pod povrch věcí dlouhodobě, a proto jsem vám k dispozici pro řešení aktuálních výzev i jako partner pro vaše další investiční záměry."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {services.map((service, index) => (
              <Link
                key={service.title}
                href={service.href}
                className={`group block h-full ${index === 0 || index === 3 ? "lg:col-span-2" : "lg:col-span-1"}`}>
                <GlassCard
                  className={cn(
                    "relative flex h-full flex-col p-8 transition-colors duration-300",
                    service.featured
                      ? "border-background/15 bg-secondary text-background shadow-glow group-hover:border-background/25 group-hover:bg-secondary-container"
                      : service.image
                        ? "overflow-hidden border-white/10 bg-[#111a4a] group-hover:border-white/20"
                        : "group-hover:border-white/20 group-hover:bg-[#111a4a]/55",
                  )}>
                  {service.image ? (
                    <div
                      className="pointer-events-none absolute inset-0"
                      aria-hidden="true"
                      style={{
                        backgroundImage: `linear-gradient(90deg, rgb(17, 26, 74) 0%, rgb(17 26 74 / 91%) 46%, rgb(17 26 74 / 74%) 100%), url("${service.image}")`,
                        backgroundPosition: "left center, center right",
                        backgroundSize: "100% 100%, cover",
                        backgroundRepeat: "no-repeat, no-repeat",
                      }}
                    />
                  ) : null}
                  <div
                    className={cn(
                      "relative flex h-full flex-col",
                      service.image ? "z-10" : "",
                    )}>
                    <service.icon
                      className={cn(
                        "h-10 w-10",
                        service.featured ? "text-background" : "text-secondary",
                      )}
                      aria-hidden="true"
                    />
                    <h3
                      className={cn(
                        "mt-8 font-display text-headline-md",
                        service.featured
                          ? "text-background"
                          : "text-on-surface",
                      )}>
                      {service.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-4 text-body-md",
                        service.featured
                          ? "text-background/80"
                          : "text-on-surface-variant",
                      )}>
                      {service.text}
                    </p>
                    <div
                      className={cn(
                        "mt-auto flex items-center gap-2 pt-8 text-[12px] font-bold uppercase tracking-[0.18em]",
                        service.featured ? "text-background" : "text-secondary",
                      )}>
                      Více
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-band bg-[#111415]">
        <div className="shell grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Osobní postoj"
              title="Reality v centru nejsou o tabulkách, ale o vztazích"
              description="V centru Prahy se neprodávají jen metry čtvereční. Prodávají se příběhy, historie a obrovská zodpovědnost. Můj přístup k práci definují tři pilíře, přes které nejede vlak:"
            />
            <div className="mt-10 grid gap-5">
              {workflow.map((item) => (
                <Link
                  key={item.step}
                  href="/o-mne"
                  className="group block"
                  aria-label="Přejít na stránku O mně">
                  <GlassCard className="border-0 bg-[#1e2022] p-6 transition-colors duration-300 group-hover:bg-[#242628]">
                    <div className="text-[12px] font-semibold uppercase tracking-[0.2em] text-secondary">
                      {item.step}
                    </div>
                    <h3 className="mt-4 font-display text-headline-sm text-on-surface">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-body-md text-on-surface-variant">
                      {item.text}
                    </p>
                  </GlassCard>
                </Link>
              ))}
            </div>
            <Link href="/o-mne" className="card-link mt-8">
              Více o mně
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-5">
            <Link
              href="/o-mne"
              className="group block overflow-hidden"
              aria-label="Přejít na stránku O mně">
              <GlassCard className="overflow-hidden">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={images.aboutFeature}
                    alt="Tommy Nguyen - CEO TNREIN"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-[82.5%] bg-gradient-to-b from-transparent to-black" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary">
                      Osobní vedení
                    </p>
                    <h2 className="mt-3 max-w-md font-display text-headline-md text-on-surface">
                      15 let zkušeností a technická expertíza v každém detailu
                      vaší investice.
                    </h2>
                  </div>
                </div>
              </GlassCard>
            </Link>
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
                <p className="section-kicker">Přímý kontakt</p>
                <h2 className="font-display text-headline-lg-mobile text-on-surface md:text-headline-lg">
                  Hledáte experta pro svůj další projekt?
                </h2>
                <p className="section-copy">
                  Začneme stručně. Pak si řekneme, co má smysl.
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
