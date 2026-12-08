import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Hero } from "@/components/home/hero";
import { Projects } from "@/components/home/projects";
import { Features } from "@/components/home/features";
import { Contact } from "@/components/home/contact";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Projects />
        <Features />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
