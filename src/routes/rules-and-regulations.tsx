import { createFileRoute } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CTASection } from "@/components/site/CTASection";

export const Route = createFileRoute("/rules-and-regulations")({
  head: () => ({
    meta: [
      { title: "Rules & Regulations | Cloud Wing Aviation" },
      {
        name: "description",
        content:
          "Academy rules covering safety, attendance, code of conduct, uniform and grooming, performance, facilities and fees at Cloud Wing Aviation.",
      },
      { property: "og:title", content: "Rules & Regulations | Cloud Wing Aviation" },
      {
        property: "og:description",
        content: "Student rules and regulations followed at Cloud Wing Aviation.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/rules-and-regulations" },
    ],
    links: [{ rel: "canonical", href: "/rules-and-regulations" }],
  }),
  component: Rules,
});

const rules = [
  {
    title: "Safety First",
    body: "Students must follow safety protocols during training, simulations and on academy premises.",
  },
  {
    title: "Attendance & Punctuality",
    body: "Regular attendance is mandatory for theoretical classes, simulations and practical training.",
  },
  {
    title: "Code of Conduct",
    body: "Students must maintain professional behaviour and respect instructors, peers and staff.",
  },
  {
    title: "Uniform & Grooming",
    body: "Students must follow prescribed uniform and grooming standards.",
  },
  {
    title: "Academic & Skill Performance",
    body: "Students must meet required academic and skill standards.",
  },
  {
    title: "Facilities & Equipment",
    body: "Students must use academy facilities and equipment responsibly.",
  },
  {
    title: "Fees",
    body: "The institute's fee and refund policy applies as officially notified at the time of admission. Please contact the admission office for the applicable fee and refund terms.",
  },
];

function Rules() {
  return (
    <>
      <PageHero
        breadcrumb="Rules & Regulations"
        eyebrow="Student Policy"
        title="Rules & Regulations"
        subtitle="These guidelines help maintain a professional, safe and disciplined training environment for every student."
      />

      <section className="px-4 py-16 sm:px-6 lg:py-24">
        <Reveal className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible defaultValue="rule-0">
            {rules.map((rule, i) => (
              <AccordionItem key={rule.title} value={`rule-${i}`}>
                <AccordionTrigger className="text-left text-base font-bold">
                  {rule.title}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                  {rule.body}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </section>

      <CTASection title="Have a question about academy policy?" />
    </>
  );
}
