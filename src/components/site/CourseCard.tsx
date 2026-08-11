import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Users } from "lucide-react";
import type { Course } from "@/data/courses";
import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";

const illustrations: Record<string, string> = {
  "air-hostess-cabin-crew": "M2 16l20-6-3 8-6-1-4 4-1-4z",
};

export function CourseCard({ course, delay = 0 }: { course: Course; delay?: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <article className="group border-border/70 shadow-soft hover:shadow-lift relative flex h-full flex-col overflow-hidden rounded-3xl border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30">
        <div className="from-sky/25 pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-gradient-to-br to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="relative flex items-start justify-between">
          <CourseGlyph slug={course.slug} />
          <span className="text-muted-foreground/40 text-3xl font-extrabold">{course.index}</span>
        </div>
        <h3 className="relative mt-6 text-lg leading-snug font-extrabold text-balance">
          {course.title}
        </h3>
        <p className="text-muted-foreground relative mt-3 text-sm leading-relaxed">
          {course.description}
        </p>
        <dl className="relative mt-6 grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-2xl bg-secondary px-3 py-3">
            <dt className="text-muted-foreground flex items-center gap-1.5 font-semibold">
              <Clock className="size-3.5" /> Duration
            </dt>
            <dd className="mt-1 font-bold">{course.duration}</dd>
          </div>
          <div className="rounded-2xl bg-secondary px-3 py-3">
            <dt className="text-muted-foreground flex items-center gap-1.5 font-semibold">
              <Users className="size-3.5" /> Eligibility
            </dt>
            <dd className="mt-1 font-bold">
              {course.ageRange}
              <span className="text-muted-foreground block font-medium">{course.gender}</span>
            </dd>
          </div>
        </dl>
        <div className="relative mt-6 pt-2">
          <Button asChild variant="outline" className="w-full">
            <Link to="/courses/$slug" params={{ slug: course.slug }}>
              View Course <ArrowRight />
            </Link>
          </Button>
        </div>
      </article>
    </Reveal>
  );
}

function CourseGlyph({ slug }: { slug: string }) {
  return (
    <span className="from-navy to-primary shadow-soft grid size-14 place-items-center rounded-2xl bg-gradient-to-br">
      <svg viewBox="0 0 24 24" className="size-7 fill-none stroke-white stroke-[1.6]">
        {slug === "air-hostess-cabin-crew" ? (
          <path
            d={illustrations[slug]}
            strokeLinejoin="round"
            className="fill-white/15"
          />
        ) : null}
        {slug === "airport-management-ground-services" ? (
          <>
            <path d="M3 20h18" strokeLinecap="round" />
            <path d="M5 20V9l7-4 7 4v11" strokeLinejoin="round" className="fill-white/15" />
            <path d="M10 20v-5h4v5" strokeLinejoin="round" />
          </>
        ) : null}
        {slug === "hospitality-management" ? (
          <>
            <path d="M3 20h18" strokeLinecap="round" />
            <path d="M4 20v-7h16v7" strokeLinejoin="round" className="fill-white/15" />
            <path d="M7 13V8h10v5" strokeLinejoin="round" />
            <path d="M12 4v4" strokeLinecap="round" />
          </>
        ) : null}
        {slug === "retail-management" ? (
          <>
            <path d="M5 8h14l-1 12H6L5 8z" strokeLinejoin="round" className="fill-white/15" />
            <path d="M9 8a3 3 0 0 1 6 0" strokeLinecap="round" />
          </>
        ) : null}
      </svg>
    </span>
  );
}
