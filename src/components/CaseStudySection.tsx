"use client";

import { motion } from "framer-motion";

export default function CaseStudySection({
  id,
  index,
  total,
  label,
  children,
}: {
  id: string;
  index: number;
  total: number;
  label: string;
  children: string;
}) {
  const paragraphs = children.split("\n\n");
  const isLast = index === total - 1;

  return (
    <motion.section
      id={id}
      className="relative scroll-mt-24 flex gap-6 sm:gap-10"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="flex flex-col items-center">
        <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full border-2 border-primary bg-background font-serif text-xl text-primary sm:h-16 sm:w-16 sm:text-2xl">
          {String(index + 1).padStart(2, "0")}
        </span>
        {!isLast && (
          <span className="mt-2 w-px flex-1 bg-current/15" aria-hidden />
        )}
      </div>

      <div className="flex flex-col gap-4 pb-20 sm:gap-5">
        <p className="label pt-2 text-xl text-current/50 sm:pt-3 sm:text-2xl">
          {label}
        </p>
        <div className="flex flex-col gap-5 text-xl leading-relaxed text-current/75 sm:text-2xl">
          {paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
