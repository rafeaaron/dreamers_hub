import { Mail, Phone } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const contact = {
  name: "Rubangakene Stuart",
  phone: "+256 773774641",
  phoneHref: "tel:+256773774641",
  email: "rafeaaron21@gmail.com",
};

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20 px-4 py-20">
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-10 flex flex-col gap-2 text-center">
          <p className="font-mono text-sm text-primary">/contact</p>
          <h2 id="contact-heading" className="text-3xl font-semibold tracking-tight">
            Get in touch
          </h2>
          <p className="text-muted-foreground">
            Have a project to share, a question, or an idea to test? Reach out directly.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">{contact.name}</CardTitle>
            <CardDescription>Founder, Dreamers Hub</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <a
              href={contact.phoneHref}
              className="flex items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:border-primary hover:text-primary"
            >
              <Phone className="size-5 text-primary" aria-hidden />
              <span>
                <span className="block text-sm text-muted-foreground">Phone</span>
                <span className="font-medium">{contact.phone}</span>
              </span>
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:border-primary hover:text-primary"
            >
              <Mail className="size-5 text-primary" aria-hidden />
              <span>
                <span className="block text-sm text-muted-foreground">Email</span>
                <span className="font-medium break-all">{contact.email}</span>
              </span>
            </a>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
