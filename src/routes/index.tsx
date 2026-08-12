import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, MessageCircle, Phone, Plane, Quote, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { CountUp } from "@/components/site/CountUp";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CourseCard } from "@/components/site/CourseCard";
import { CTASection } from "@/components/site/CTASection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { courses } from "@/data/courses";
import {
  achievements,
  careerPaths,
  facilities,
  faqs,
  studentBenefits,
  testimonials,
  trainingProcess,
  whyChoose,
} from "@/data/content";
import { site, stats, telLink, whatsappLink } from "@/data/site";
import batchGroup from "@/assets/cwa-batch-group.jpeg.asset.json";
import classroomImg from "@/assets/cwa-classroom.jpeg.asset.json";
import heroArt from "@/assets/hero-aviation.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CloudWings Aviation | Airhostess Academy, Pilkhuwa Hapur" },
      {
        name: "description",
        content:
          "CloudWings Aviation – An Airhostess Academy offers cabin crew, airport ground staff and hospitality & cargo courses with 100% job assistance. Admissions open.",
      },
      { property: "og:title", content: "CloudWings Aviation | An Airhostess Academy" },
      {
        property: "og:description",
        content:
          "Dream. Train. Fly. Succeed. Industry-oriented aviation training with airport visits, grooming, personality development and 100% job assistance.",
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
          name: "CloudWings Aviation – An Airhostess Academy",
          description:
            "Aviation, airport, hospitality and cargo training institute in Pilkhuwa (Hapur), Uttar Pradesh.",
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
      <WhyChoose />
      <CoursesSection />
      <FacilitiesSection />
      <ProcessSection />
      <Achievements />
      <Benefits />
      <WhyAviation />
      <CareersSection />
      <Testimonials />
      <Faqs />
      <CTASection
        title="Your Dream Aviation Career Starts Here"
        subtitle="Take the first step toward a successful future in aviation with expert training, practical exposure and dedicated career support. Admissions open now."
      />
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
              <Sparkles className="size-3.5" /> Admissions Open
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-6 text-4xl font-extrabold text-balance sm:text-5xl lg:text-6xl lg:leading-[1.05]">
              Launch Your Career in <span className="text-gradient-sky">Aviation</span> with
              CloudWings Aviation
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="text-sky mt-5 text-sm font-bold tracking-[0.2em] uppercase">
              Dream. Train. Fly. Succeed.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-navy-foreground/70 mt-4 max-w-xl text-base leading-relaxed sm:text-lg">
              Become a skilled aviation professional with industry-oriented training, experienced
              faculty, practical exposure and 100% Job Assistance.
            </p>
          </Reveal>
          <Reveal delay={260}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="accent" size="lg" className="w-full sm:w-auto">
                <Link to="/apply">
                  Apply Now <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outlineLight" size="lg" className="w-full sm:w-auto">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle /> Book Free Counselling
                </a>
              </Button>
            </div>
            <a
              href={telLink(site.phones[0])}
              className="text-navy-foreground/85 hover:text-sky mt-6 inline-flex items-center gap-2 text-sm font-bold"
            >
              <Phone className="size-4" /> Call Now: {site.phones[0]}
            </a>
          </Reveal>
          <Reveal delay={320}>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6">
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
            <p className="text-sky text-xl font-extrabold">1000+</p>
            <p className="text-navy-foreground/75 text-[11px] font-semibold">Students Trained</p>
          </div>
          <div className="float-slow absolute right-0 bottom-6 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md">
            <Plane className="text-sky size-5" />
            <p className="text-navy-foreground/85 text-xs font-semibold">
              Cabin Crew • Ground Staff
              <span className="text-navy-foreground/55 block font-medium">
                100% Job Assistance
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
    "1000+ trained students",
    "Modern infrastructure and smart classes",
    "Experienced, industry-oriented trainers",
  ];
  return (
    <section className="px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <img
              src={batchGroup.url}
              alt="CloudWings Aviation students and faculty in maroon academy uniform"
              width={1280}
              height={720}
              loading="lazy"
              className="shadow-lift aspect-[4/3] w-full rounded-3xl object-cover"
            />
            <div className="border-border/70 shadow-soft absolute -right-3 -bottom-6 rounded-2xl border bg-card px-5 py-4 sm:right-6">
              <p className="text-primary text-2xl font-extrabold">1000+</p>
              <p className="text-muted-foreground text-xs font-semibold">Students trained</p>
            </div>
          </div>
        </Reveal>
        <div>
          <SectionHeading
            eyebrow="About Us"
            title="Welcome to CloudWings Aviation"
            subtitle="CloudWings Aviation – An Airhostess Academy is one of India's emerging aviation training institutes dedicated to preparing students for successful careers in the aviation, airport, hospitality and cargo industries."
          />
          <Reveal delay={120}>
            <p className="text-muted-foreground mt-4 max-w-xl text-base leading-relaxed">
              Our mission is to transform passionate students into confident aviation professionals
              through practical learning, personality development, communication skills, grooming
              sessions and real industry exposure.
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
                Discover CloudWings Aviation <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="bg-surface px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          align="center"
          eyebrow="Why Choose CloudWings?"
          title="Everything you need to become industry ready"
        />
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((item, i) => (
            <Reveal key={item} delay={(i % 3) * 60}>
              <div className="border-border/70 hover:border-primary/30 hover:shadow-soft flex h-full items-center gap-3 rounded-2xl border bg-card px-5 py-4 transition-all">
                <span className="bg-accent text-primary grid size-7 shrink-0 place-items-center rounded-full">
                  <Check className="size-4" />
                </span>
                <span className="text-sm font-semibold">{item}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CoursesSection() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          align="center"
          eyebrow="Our Courses"
          title="Three Professional Career Courses"
          subtitle="Industry-oriented programs designed to help you take your first step toward a professional aviation career."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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

function FacilitiesSection() {
  return (
    <section className="bg-surface px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <img
            src={classroomImg.url}
            alt="Students in a CloudWings Aviation smart classroom with their trainer"
            width={1280}
            height={853}
            loading="lazy"
            className="shadow-lift aspect-[4/3] w-full rounded-3xl object-cover"
          />
        </Reveal>
        <div>
          <SectionHeading
            eyebrow="Our Facilities"
            title="Learning goes beyond classrooms"
            subtitle="At CloudWings Aviation, students train in an environment built for real industry readiness."
          />
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {facilities.map((facility, i) => (
              <Reveal key={facility.title} delay={(i % 2) * 60}>
                <div className="border-border/70 rounded-2xl border bg-card px-4 py-3 text-sm font-semibold">
                  {facility.title}
                </div>
              </Reveal>
            ))}
          </div>
          <Button asChild variant="outline" size="lg" className="mt-8">
            <Link to="/facilities">
              See All Facilities <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          align="center"
          eyebrow="Our Training Process"
          title="From admission to placement in seven steps"
        />
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trainingProcess.map((item, i) => (
            <Reveal key={item.step} delay={(i % 4) * 70} as="li">
              <div className="border-border/70 shadow-soft hover:border-primary/30 h-full rounded-3xl border bg-card p-6 transition-all hover:-translate-y-1">
                <span className="from-navy to-primary grid size-11 place-items-center rounded-2xl bg-gradient-to-br text-sm font-extrabold text-white">
                  {i + 1}
                </span>
                <p className="text-muted-foreground mt-5 text-[11px] font-bold tracking-[0.18em] uppercase">
                  {item.step}
                </p>
                <h3 className="mt-2 text-base font-extrabold text-balance">{item.title}</h3>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section className="surface-navy grid-lines relative overflow-hidden px-4 py-16 sm:px-6 lg:py-24">
      <div className="bg-sky/15 pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full blur-3xl" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          light
          align="center"
          eyebrow="Our Achievements"
          title="Numbers That Speak"
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map(({ title, Icon }, i) => (
            <Reveal key={title} delay={i * 70}>
              <div className="flex h-full items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                <span className="from-sky/30 text-sky grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br to-white/5">
                  <Icon className="size-5" />
                </span>
                <h3 className="text-navy-foreground text-base font-bold">{title}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="bg-surface px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          align="center"
          eyebrow="Student Benefits"
          title="Every student receives"
        />
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {studentBenefits.map((benefit, i) => (
            <Reveal key={benefit} delay={(i % 5) * 50}>
              <span className="border-border/70 shadow-soft inline-flex items-center gap-2 rounded-full border bg-card px-5 py-3 text-sm font-semibold">
                <Check className="text-primary size-4" /> {benefit}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyAviation() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <SectionHeading
          align="center"
          eyebrow="Why Aviation?"
          title="A fast-growing industry with global opportunities"
          subtitle="The aviation industry offers exciting career opportunities with excellent salary packages, global exposure, professional growth and dynamic work environments."
        />
        <Reveal delay={120}>
          <p className="text-muted-foreground mt-6 text-base leading-relaxed">
            CloudWings Aviation equips students with the knowledge, skills and confidence required
            to excel in this fast-growing industry.
          </p>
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
          subtitle="Training at CloudWings opens doors across airlines, airports, hospitality, cargo and logistics."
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

function Testimonials() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading align="center" eyebrow="Testimonials" title="What Our Students Say" />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, i) => (
            <Reveal key={item.name} delay={i * 80}>
              <figure className="border-border/70 shadow-soft flex h-full flex-col rounded-3xl border bg-card p-7">
                <Quote className="text-primary size-7" />
                <blockquote className="mt-5 flex-1 text-sm leading-relaxed">
                  “{item.quote}”
                </blockquote>
                <figcaption className="text-muted-foreground mt-6 text-xs font-bold tracking-wide uppercase">
                  {item.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faqs() {
  return (
    <section className="bg-surface px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          align="center"
          eyebrow="FAQ"
          title="Frequently Asked Questions"
        />
        <Reveal className="mt-10">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q}>
                <AccordionTrigger className="text-left text-base font-bold">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
