import { FolderPlus, Users, FlaskConical, Briefcase } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: FolderPlus,
    title: "Post what you've built",
    description:
      "Share finished projects, works in progress, and product designs with a clear story behind each one.",
  },
  {
    icon: Users,
    title: "A community of dreamers",
    description:
      "Connect with other builders, compare notes, and find feedback from people who care about making things.",
  },
  {
    icon: FlaskConical,
    title: "Test in a real environment",
    description:
      "Put your designs into real-world conditions to see how they fare before you commit to building them out.",
  },
  {
    icon: Briefcase,
    title: "A living portfolio",
    description:
      "Showcase your finished work in one place and link to it wherever you need to share it.",
  },
];

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="scroll-mt-20 border-y border-border/60 bg-muted/30 px-4 py-20"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-10 flex flex-col gap-2">
          <p className="font-mono text-sm text-primary">/features</p>
          <h2 id="features-heading" className="text-3xl font-semibold tracking-tight">
            What you can do here
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {features.map((feature) => (
            <Card key={feature.title} className="bg-card">
              <CardHeader>
                <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <feature.icon className="size-5" aria-hidden />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription className="text-base leading-7">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
