import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Plane, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { CountUp } from "@/components/site/CountUp";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CourseCard } from "@/components/site/CourseCard";
import { CTASection } from "@/components/site/CTASection";
import { courses } from "@/data/courses";
import { careerPaths, suitabilityPoints } from "@/data/content";
import { stats } from "@/data/site";
import heroArt from "@/assets/hero-aviation.png";
import aboutImg from "@/assets/about-training.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cloud Wing Aviation | Aviation & Hospitality Institute, Hapur" },
      {
        name: "description",
        content:
          "Cloud Wing Aviation in Pilkhuwa (Hapur) offers cabin crew, airport management, hospitality and retail training programs for students after 10+2. Apply now.",
      },
      { property: "og:title", content: "Cloud Wing Aviation | Aviation & Hospitality Institute" },
      {
        property: "og:description",
        content:
          "Industry-focused aviation and hospitality training in Pilkhuwa, Hapur — cabin crew, airport management, hospitality and retail programs.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: "Cloud Wing Aviation",
          description:
            "Aviation and hospitality training institute in Pilkhuwa (Hapur), Uttar Pradesh.",
          telephone: "+91 99580 09868",
          email: "contactus@cloudwingsaviation.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Green Park Colony, Pillar-131, NH-9, Near Railway Station",
            addressLocality: "Pilkhuwa (Hapur)",
            addressRegion: "Uttar Pradesh",
            postalCode: "245304",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <AboutPreview />
      <CoursesSection />
      <CareersSection />
      <Suitability />
      <CTASection />
    </>
  );
}

