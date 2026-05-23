import Image from "next/image"
import { Mail, Phone, Quote, ShieldCheck, UserRound } from "lucide-react"
import { GlassCard, Hero, SectionHeading } from "@/components/page-ui"
import { images } from "@/lib/images"
import { site } from "@/lib/site"

const values = [
  {
    title: "Diskrétnost",
    text: "Citlivá informace má hodnotu. Proto se nepouští ven dřív, než je to nezbytné.",
  },
  {
    title: "Přímé jednání",
    text: "Majitel, investor i provozovatel potřebují rychle vědět, jestli má obchod smysl.",
  },
  {
    title: "Kvalita před objemem",
    text: "Lepší je odmítnout slabou příležitost než z ní dělat silnou prezentaci.",
  },
]

const steps = [
  {
    title: "Vyjasnění",
    text: "Nejdřív si řekneme, co je cílem, co je citlivé a kde jsou limity.",
  },
  {
    title: "Prověření",
    text: "Dívám se na ekonomiku, techniku, právní rámec a schopnost obchod bezpečně uzavřít.",
  },
  {
    title: "Jednání",
    text: "Komunikace je úsporná, kontrolovaná a vedená osobně až do dalšího kroku.",
  },
]

export const metadata = {
  title: "O mně",
}

export default function OMnePage() {
  return (
    <>
      <Hero
        align="left"
        image={images.aboutHero}
        alt="Portrét realitního poradce v prémiovém pražském interiéru"
        eyebrow="Osobní značka"
        title="Obchod drží důvěra, ne počet lidí v kopii."
        description="TNREIN stojí na osobním vedení transakce. Každý krok má být srozumitelný, diskrétní a ekonomicky obhajitelný."
        sectionClassName="min-h-[88svh] flex items-center py-24 md:py-32"
        overlayClassName="bg-gradient-to-r from-[#111415] via-[#111415]/78 to-[#111415]/20">
        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            href={`tel:${site.phone.replace(/\s+/g, "")}`}
            className="button-primary">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Zavolat
          </a>
          <a href={`mailto:${site.email}`} className="button-secondary">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Napsat
          </a>
        </div>
      </Hero>

      <section className="section-band">
        <div className="shell grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Přístup"
              title="Prémiová služba musí být klidná, přesná a osobní."
              description="U komerčních prostor, činžovních domů a investic nejde jen o nemovitost. Jde o reputaci, čas a kontrolu informací. Věřím v dlouhodobá partnerství. Mnoho mých klientů se na mě obrací opakovaně, protože vědí, že jim nebudu nic přibarvovat."
            />
            <div className="mt-10 grid gap-5 md:grid-cols-3 lg:grid-cols-1">
              {values.map((value) => (
                <GlassCard key={value.title} className="p-6">
                  <div className="flex gap-5">
                    <ShieldCheck
                      className="mt-1 h-6 w-6 shrink-0 text-secondary"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-headline-sm text-on-surface">
                        {value.title}
                      </h3>
                      <p className="mt-2 text-body-md text-on-surface-variant">
                        {value.text}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <GlassCard className="overflow-hidden">
              <div className="relative aspect-[4/5]">
                <Image
                  src={images.aboutFeature}
                  alt="Architektonický detail moderního pražského interiéru"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111415]/95 via-[#111415]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary">
                    Osobní vedení
                  </p>
                  <h2 className="mt-3 max-w-md font-display text-headline-md text-on-surface">
                    Upřímnost nad jednorázovou provizí
                  </h2>
                </div>
              </div>
            </GlassCard>
            <GlassCard className="p-6">
              <div className="flex gap-4">
                <UserRound
                  className="mt-1 h-6 w-6 shrink-0 text-secondary"
                  aria-hidden="true"
                />
                <p className="text-body-md text-on-surface-variant">
                  Nejdůležitější část služby je být dostupný, konkrétní a říct
                  včas i to, co klient nechce slyšet.
                </p>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      <section className="section-band border-y border-white/5 bg-[#111415]">
        <div className="shell">
          <SectionHeading
            align="center"
            eyebrow="Spolupráce"
            title="Jak vedu citlivý obchod"
            description="Každý obchod je jiný. Rámec zůstává stejný: vyjasnit, prověřit, jednat."
          />
          <div className="relative mx-auto mt-14 max-w-3xl space-y-8 before:absolute before:bottom-0 before:left-5 before:top-0 before:w-px before:bg-secondary/20">
            {steps.map((step, index) => (
              <div key={step.title} className="relative pl-16">
                <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-secondary/40 bg-[#111415] font-display text-secondary">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <GlassCard className="p-6">
                  <h3 className="font-display text-headline-sm text-on-surface">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-body-md text-on-surface-variant">
                    {step.text}
                  </p>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-band bg-[#111a4a]">
        <div className="shell max-w-4xl text-center">
          <Quote
            className="mx-auto h-12 w-12 text-secondary"
            aria-hidden="true"
          />
          <blockquote className="mt-8 font-display text-headline-lg-mobile italic text-on-surface md:text-headline-lg">
            Skutečný luxus není o tom, co je vidět, ale o pocitu absolutního
            klidu, který přináší precizně odvedená práce a vzájemná důvěra.
          </blockquote>
          <p className="mt-8 text-[12px] font-semibold uppercase tracking-[0.22em] text-secondary">
            TNREIN - TN Real Estate & Invesment
          </p>
        </div>
      </section>

      <section className="section-band bg-[#111415]">
        <div className="shell">
          <GlassCard className="p-8 md:p-12">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="section-kicker">Další krok</p>
                <h2 className="font-display text-headline-lg-mobile text-on-surface md:text-headline-lg">
                  Potřebujete osobně probrat obchod?
                </h2>
                <p className="section-copy">
                  Stačí krátký kontakt. Citlivé detaily necháme až na navazující
                  rozhovor.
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
