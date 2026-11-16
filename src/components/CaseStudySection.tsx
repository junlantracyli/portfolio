"use client";

export default function CaseStudySection({
  id,
  index,
  label,
  children,
}: {
  id: string;
  index: number;
  label: string;
  children: string;
}) {
  const paragraphs = children.split("\n\n");

  return (
    <section
      id={id}
      className="relative scroll-mt-24"
      style={{
        height: "210vh",
        marginTop: index === 0 ? 0 : "calc(-1 * (100vh - 7rem))",
      }}
    >
      <div
        className="sticky top-24 flex flex-col gap-8 overflow-y-auto rounded-[2rem] border border-current/10 bg-background p-10 shadow-2xl sm:p-14 lg:p-20"
        style={{ height: "calc(100vh - 7rem)", zIndex: index + 1 }}
      >
        <div className="flex items-center gap-6">
          <span className="font-serif text-6xl text-primary sm:text-7xl">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="label text-xl text-current/50 sm:text-2xl">{label}</p>
        </div>
        <div className="flex flex-col gap-6 text-2xl leading-relaxed text-current/75 sm:text-3xl">
          {paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
