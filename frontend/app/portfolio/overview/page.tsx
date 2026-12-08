import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { UnderConstruction } from "@/components/shared/under-construction";

export const metadata = {
  title: "Portfolio Overview | Dreamers Hub",
};

export default function PortfolioOverviewPage() {
  return (
    <>
      <SiteHeader />
      <UnderConstruction code="/portfolio/overview" />
      <SiteFooter />
    </>
  );
}
