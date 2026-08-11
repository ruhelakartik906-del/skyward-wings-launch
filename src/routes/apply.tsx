import { createFileRoute } from "@tanstack/react-router";
import { Check, Clock, Phone } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { site, telLink } from "@/data/site";

export const Route = createFileRoute("/apply")({
  head: () => ({
    meta: [
      { title: "Apply Now | Admission Enquiry — Cloud Wing Aviation" },
      {
        name: "description",
        content:
          "Submit an admission enquiry for cabin crew, airport management, hospitality or retail programs at Cloud Wing Aviation, Pilkhuwa (Hapur).",
      },
      { property: "og:title", content: "Apply Now | Cloud Wing Aviation" },
      {
        property: "og:description",
        content: "Take the first step toward your aviation career — submit an admission enquiry.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/apply" },
    ],
    links: [{ rel: "canonical", href: "/apply" }],
  }),
  component: Apply,
});

const reasons = [
  "Industry-focused, practical training",
  "Experienced instructors and small-group attention",
  "Grooming, communication and interview preparation",
  "Airport visits and practical exposure",
  "Dedicated placement cell",
];

function Apply() {
  return (
    <>
      <PageHero
        breadcrumb="Apply Now"
        eyebrow="Admissions Open"
        title="Take The First Step Toward Your Aviation Career"
        subtitle="Fill in your details and our admission team will contact you with course guidance, eligibility and the next steps."
      />

      <section className="px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <EnquiryForm variant="apply" />
          </Reveal>
          <div className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={100}>
              <div className="surface-navy shadow-lift rounded-3xl p-7">
                <h2 className="text-lg font-extrabold">Why students choose us</h2>
                <ul className="mt-5 space-y-3">
                  {reasons.map((reason) => (
                    <li
                      key={reason}
                      className="text-navy-foreground/80 flex items-start gap-3 text-sm"
                    >
                      <Check className="text-sky mt-0.5 size-4 shrink-0" />
                      {reason}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={160}>
              <div className="border-border/70 shadow-soft rounded-3xl border bg-card p-7">
                <h2 className="text-sm font-extrabold">Prefer to talk first?</h2>
                <p className="text-muted-foreground mt-2 text-sm">
                  Our counsellors are available during office hours.
                </p>
                <div className="mt-5 space-y-3 text-sm font-semibold">
                  {site.phones.map((phone) => (
                    <a
                      key={phone}
                      href={telLink(phone)}
                      className="hover:text-primary flex items-center gap-3"
                    >
                      <Phone className="text-primary size-4" /> {phone}
                    </a>
                  ))}
                  <p className="text-muted-foreground flex items-center gap-3 font-medium">
                    <Clock className="text-primary size-4" /> {site.officeHours}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
