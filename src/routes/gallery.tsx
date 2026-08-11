import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CTASection } from "@/components/site/CTASection";
import { cn } from "@/lib/utils";
import campus from "@/assets/gallery-campus.jpg";
import classroom from "@/assets/gallery-classroom.jpg";
import training from "@/assets/gallery-training.jpg";
import students from "@/assets/gallery-students.jpg";
import airport from "@/assets/gallery-airport.jpg";
import activities from "@/assets/gallery-activities.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Cloud Wing Aviation, Pilkhuwa Hapur" },
      {
        name: "description",
        content:
          "Photos of the Cloud Wing Aviation campus, classrooms, cabin crew training sessions, students, activities and aviation exposure visits.",
      },
      { property: "og:title", content: "Gallery | Cloud Wing Aviation" },
      {
        property: "og:description",
        content: "A look inside campus life and training at Cloud Wing Aviation.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: Gallery,
});

/** Replace `src` values here to swap in real photographs. */
const images = [
  { src: campus, alt: "Cloud Wing Aviation campus building", category: "Campus", tall: false },
  { src: classroom, alt: "Air-conditioned classroom session", category: "Classroom", tall: false },
  { src: training, alt: "Cabin crew service training in a cabin mock-up", category: "Training", tall: true },
  { src: students, alt: "Aviation students at the academy", category: "Students", tall: false },
  { src: activities, alt: "Grooming and personality development session", category: "Activities", tall: true },
  { src: airport, alt: "Students during an airport exposure visit", category: "Aviation Exposure", tall: false },
];

const categories = ["All", "Campus", "Classroom", "Training", "Students", "Activities", "Aviation Exposure"];

function Gallery() {
  const [active, setActive] = useState("All");
  const [index, setIndex] = useState<number | null>(null);

  const filtered = active === "All" ? images : images.filter((img) => img.category === active);
  const current = index !== null ? filtered[index] : null;

  const move = (dir: number) => {
    if (index === null) return;
    setIndex((index + dir + filtered.length) % filtered.length);
  };

  return (
    <>
      <PageHero
        breadcrumb="Gallery"
        eyebrow="Gallery"
        title="Life At Cloud Wing Aviation"
        subtitle="Campus, classrooms, training sessions and student activities."
      />

      <section className="px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActive(category);
                  setIndex(null);
                }}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs font-bold transition-colors",
                  active === category
                    ? "border-transparent bg-primary text-primary-foreground"
                    : "border-border bg-card hover:bg-secondary",
                )}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
            {filtered.map((image, i) => (
              <Reveal key={image.alt} delay={(i % 3) * 70}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  className="group shadow-soft relative block w-full overflow-hidden rounded-3xl"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className={cn(
                      "w-full object-cover transition-transform duration-500 group-hover:scale-105",
                      image.tall ? "aspect-[4/5]" : "aspect-[4/3]",
                    )}
                  />
                  <span className="bg-navy-deep/60 absolute inset-0 grid place-items-center opacity-0 transition-opacity group-hover:opacity-100">
                    <ZoomIn className="text-navy-foreground size-7" />
                  </span>
                  <span className="text-navy-foreground absolute bottom-3 left-3 rounded-full bg-black/40 px-3 py-1 text-[11px] font-bold backdrop-blur-sm">
                    {image.category}
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {current ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          className="fixed inset-0 z-60 grid place-items-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setIndex(null)}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setIndex(null)}
            className="absolute top-5 right-5 grid size-11 place-items-center rounded-full bg-white/10 text-white"
          >
            <X className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              move(-1);
            }}
            className="absolute left-3 grid size-11 place-items-center rounded-full bg-white/10 text-white sm:left-8"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              move(1);
            }}
            className="absolute right-3 grid size-11 place-items-center rounded-full bg-white/10 text-white sm:right-8"
          >
            <ChevronRight className="size-5" />
          </button>
          <figure onClick={(e) => e.stopPropagation()} className="max-w-4xl">
            <img
              src={current.src}
              alt={current.alt}
              className="max-h-[78vh] w-full rounded-2xl object-contain"
            />
            <figcaption className="mt-4 text-center text-sm text-white/70">
              {current.alt}
            </figcaption>
          </figure>
        </div>
      ) : null}

      <CTASection />
    </>
  );
}
