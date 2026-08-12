import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { site, telLink, whatsappLink } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | CloudWings Aviation, Pilkhuwa Hapur" },
      {
        name: "description",
        content:
          "Contact CloudWings Aviation, Green Park Colony, NH-9, Pilkhuwa (Hapur), Uttar Pradesh. Call +91 99580 09868 or send a course enquiry online.",
      },
      { property: "og:title", content: "Contact CloudWings Aviation" },
      {
        property: "og:description",
        content: "Address, phone, email and enquiry form for CloudWings Aviation, Hapur.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHero
        breadcrumb="Contact"
        eyebrow="Get In Touch"
        title="Let's Start Your Aviation Journey"
        subtitle="Speak to our admission team about courses, eligibility, fees and the admission process."
      />

      <section className="px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-5">
            <Reveal>
              <InfoCard Icon={MapPin} title="Visit Us">
                <address className="text-muted-foreground text-sm not-italic">
                  {site.address.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </InfoCard>
            </Reveal>
            <Reveal delay={80}>
              <InfoCard Icon={Phone} title="Call Us">
                <div className="flex flex-col text-sm font-semibold">
                  {site.phones.map((phone) => (
                    <a key={phone} href={telLink(phone)} className="hover:text-primary">
                      {phone}
                    </a>
                  ))}
                </div>
              </InfoCard>
            </Reveal>
            <Reveal delay={140}>
              <InfoCard Icon={Mail} title="Email Us">
                <a
                  href={`mailto:${site.email}`}
                  className="hover:text-primary text-sm font-semibold break-all"
                >
                  {site.email}
                </a>
              </InfoCard>
            </Reveal>
            <Reveal delay={200}>
              <InfoCard Icon={Clock} title="Office Hours">
                <p className="text-muted-foreground text-sm">{site.officeHours}</p>
              </InfoCard>
            </Reveal>
            <Reveal delay={260}>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild className="flex-1">
                  <a href={telLink(site.phones[0])}>
                    <Phone /> Call Now
                  </a>
                </Button>
                <Button asChild variant="outline" className="flex-1">
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    <MessageCircle /> WhatsApp
                  </a>
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <EnquiryForm variant="contact" />
          </Reveal>
        </div>
      </section>

      <section className="bg-surface px-4 pb-16 sm:px-6 lg:pb-24">
        <Reveal className="mx-auto max-w-6xl">
          <div className="shadow-soft overflow-hidden rounded-3xl border border-border">
            <iframe
              title="CloudWings Aviation location map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.address.mapQuery)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[380px] w-full border-0"
            />
          </div>
        </Reveal>
      </section>
    </>
  );
}

function InfoCard({
  Icon,
  title,
  children,
}: {
  Icon: typeof MapPin;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-border/70 shadow-soft flex gap-4 rounded-2xl border bg-card p-6">
      <span className="bg-accent text-primary grid size-11 shrink-0 place-items-center rounded-xl">
        <Icon className="size-5" />
      </span>
      <div className="min-w-0">
        <h2 className="text-sm font-extrabold">{title}</h2>
        <div className="mt-2">{children}</div>
      </div>
    </div>
  );
}
