import Link from "next/link";
import { Button } from "@/components/ui/button";

export function UnderConstruction({ code }: { code?: string }) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
      {code && <p className="font-mono text-sm text-primary">{code}</p>}
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
        Page under construction
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        We are still building this page. Check back soon, or head back to the hub in the meantime.
      </p>
      <Button className="mt-8" nativeButton={false} render={<Link href="/" />}>
        Back to the hub
      </Button>
    </main>
  );
}
