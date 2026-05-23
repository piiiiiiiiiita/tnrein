import type { Metadata } from "next"
import type { ReactNode } from "react"
import { Manrope, Playfair_Display } from "next/font/google"
import { SiteShell } from "@/components/site-shell"
import "./globals.css"

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-playfair",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://tnrein.cz",
  ),
  title: {
    default: "TNREIN",
    template: "%s | TNREIN",
  },
  description:
    "TNREIN | Exkluzivní přístup k neveřejným komerčním realitám a investorům v Praze",
  icons: {
    icon: "/favicon.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="cs" className="dark">
      <body
        className={`${manrope.variable} ${playfair.variable} bg-background font-body text-on-surface antialiased`}>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  )
}
