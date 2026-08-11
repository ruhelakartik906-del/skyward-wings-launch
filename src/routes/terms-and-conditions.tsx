import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { site } from "@/data/site";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | Cloud Wing Aviation" },
      {
        name: "description",
        content:
          "Terms governing the use of the Cloud Wing Aviation website, course information, enquiries and admissions.",
      },
      { property: "og:title", content: "Terms & Conditions | Cloud Wing Aviation" },
      {
        property: "og:description",
        content: "Website and admission enquiry terms for Cloud Wing Aviation.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/terms-and-conditions" },
    ],
    links: [{ rel: "canonical", href: "/terms-and-conditions" }],
  }),
  component: Terms,
});

function Terms() {
  return (
    <>
      <PageHero breadcrumb="Terms & Conditions" eyebrow="Legal" title="Terms & Conditions" />
      <section className="px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-muted-foreground">
          <Block title="Use of This Website">
            The content on this website is provided for general information about Cloud Wing
            Aviation and its training programs.
          </Block>
          <Block title="Course Information">
            Course duration, eligibility, curriculum and admission intake may change. Please confirm
            the latest details with our admission team before applying.
          </Block>
          <Block title="Enquiries and Admissions">
            Submitting an enquiry form does not confirm admission. Admission is subject to the
            institute's applicable eligibility criteria and admission process.
          </Block>
          <Block title="Fees">
            The institute's fee and refund policy applies as officially notified at the time of
            admission.
          </Block>
          <Block title="Student Conduct">
            Enrolled students are expected to follow the academy's rules and regulations, including
            safety, attendance, conduct, uniform and grooming standards.
          </Block>
          <Block title="Contact">
            For clarification on these terms, contact us at {site.phones[0]} or {site.email}.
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
