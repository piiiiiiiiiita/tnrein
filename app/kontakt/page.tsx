import { Clock3, Mail, MapPin, Phone, ShieldCheck } from "lucide-react"
import { GlassCard, Hero, SectionHeading } from "@/components/page-ui"
import { images } from "@/lib/images"
import { site } from "@/lib/site"

const firstMessage = [
  "typ nemovitosti nebo záměru",
  "lokalitu jen v rozsahu, který je bezpečné sdílet",
  "časový horizont a očekávání",
  "co je v komunikaci citlivé",
]

export const metadata = {
  title: "Kontakt",
}

export default function KontaktPage() {
  return (
    <>
      <Hero
        align="center"
        image={images.contactHero}
        alt="Detail historické pražské architektury"
        eyebrow="Kontakt"
        title="Lorem Ipsum Dolor Sit Amet"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur lacinia lectus mi, ac convallis sem eleifend a. Etiam at vehicula enim. Aliquam nec nunc quis magna lobortis maximus"
        sectionClassName="min-h-[74svh] flex items-center py-24 md:py-32">
        <div className="flex flex-col gap-4 sm:flex-row">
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
      </Hero>

      <section className="section-band bg-[#111a4a]">
        <div className="shell">
          <SectionHeading
            align="center"
            eyebrow="Přímé spojení"
            title="Váš záměr v centru Prahy si zaslouží osobní konzultaci."
            description=""
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <GlassCard className="p-8 text-center">
              <Phone
                className="mx-auto h-10 w-10 text-secondary"
                aria-hidden="true"
              />
              <h3 className="mt-6 font-display text-headline-sm text-on-surface">
                Telefon
              </h3>
              <a
                href={`tel:${site.phone.replace(/\s+/g, "")}`}
                className="mt-4 block text-body-lg text-on-surface-variant hover:text-secondary">
                {site.phone}
              </a>
              <p className="mt-3 text-sm text-outline">
                Nejrychlejší první krok.
              </p>
            </GlassCard>

            <GlassCard className="p-8 text-center">
              <Mail
                className="mx-auto h-10 w-10 text-secondary"
                aria-hidden="true"
              />
              <h3 className="mt-6 font-display text-headline-sm text-on-surface">
                E-mail
              </h3>
              <a
                href={`mailto:${site.email}`}
                className="mt-4 block text-body-lg text-on-surface-variant hover:text-secondary">
                {site.email}
              </a>
              <p className="mt-3 text-sm text-outline">
                Stačí stručný rámec záměru.
              </p>
            </GlassCard>

            <GlassCard className="p-8 text-center">
              <MapPin
                className="mx-auto h-10 w-10 text-secondary"
                aria-hidden="true"
              />
              <h3 className="mt-6 font-display text-headline-sm text-on-surface">
                Praha
              </h3>
              <p className="mt-4 text-body-lg text-on-surface-variant">
                Václavské nám. 832/19,
                <br />
                110 00 Nové Město
              </p>
              <p className="mt-3 text-sm text-outline">Kancelář</p>
            </GlassCard>
          </div>
        </div>
      </section>

      <section className="section-band border-y border-white/5 bg-[#111415]">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="První zpráva"
              title="Co stačí poslat na začátek"
              description="Neposílej všechno. Stačí informace, podle kterých poznám, jestli má smysl navázat dalším krokem."
            />
          </div>
          <GlassCard className="p-8 bg-[transparent] border-0">
            <ul className="space-y-5">
              {firstMessage.map((item) => (
                <li key={item} className="flex gap-4 text-on-surface-variant">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </section>

      <section className="section-band bg-[#111a4a]">
        <div className="shell">
          <GlassCard className="p-8 md:p-12">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="section-kicker">Cesta k dokonalosti</p>
                <h2 className="font-display text-headline-lg-mobile text-on-surface md:text-headline-lg">
                  Připraveni na další kapitolu?
                </h2>
                <p className="section-copy">
                  Pokud hledáte partnera pro vaše investiční záměry nebo prodej
                  exkluzivní nemovitosti v Praze, jsem vám k dispozici pro
                  osobní konzultaci.
                </p>
              </div>
              <div className="grid gap-4">
                <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-4 text-on-surface-variant">
                  <Clock3
                    className="h-5 w-5 text-secondary"
                    aria-hidden="true"
                  />
                  Rychlé vyjasnění záměru
                </div>
                <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-4 text-on-surface-variant">
                  <ShieldCheck
                    className="h-5 w-5 text-secondary"
                    aria-hidden="true"
                  />
                  Žádné veřejné odhalení objektu
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>
    </>
  )
}
