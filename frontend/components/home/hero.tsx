import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-32 -z-10 mx-auto h-96 max-w-3xl rounded-full bg-primary/20 blur-3xl"
      />
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 pt-20 pb-16 text-center sm:pt-28">
        <Badge variant="secondary" className="mb-6">
          A hub for dreamers
        </Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
          Build it. Post it. <span className="text-primary">See how it fares.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
          Dreamers Hub is where you share what you have built and put your designs and product
          ideas into a real environment to see how they hold up in the real world.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" nativeButton={false} render={<Link href="#projects" />}>
            Browse the hub
            <ArrowRight className="size-4" />
          </Button>
          <Button size="lg" variant="outline" nativeButton={false} render={<Link href="#features" />}>
            See what you can do
          </Button>
        </div>
      </div>
    </section>
  );
}
