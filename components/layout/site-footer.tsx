import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { Separator } from "@/components/ui/separator";

// The year is read per request so the build does not prerender a stale value.
async function CurrentYear() {
  await connection();
  return <>{new Date().getFullYear()}</>;
}

const footerLinks = [
  { label: "Projects", href: "/#projects" },
  { label: "Features", href: "/#features" },
  { label: "Portfolio", href: "/portfolio/overview" },
  { label: "Contact", href: "/#contact" },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-muted/40">
      <Separator />
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-semibold tracking-tight text-primary">Dreamers Hub</p>
          <p className="mt-1 text-sm text-muted-foreground">
            &copy;{" "}
            <Suspense fallback={null}>
              <CurrentYear />
            </Suspense>{" "}
            Rubangakene Stuart. All rights reserved.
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
