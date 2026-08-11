import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertCircle, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { CTASection } from "@/components/site/CTASection";
import { courses } from "@/data/courses";

export const Route = createFileRoute("/eligibility")({
  head: () => ({
    meta: [
      { title: "Course Eligibility | Cloud Wing Aviation, Hapur" },
      {
        name: "description",
        content:
          "Check age, academic and course-wise eligibility for cabin crew, airport management, hospitality and retail programs at Cloud Wing Aviation.",
      },
      { property: "og:title", content: "Eligibility | Cloud Wing Aviation" },
      {
        property: "og:description",
        content: "Course-wise eligibility criteria for aviation and hospitality programs.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/eligibility" },
    ],
    links: [{ rel: "canonical", href: "/eligibility" }],
  }),
  component: Eligibility,
});

function Eligibility() {
  return (
    <>
      <PageHero
        breadcrumb="Eligibility"
        eyebrow="Admissions"
        title="Start Your Journey With The Right Foundation"
        subtitle="Eligibility is straightforward. Most programs are open to students who have completed or are pursuing 10+2, within the age range specified for each course."
      />

      <section className="px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            align="center"
            eyebrow="Course-wise Eligibility"
            title="Find the criteria for your program"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {courses.map((course, i) => (
              <Reveal key={course.slug} delay={i * 80}>
                <div className="border-border/70 shadow-soft h-full rounded-3xl border bg-card p-7">
                  <span className="text-muted-foreground/50 text-sm font-extrabold">
                    {course.index}
                  </span>
                  <h3 className="mt-2 text-lg font-extrabold text-balance">{course.title}</h3>
                  <dl className="mt-6 space-y-3 text-sm">
                    <Row label="Age" value={course.ageRange} />
                    <Row label="Open To" value={course.gender} />
                    <Row label="Duration" value={course.duration} />
                    <Row label="Academic" value="10+2 completed or pursuing" />
                  </dl>
                  <Button asChild variant="outline" className="mt-7 w-full">
                    <Link to="/courses/$slug" params={{ slug: course.slug }}>
                      View Course
                    </Link>
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="border-border/70 shadow-soft h-full rounded-3xl border bg-card p-8">
              <span className="from-navy to-primary grid size-12 place-items-center rounded-2xl bg-gradient-to-br text-white">
                <GraduationCap className="size-5" />
              </span>
              <h2 className="mt-6 text-2xl font-extrabold">Academic Eligibility</h2>
              <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
                Our programs are designed for students who are currently pursuing or have completed
                10+2. Students with higher qualifications are also welcome to apply and may find the
                training useful for customer-facing roles across aviation, hospitality and retail.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="surface-navy shadow-lift flex h-full flex-col justify-between rounded-3xl p-8">
              <div>
                <span className="text-sky grid size-12 place-items-center rounded-2xl bg-white/10">
                  <AlertCircle className="size-5" />
                </span>
                <h2 className="mt-6 text-2xl font-extrabold">Please Note</h2>
                <p className="text-navy-foreground/70 mt-4 text-sm leading-relaxed">
                  Eligibility requirements may vary by course and admission intake. Contact our
                  admission team for the latest eligibility criteria.
                </p>
              </div>
              <Button asChild variant="accent" size="lg" className="mt-8 w-full sm:w-auto">
                <Link to="/apply">Check Your Eligibility</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-border/60 flex items-center justify-between gap-4 border-b pb-3 last:border-0">
      <dt className="text-muted-foreground font-semibold">{label}</dt>
      <dd className="text-right font-bold">{value}</dd>
    </div>
  );
}
