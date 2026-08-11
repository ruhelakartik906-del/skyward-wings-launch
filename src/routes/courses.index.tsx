import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CourseCard } from "@/components/site/CourseCard";
import { CTASection } from "@/components/site/CTASection";
import { SectionHeading } from "@/components/site/SectionHeading";
import { courses } from "@/data/courses";

export const Route = createFileRoute("/courses/")({
  head: () => ({
    meta: [
      { title: "Aviation & Hospitality Courses | Cloud Wing Aviation" },
      {
        name: "description",
        content:
          "Diploma programs in air hostess & cabin crew services, airport management & ground services, hospitality management and retail management in Hapur.",
      },
      { property: "og:title", content: "Courses | Cloud Wing Aviation" },
      {
        property: "og:description",
        content:
          "Explore cabin crew, airport management, hospitality and retail diploma programs at Cloud Wing Aviation.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/courses" },
    ],
    links: [{ rel: "canonical", href: "/courses" }],
  }),
  component: CoursesPage,
});

function CoursesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Courses"
        eyebrow="Our Programs"
        title="Explore Your Career Path"
        subtitle="Industry-focused programs designed to help you take your first step toward a professional career."
      />

      <section className="px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            align="center"
            eyebrow="Choose Your Program"
            title="Four career-focused diploma programs"
            subtitle="Each program blends classroom learning with communication, grooming and practical exposure."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((course, i) => (
              <CourseCard key={course.slug} course={course} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Not sure which program suits you?" />
    </>
  );
}