function Hero() {
  return (
    <section className="surface-navy grid-lines relative overflow-hidden px-4 pt-28 pb-16 sm:px-6 lg:pt-36 lg:pb-24">
      <div className="bg-sky/20 pointer-events-none absolute -top-24 right-0 h-[28rem] w-[28rem] rounded-full blur-3xl" />
      <div className="bg-primary/30 pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Reveal>
            <span className="text-sky inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] font-bold tracking-[0.18em] uppercase">
              <Sparkles className="size-3.5" /> Aviation • Hospitality • Career
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-6 text-4xl font-extrabold text-balance sm:text-5xl lg:text-6xl lg:leading-[1.05]">
              Your Journey to a Career in <span className="text-gradient-sky">Aviation</span> Starts
              Here.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="text-navy-foreground/70 mt-6 max-w-xl text-base leading-relaxed sm:text-lg">
              Industry-focused training designed to prepare aspiring professionals for careers
              across cabin crew, airport operations, hospitality and retail.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="accent" size="lg" className="w-full sm:w-auto">
                <Link to="/courses">
                  Explore Courses <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outlineLight" size="lg" className="w-full sm:w-auto">
                <Link to="/apply">Apply Now</Link>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6">
              {stats.slice(0, 3).map((stat) => (
                <div key={stat.label}>
                  <dt className="text-sky text-2xl font-extrabold">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </dt>
                  <dd className="text-navy-foreground/60 mt-1 text-xs font-medium">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="relative">
          <div className="from-sky/25 absolute inset-8 rounded-full bg-gradient-to-br to-transparent blur-2xl" />
          <img
            src={heroArt}
            alt="3D illustration of an aeroplane, airport terminal, boarding pass, passport and luggage"
            width={1280}
            height={1280}
            className="float-slow relative mx-auto w-full max-w-xl drop-shadow-2xl"
          />
          <div className="float-slower absolute top-4 -left-1 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md sm:left-4">
            <p className="text-sky text-xl font-extrabold">25+</p>
            <p className="text-navy-foreground/75 text-[11px] font-semibold">Years of Experience</p>
          </div>
          <div className="float-slow absolute right-0 bottom-6 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md">
            <Plane className="text-sky size-5" />
            <p className="text-navy-foreground/85 text-xs font-semibold">
              Cabin Crew • Ground Staff
              <span className="text-navy-foreground/55 block font-medium">
                Career-ready training
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="bg-surface px-4 py-14 sm:px-6">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 80}>
            <div className="border-border/70 shadow-soft h-full rounded-2xl border bg-card px-6 py-7 text-center">
              <p className="text-navy text-3xl font-extrabold sm:text-4xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-muted-foreground mt-2 text-xs font-semibold tracking-wide uppercase">
                {stat.label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function AboutPreview() {
  const points = [
    "High-quality aviation training",
    "Experienced instructors",
    "Practical industry exposure",
  ];
  return (
    <section className="px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <img
              src={aboutImg}
              alt="Cabin crew trainees at Cloud Wing Aviation training academy"
              width={1200}
              height={1408}
              loading="lazy"
              className="shadow-lift aspect-[4/5] w-full rounded-3xl object-cover"
            />
            <div className="border-border/70 shadow-soft absolute -right-3 -bottom-6 rounded-2xl border bg-card px-5 py-4 sm:right-6">
              <p className="text-primary text-2xl font-extrabold">1400+</p>
              <p className="text-muted-foreground text-xs font-semibold">Students trained</p>
            </div>
          </div>
        </Reveal>
        <div>
          <SectionHeading
            eyebrow="About Cloud Wing Aviation"
            title="Building Aviation Careers With Purpose"
            subtitle="Cloud Wing Aviation is a reputable aviation institute dedicated to providing high-quality training for aspiring aviation professionals."
          />
          <Reveal delay={120}>
            <p className="text-muted-foreground mt-4 max-w-xl text-base leading-relaxed">
              Our programs focus on practical knowledge, professional skills, communication,
              customer service, safety awareness and industry readiness.
            </p>
            <ul className="mt-8 space-y-4">
              {points.map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <span className="bg-accent text-primary grid size-8 shrink-0 place-items-center rounded-full">
                    <Check className="size-4" />
                  </span>
                  <span className="text-sm font-semibold">{point}</span>
                </li>
              ))}
            </ul>
            <Button asChild variant="outline" size="lg" className="mt-9">
              <Link to="/about">
                Discover Cloud Wing Aviation <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CoursesSection() {
  return (
    <section className="bg-surface px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          align="center"
          eyebrow="Our Programs"
          title="Explore Your Career Path"
          subtitle="Industry-focused programs designed to help you take your first step toward a professional career."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((course, i) => (
            <CourseCard key={course.slug} course={course} delay={i * 80} />
          ))}
        </div>
        <Reveal className="mt-12 text-center">
          <Button asChild size="lg">
            <Link to="/courses">
              View All Courses <ArrowRight />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

function CareersSection() {
  return (
    <section className="surface-navy relative overflow-hidden px-4 py-16 sm:px-6 lg:py-24">
      <div className="bg-primary/25 pointer-events-none absolute top-1/3 -left-24 h-72 w-72 rounded-full blur-3xl" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          light
          align="center"
          eyebrow="Career Pathways"
          title="Where Can Your Career Take You?"
          subtitle="Aviation training opens doors across airports, airlines, hospitality and organised retail."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {careerPaths.map(({ title, description, Icon }, i) => (
            <Reveal key={title} delay={i * 70}>
              <div className="group h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/10">
                <span className="from-sky/30 text-sky grid size-12 place-items-center rounded-xl bg-gradient-to-br to-white/5">
                  <Icon className="size-5" />
                </span>
                <h3 className="text-navy-foreground mt-5 text-base font-bold">{title}</h3>
                <p className="text-navy-foreground/65 mt-2 text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 text-center">
          <Button asChild variant="accent" size="lg">
            <Link to="/careers">
              Explore Career Opportunities <ArrowRight />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

function Suitability() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          eyebrow="Right Fit"
          title="Is Aviation Right For You?"
          subtitle="These programs are suitable for students who see themselves in a professional, people-facing career."
        />
        <ol className="relative space-y-5 border-l border-dashed border-border pl-8">
          {suitabilityPoints.map((point, i) => (
            <Reveal key={point} delay={i * 60} as="li">
              <span className="border-primary/30 bg-background text-primary absolute -left-[13px] grid size-6 place-items-center rounded-full border text-[10px] font-bold">
                {i + 1}
              </span>
              <div className="border-border/70 hover:border-primary/30 hover:shadow-soft rounded-2xl border bg-card px-5 py-4 text-sm font-semibold transition-all">
                {point}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
