import { createFileRoute } from "@tanstack/react-router";
import {
  Armchair,
  BookOpen,
  Briefcase,
  Building2,
  MonitorPlay,
  Plane,
  Presentation,
  Snowflake,
  Waves,
  Wifi,
  Wrench,
} from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { CTASection } from "@/components/site/CTASection";
import { facilities } from "@/data/content";
import classroomImg from "@/assets/gallery-classroom.jpg";

const icons = [
  Wifi,
  Snowflake,
  Presentation,
  MonitorPlay,
  BookOpen,
  Armchair,
  Briefcase,
  Building2,
  Wrench,
  Plane,
  Waves,
];

export const Route = createFileRoute("/facilities")({
  head: () => ({
    meta: [
      { title: "Campus Facilities | Cloud Wing Aviation, Hapur" },
      {
        name: "description",
        content:
          "Wi-Fi campus, air-conditioned classrooms, audio-visual aids, reference library, placement cell, airport visits, flying experience and swimming classes.",
      },
      { property: "og:title", content: "Facilities | Cloud Wing Aviation" },
      {
        property: "og:description",
        content: "A training environment built for professional growth.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/facilities" },
    ],
    links: [{ rel: "canonical", href: "/facilities" }],
  }),
  component: Facilities,
});

function Facilities() {
  return (
    <>
      <PageHero
        breadcrumb="Facilities"
        eyebrow="Campus"
        title="Learn In An Environment Built For Professional Growth"
        subtitle="Classrooms, learning resources and practical exposure that support day-to-day training."
      />

      <section className="px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            align="center"
            eyebrow="What We Offer"
            title="Facilities that support real training"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((facility, i) => {
              const Icon = icons[i % icons.length]!;
              return (
                <Reveal key={facility.title} delay={(i % 3) * 80}>
                  <div className="group border-border/70 shadow-soft hover:shadow-lift hover:border-primary/30 relative h-full overflow-hidden rounded-3xl border bg-card p-7 transition-all duration-300 hover:-translate-y-1">
                    <div className="from-sky/20 pointer-events-none absolute -top-14 -right-14 size-36 rounded-full bg-gradient-to-br to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                    <span className="from-navy to-primary relative grid size-12 place-items-center rounded-2xl bg-gradient-to-br text-white">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="relative mt-6 text-base font-extrabold">{facility.title}</h3>
                    <p className="text-muted-foreground relative mt-2 text-sm leading-relaxed">
                      {facility.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-surface px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <img
              src={classroomImg}
              alt="Air-conditioned classroom with projector at Cloud Wing Aviation"
              width={1200}
              height={900}
              loading="lazy"
              className="shadow-lift aspect-[4/3] w-full rounded-3xl object-cover"
            />
          </Reveal>
          <SectionHeading
            eyebrow="Beyond The Classroom"
            title="Practical exposure is part of the programme"
            subtitle="Airport visits, service simulations, swimming classes and flying experience give students a feel for the environments they are training for, alongside grooming and interview preparation from a dedicated placement cell."
          />
        </div>
      </section>

      <CTASection />
    </>
  );
}
