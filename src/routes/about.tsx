import { createFileRoute } from "@tanstack/react-router";
import { Check, Target, Users2, Wrench } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { CTASection } from "@/components/site/CTASection";
import { CountUp } from "@/components/site/CountUp";
import { stats } from "@/data/site";
import aboutImg from "@/assets/cwa-classroom.jpeg.asset.json";
import campusImg from "@/assets/cwa-batch-group.jpeg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Cloud Wing Aviation, Pilkhuwa Hapur" },
      {
        name: "description",
        content:
          "Learn about Cloud Wing Aviation, an aviation and hospitality training institute in Pilkhuwa (Hapur) focused on practical, industry-ready training.",
      },
      { property: "og:title", content: "About Cloud Wing Aviation" },
      {
        property: "og:description",
        content:
          "An aviation and hospitality training institute preparing students for cabin crew, airport, hospitality and retail careers.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const values = [
  {
    Icon: Target,
    title: "Industry Readiness",
    body: "Training built around the skills employers look for in aviation, hospitality and retail roles.",
  },
  {
    Icon: Users2,
    title: "Experienced Instructors",
    body: "Guidance from instructors who focus on communication, confidence and professional conduct.",
  },
  {
    Icon: Wrench,
    title: "Practical Learning",
    body: "Classroom concepts reinforced through simulations, activities and industry exposure.",
  },
];

function About() {
  return (
    <>
      <PageHero
        breadcrumb="About"
        eyebrow="About Us"
        title="An institute built around aviation careers"
        subtitle="CloudWings Aviation – An Airhostess Academy is one of India's emerging aviation training institutes, preparing students for careers in aviation, airport, hospitality and cargo industries."
      />

      <section className="px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Who We Are"
              title="Building Aviation Careers With Purpose"
              subtitle="Our programs focus on practical knowledge, professional skills, communication, customer service, safety awareness and industry readiness."
            />
            <Reveal delay={100}>
              <p className="text-muted-foreground mt-4 text-base leading-relaxed">
                Students join us from across Hapur, Pilkhuwa and the wider Delhi NCR region to
                prepare for customer-facing careers. Training combines classroom sessions with
                grooming, personality development and practical exposure so students step into
                interviews with genuine confidence.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  "1000+ successfully trained students",
                  "Industry experienced trainers",
                  "Airport visits & live exposure",
                  "100% Job Assistance",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-semibold">
                    <span className="bg-accent text-primary grid size-7 shrink-0 place-items-center rounded-full">
                      <Check className="size-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <div className="grid gap-4 sm:grid-cols-2">
              <img
                src={aboutImg.url}
                alt="CloudWings Aviation students in a smart classroom with their trainer"
                width={1200}
                height={1408}
                loading="lazy"
                className="shadow-soft aspect-[3/4] w-full rounded-3xl object-cover"
              />
              <img
                src={campusImg.url}
                alt="CloudWings Aviation batch photo with faculty"
                width={1200}
                height={900}
                loading="lazy"
                className="shadow-soft mt-0 aspect-[3/4] w-full rounded-3xl object-cover sm:mt-10"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            align="center"
            eyebrow="What Guides Us"
            title="A training approach focused on real careers"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map(({ Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 90}>
                <div className="border-border/70 shadow-soft h-full rounded-3xl border bg-card p-8">
                  <span className="from-navy to-primary grid size-12 place-items-center rounded-2xl bg-gradient-to-br text-white">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-6 text-lg font-extrabold">{title}</h3>
                  <p className="text-muted-foreground mt-3 text-sm leading-relaxed">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 70}>
                <div className="surface-navy rounded-2xl px-6 py-7 text-center">
                  <p className="text-sky text-3xl font-extrabold">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-navy-foreground/65 mt-2 text-xs font-semibold uppercase">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
