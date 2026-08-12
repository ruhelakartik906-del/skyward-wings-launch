import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { CTASection } from "@/components/site/CTASection";
import { careerPaths, suitabilityPoints } from "@/data/content";
import { courses } from "@/data/courses";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Career Opportunities in Aviation | CloudWings Aviation" },
      {
        name: "description",
        content:
          "Explore career paths after aviation training: cabin crew, airport ground staff, airport operations, hospitality, retail and customer service roles.",
      },
      { property: "og:title", content: "Career Opportunities | CloudWings Aviation" },
      {
        property: "og:description",
        content: "Where an aviation and hospitality training program can take your career.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/careers" },
    ],
    links: [{ rel: "canonical", href: "/careers" }],
  }),
  component: Careers,
});

function Careers() {
  return (
    <>
      <PageHero
        breadcrumb="Careers"
        eyebrow="Career Opportunities"
        title="Where Can Your Career Take You?"
        subtitle="Training at CloudWings Aviation prepares students for customer-facing roles across airlines, airports, hospitality and organised retail."
      />

      <section className="px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            align="center"
            eyebrow="Career Pathways"
            title="Six directions your training can lead to"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {careerPaths.map(({ title, description, Icon }, i) => (
              <Reveal key={title} delay={(i % 3) * 80}>
                <div className="group border-border/70 shadow-soft hover:shadow-lift hover:border-primary/30 h-full rounded-3xl border bg-card p-7 transition-all duration-300 hover:-translate-y-1">
                  <span className="from-navy to-primary grid size-12 place-items-center rounded-2xl bg-gradient-to-br text-white">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-6 text-base font-extrabold">{title}</h3>
                  <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                    {description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-navy grid-lines relative overflow-hidden px-4 py-16 sm:px-6 lg:py-24">
        <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            light
            eyebrow="Right Fit"
            title="Is Aviation Right For You?"
            subtitle="These programs are suitable for students who:"
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {suitabilityPoints.map((point, i) => (
              <Reveal key={point} delay={i * 60} as="li">
                <div className="text-navy-foreground/85 flex h-full items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-semibold">
                  <Check className="text-sky size-4 shrink-0" />
                  {point}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            align="center"
            eyebrow="Start Here"
            title="Pick the program that matches your goal"
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((course, i) => (
              <Reveal key={course.slug} delay={i * 70}>
                <Link
                  to="/courses/$slug"
                  params={{ slug: course.slug }}
                  className="border-border/70 hover:border-primary/40 hover:shadow-soft group flex h-full flex-col justify-between rounded-2xl border bg-card p-6 transition-all hover:-translate-y-1"
                >
                  <h3 className="text-sm font-extrabold text-balance">{course.title}</h3>
                  <span className="text-primary mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase">
                    View Course <ArrowRight className="size-3.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Button asChild size="lg">
              <Link to="/apply">Apply Now</Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
