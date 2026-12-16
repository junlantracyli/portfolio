import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/lib/data";
import CaseStudySection from "@/components/CaseStudySection";
import PlatformMap from "@/components/PlatformMap";
import VrDrumGameCaseStudy from "@/components/VrDrumGameCaseStudy";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export function generateStaticParams() {
  return projects
    .filter((p) => p.caseStudy)
    .map((p) => ({ id: p.id }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project || !project.caseStudy) {
    notFound();
  }

  if (project.id === "vr-drum-game") {
    return (
      <div id="top" className="flex w-full flex-col">
        <Nav />
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 py-16 sm:px-12 lg:px-20 lg:py-20">
          <VrDrumGameCaseStudy />
          <Footer />
        </div>
      </div>
    );
  }

  return (
    <div id="top" className="flex w-full flex-col">
      <Nav />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 py-16 sm:px-12 lg:px-20 lg:py-20">
        <Link
          href="/#work"
          className="label w-fit text-base text-current/45 transition-colors hover:text-current"
        >
          ← Back to projects
        </Link>

        <header className="flex flex-col gap-5">
          <div className="flex items-baseline justify-between gap-2">
            <p className="label text-base text-current/45">
              {project.category === "professional"
                ? "Professional Work"
                : "Personal Project"}
            </p>
            <span className="label text-base text-current/35">
              {project.year}
            </span>
          </div>
          <h1 className="text-6xl text-current/90 sm:text-7xl">{project.name}</h1>
          <p className="max-w-3xl text-2xl leading-relaxed text-current/60">
            {project.description}
          </p>
          {project.href && project.linkLabel ? (
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="label w-fit text-base text-current/45 transition-colors hover:text-current"
            >
              {project.linkLabel} ↗
            </a>
          ) : null}
        </header>

        {"caseStudyImages" in project && project.caseStudyImages ? (
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
            <div className="flex flex-col gap-4">
              <p className="label text-xl text-current/45">Before</p>
              <div className="overflow-hidden rounded-[1.5rem] border border-current/10 bg-current/[0.03]">
                <Image
                  src={project.caseStudyImages.before}
                  alt={`${project.name} — before`}
                  width={1600}
                  height={1067}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <p className="label text-xl text-current/45">After</p>
              <div className="overflow-hidden rounded-[1.5rem] border border-current/10 bg-current/[0.03]">
                <Image
                  src={project.caseStudyImages.after}
                  alt={`${project.name} — after`}
                  width={1600}
                  height={1067}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          </div>
        ) : null}

        {"platformMap" in project && project.platformMap ? (
          <div className="flex flex-col gap-4">
            <p className="label text-xl text-current/45">Platform Map</p>
            <p className="max-w-2xl text-lg leading-relaxed text-current/60 sm:text-xl">
              How a non-technical founder moves from idea to roadmap to a
              deployed app, and the systems behind each step.
            </p>
            <PlatformMap />
          </div>
        ) : null}

        {(() => {
          const sections = [
            { id: "problem", label: "Problem", text: project.caseStudy.problem },
            { id: "approach", label: "Approach", text: project.caseStudy.approach },
            {
              id: "takeaways",
              label: "Takeaways",
              text: project.caseStudy.takeaways,
            },
            { id: "metrics", label: "Metrics", text: project.caseStudy.metrics },
          ];

          return (
            <div className="flex flex-col">
              {sections.map((section, index) => (
                <CaseStudySection
                  key={section.id}
                  id={section.id}
                  index={index}
                  total={sections.length}
                  label={section.label}
                >
                  {section.text}
                </CaseStudySection>
              ))}
            </div>
          );
        })()}

        <Footer />
      </div>
    </div>
  );
}
