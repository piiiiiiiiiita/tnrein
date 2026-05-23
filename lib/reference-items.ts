import type { StaticImageData } from "next/image"
import { images } from "@/lib/images"

export type ReferenceItem = {
  tag: string
  title: string
  text: string
  image: string | StaticImageData
  alt: string
}

export const referenceItems: ReferenceItem[] = [
  {
    tag: "Komerční prostory",
    title: "Retail v pasáži",
    text: "Diskrétní vyhodnocení prostoru pro značku, která potřebovala reprezentativní adresu a čisté jednání.",
    image: images.referenceCase1,
    alt: "Historický retailový prostor v centru Prahy",
  },
  {
    tag: "Investice",
    title: "Bytový dům s výnosem",
    text: "Nastavení vyjednávání kolem objektu s důrazem na nájemní strukturu a další využití.",
    image: images.referenceCase2,
    alt: "Městský dům v Praze",
  },
  {
    tag: "Činžovní domy",
    title: "Rezidenční mix",
    text: "Prověření provozu, dispozic a technického stavu bez veřejného rozkrývání objektu.",
    image: images.referenceCase3,
    alt: "Moderní interiér s architektonickým detailem",
  },
  {
    tag: "Komerční prostory",
    title: "Kanceláře pro privátní firmu",
    text: "Posouzení adresy, viditelnosti a provozních limitů před podpisem.",
    image: images.commercialHero,
    alt: "Panoramatický pohled na Prahu",
  },
  {
    tag: "Investice",
    title: "Vstup investora",
    text: "Zúžení variant na ty, které dávají smysl z hlediska rizika, výnosu a času.",
    image: images.investmentsHero,
    alt: "Luxusní interiér s výhledem na město",
  },
  {
    tag: "Činžovní domy",
    title: "Hotelový potenciál",
    text: "Ověření, zda objekt sedí pro hotel nebo apartmány, bez zveřejnění detailů.",
    image: images.buildingsHero,
    alt: "Historická budova s městským rytmem",
  },
  {
    tag: "Komerční prostory",
    title: "Butikový provoz",
    text: "Citlivé oslovení majitele a nastavení podmínek bez veřejného pátrání po objektu.",
    image: images.commercialFeature,
    alt: "Tmavý interiér s architektonickým detailem",
  },
  {
    tag: "Investice",
    title: "Privátní akvizice",
    text: "Příprava podkladů tak, aby jednání zůstalo úzké a pod kontrolou.",
    image: images.investmentsFeature,
    alt: "Moderní výnosová nemovitost",
  },
  {
    tag: "Osobní vedení",
    title: "Jeden kontakt",
    text: "Každý krok vedu osobně. Minimum lidí v procesu, maximum kontroly nad výsledkem.",
    image: images.aboutFeature,
    alt: "Portrét Tomáše Nguyen",
  },
]
