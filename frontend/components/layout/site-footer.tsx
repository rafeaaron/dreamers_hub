import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const footerLinks = [
  { label: "Projects", href: "/#projects" },
  { label: "Features", href: "/#features" },
  { label: "Portfolio", href: "/portfolio/overview" },
  { label: "Contact", href: "/#contact" },
];

// The year is set when the site is built, which is correct for a static export.
const currentYear = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-muted/40">
      <Separator />
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-semibold tracking-tight text-primary">Dreamers Hub</p>
          <p className="mt-1 text-sm text-muted-foreground">
            &copy; {currentYear} Rubangakene Stuart. All rights reserved.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
