import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowRight,
  Briefcase,
  Check,
  Clock,
  GraduationCap,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CTASection } from "@/components/site/CTASection";
import { getCourse, type Course } from "@/data/courses";
import { site, telLink } from "@/data/site";

export const Route = createFileRoute("/courses/$slug")({
  loader: ({ params }) => {
    const course = getCourse(params.slug);
    if (!course) throw notFound();
    return { course };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Course not found" }, { name: "robots", content: "noindex" }] };
    }
    const { course } = loaderData;
    return {
      meta: [
        { title: `${course.title} | Cloud Wing Aviation` },
        { name: "description", content: course.description.slice(0, 155) },
        { property: "og:title", content: `${course.title} | Cloud Wing Aviation` },
        { property: "og:description", content: course.description.slice(0, 155) },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/courses/${course.slug}` },
      ],
      links: [{ rel: "canonical", href: `/courses/${course.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Course",
            name: course.title,
            description: course.description,
            provider: {
              "@type": "EducationalOrganization",
              name: "Cloud Wing Aviation",
            },
          }),
        },
      ],
    };
  },
  notFoundComponent: CourseNotFound,
  component: CourseDetail,
});

function CourseNotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <h1 className="text-3xl font-extrabold">Course not found</h1>
      <p className="text-muted-foreground mt-3 text-sm">
        The program you are looking for is not available.
      </p>
      <Button asChild className="mt-6">
        <Link to="/courses">View all courses</Link>
      </Button>
    </div>
  );
}

function CourseDetail() {
  const { course } = Route.useLoaderData() as { course: Course };

  const facts = [
    { Icon: Clock, label: "Duration", value: course.duration },
    { Icon: Users, label: "Age", value: course.ageRange },
    { Icon: GraduationCap, label: "Open To", value: course.gender },
  ];

  return (
    <>
      <PageHero
        breadcrumb={course.shortTitle}
        eyebrow={`Program ${course.index}`}
        title={course.title}
        subtitle={course.description}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="accent" size="lg">
            <Link to="/apply">Apply Now</Link>
          </Button>
          <Button asChild variant="outlineLight" size="lg">
            <Link to="/eligibility">View Eligibility</Link>
          </Button>
        </div>
        <dl className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
          {facts.map(({ Icon, label, value }) => (
            <div key={label} className="rounded-2xl border border-white/12 bg-white/5 px-5 py-4">
              <dt className="text-sky flex items-center gap-2 text-[11px] font-bold tracking-wide uppercase">
                <Icon className="size-3.5" /> {label}
              </dt>
              <dd className="text-navy-foreground mt-1.5 text-sm font-bold">{value}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section className="px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <SectionHeading eyebrow="Course Overview" title="What this program covers" />
            <Reveal delay={80}>
              <p className="text-muted-foreground mt-5 text-base leading-relaxed">
                {course.overview}
              </p>
            </Reveal>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              <ListCard title="Who Should Join" items={course.whoShouldJoin} Icon={Target} />
              <ListCard title="Skills You Develop" items={course.skills} Icon={Sparkles} />
              <ListCard title="Training Approach" items={course.trainingApproach} Icon={Check} />
              <ListCard
                title="Practical Exposure"
                items={course.practicalExposure}
                Icon={Briefcase}
              />
            </div>

            <div className="mt-12">
              <h2 className="text-2xl font-extrabold">Career Opportunities</h2>
              <div className="mt-5 flex flex-wrap gap-3">
                {course.careers.map((career) => (
                  <span
                    key={career}
                    className="border-border bg-secondary rounded-full border px-4 py-2 text-sm font-semibold"
                  >
                    {career}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-12">
              <h2 className="text-2xl font-extrabold">Frequently Asked Questions</h2>
              <Accordion type="single" collapsible className="mt-5">
                {course.faq.map((item, i) => (
                  <AccordionItem key={item.q} value={`faq-${i}`}>
                    <AccordionTrigger className="text-left text-sm font-bold">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <div className="surface-navy shadow-lift rounded-3xl p-7">
                <h2 className="text-lg font-extrabold">Course Highlights</h2>
                <ul className="mt-5 space-y-3">
                  {course.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="text-navy-foreground/80 flex items-start gap-3 text-sm"
                    >
                      <Check className="text-sky mt-0.5 size-4 shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>
                <Button asChild variant="accent" className="mt-7 w-full">
                  <Link to="/apply">
                    Apply Now <ArrowRight />
                  </Link>
                </Button>
                <Button asChild variant="outlineLight" className="mt-3 w-full">
                  <a href={telLink(site.phones[0])}>Talk to Counsellor</a>
                </Button>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      <CTASection title={`Ready to start ${course.shortTitle} training?`} />

      {/* Sticky mobile enquiry bar */}
      <div className="border-border/70 bg-background/95 fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t px-4 py-3 backdrop-blur-md lg:hidden">
        <Button asChild variant="outline" className="flex-1">
          <a href={telLink(site.phones[0])}>Call Us</a>
        </Button>
        <Button asChild className="flex-1">
          <Link to="/apply">Enquire Now</Link>
        </Button>
      </div>
      <div className="h-16 lg:hidden" aria-hidden="true" />
    </>
  );
}

function ListCard({
  title,
  items,
  Icon,
}: {
  title: string;
  items: string[];
  Icon: typeof Check;
}) {
  return (
    <Reveal>
      <div className="border-border/70 shadow-soft h-full rounded-3xl border bg-card p-6">
        <span className="bg-accent text-primary grid size-10 place-items-center rounded-xl">
          <Icon className="size-4.5" />
        </span>
        <h3 className="mt-5 text-base font-extrabold">{title}</h3>
        <ul className="mt-4 space-y-2.5">
          {items.map((item) => (
            <li key={item} className="text-muted-foreground flex items-start gap-2.5 text-sm">
              <Check className="text-primary mt-0.5 size-4 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
