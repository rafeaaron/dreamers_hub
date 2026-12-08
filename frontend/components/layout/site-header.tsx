import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme/theme-toggle";

const navLinks = [
  { label: "Projects", href: "/#projects" },
  { label: "Features", href: "/#features" },
  { label: "Portfolio", href: "/portfolio/overview" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-lg font-semibold tracking-tight text-primary">
          Dreamers Hub
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Button key={link.href} variant="ghost" size="sm" nativeButton={false} render={<Link href={link.href} />}>
              {link.label}
            </Button>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Button size="sm" className="hidden sm:inline-flex" nativeButton={false} render={<Link href="/#projects" />}>
            Browse the hub
          </Button>
        </div>
      </div>

      <nav
        aria-label="Mobile"
        className="flex items-center justify-center gap-1 overflow-x-auto border-t border-border/60 px-4 py-2 md:hidden"
      >
        {navLinks.map((link) => (
          <Button key={link.href} variant="ghost" size="sm" nativeButton={false} render={<Link href={link.href} />}>
            {link.label}
          </Button>
        ))}
      </nav>
    </header>
  );
}
