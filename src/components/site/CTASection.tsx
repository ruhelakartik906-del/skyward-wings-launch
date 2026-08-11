import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";
import { site, telLink, whatsappLink } from "@/data/site";

export function CTASection({
  title = "Ready to begin your aviation career?",
  subtitle = "Talk to our admission team to understand courses, eligibility and the admission process.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="px-4 py-16 sm:px-6 lg:py-24">
      <Reveal className="mx-auto max-w-6xl">
        <div className="surface-navy grid-lines relative overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12">
          <div className="bg-sky/20 pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full blur-3xl" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold text-balance sm:text-4xl">{title}</h2>
            <p className="text-navy-foreground/70 mt-4 text-base">{subtitle}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild variant="accent" size="lg" className="w-full sm:w-auto">
                <Link to="/apply">Apply Now</Link>
              </Button>
              <Button asChild variant="outlineLight" size="lg" className="w-full sm:w-auto">
                <a href={telLink(site.phones[0])}>
                  <Phone /> Talk to Counsellor
                </a>
              </Button>
              <Button asChild variant="outlineLight" size="lg" className="w-full sm:w-auto">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle /> WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
