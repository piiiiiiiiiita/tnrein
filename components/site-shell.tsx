import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ScrollFade } from "@/components/scroll-fade";

type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <>
      <SiteHeader />
      <ScrollFade />
      <main className="pt-20">{children}</main>
      <SiteFooter />
    </>
  );
}
