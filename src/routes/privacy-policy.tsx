import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { site } from "@/data/site";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | CloudWings Aviation" },
      {
        name: "description",
        content:
          "How CloudWings Aviation collects, uses and protects the information you share through enquiry and admission forms.",
      },
      { property: "og:title", content: "Privacy Policy | CloudWings Aviation" },
      {
        property: "og:description",
        content: "Our approach to handling enquiry and admission information.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/privacy-policy" },
    ],
    links: [{ rel: "canonical", href: "/privacy-policy" }],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <>
      <PageHero breadcrumb="Privacy Policy" eyebrow="Legal" title="Privacy Policy" />
      <section className="px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-muted-foreground">
          <Block title="Information We Collect">
            When you submit an enquiry or admission form, we collect the details you provide, such
            as your name, phone number, email address, age, qualification, city, course of interest
            and any message you write.
          </Block>
          <Block title="How We Use Your Information">
            Your information is used only to respond to your enquiry, share course and admission
            details, and contact you about your application.
          </Block>
          <Block title="Sharing">
            We do not sell your information. Details are shared internally with our admission and
            counselling team only.
          </Block>
          <Block title="Data Retention">
            Enquiry details are retained for as long as required to support your admission process
            and our internal records.
          </Block>
          <Block title="Your Choices">
            You may ask us to update or remove your details at any time by writing to{" "}
            <a href={`mailto:${site.email}`} className="text-primary font-semibold">
              {site.email}
            </a>
            .
          </Block>
          <Block title="Contact">
            For any privacy-related question, contact us at {site.phones[0]} or {site.email} during
            office hours ({site.officeHours}).
          </Block>
        </div>
      </section>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-foreground text-lg font-extrabold">{title}</h2>
      <p className="mt-3">{children}</p>
    </div>
  );
}
