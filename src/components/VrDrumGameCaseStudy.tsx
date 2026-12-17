"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { tapScale } from "@/lib/motion";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5, ease: "easeOut" as const },
};

const IMG = "/projects/case-studies/vr-drum-game";

const facts = [
  { label: "Role", value: "Solo designer and developer" },
  { label: "Platform", value: "Meta Quest 2, controllers" },
  { label: "Built with", value: "Unity 6, Meta XR SDK, C#" },
  { label: "Context", value: "TECHIN 599, 2026" },
];

const rooms = [
  {
    image: `${IMG}/practice.jpg`,
    alt: "Drum practice room with a red kit on a patterned rug, a controls sign and a prompt panel",
    mode: "Learn",
    name: "Drum practice room",
    help: 3,
    helpLabel: "Most help",
    body: "The song waits for you. The next drum glows, every drum is labelled and a panel shows what comes next. Slow the tempo down or turn the metronome on from a button board beside the kit.",
  },
  {
    image: `${IMG}/band.jpg`,
    alt: "Band room with red walls, a small stage with drums, keyboard, harp and guitar, and a mixing desk",
    mode: "Rehearse",
    name: "Band room",
    help: 2,
    helpLabel: "Some help",
    body: "Playing live means keeping time with others. Play along with the backing track at 70 to 100% speed, with a full band set around you: drums, keys, guitar and a vocal mic.",
  },
  {
    image: `${IMG}/stage-crowd.jpg`,
    alt: "View from the stage in the headset: the singer and drum kit in front of a crowd of people",
    mode: "Perform",
    name: "Main stage",
    help: 1,
    helpLabel: "Least help",
    body: "Nothing beats playing for a crowd. Full speed, no pause, with a live band, an audience and stage lights around you.",
  },
];

const sketches = [
  {
    image: `${IMG}/sketch-practice-room.jpg`,
    alt: "Hand-drawn sketch of the drum practice room: a kit facing a dry-erase board, with a door, a chair and a drumstick can labelled",
    title: "Drum practice room",
    body: "A kit facing a dry-erase board, a can of drumsticks and a chair to sit on.",
  },
  {
    image: `${IMG}/sketch-rehearsal-room.jpg`,
    alt: "Hand-drawn sketch of the rehearsal room: a full band set with drums, keys, guitar, a vocal mic and a music control station",
    title: "Rehearsal room",
    body: "A full band set: drums, keys, guitar, vocal mic, floor speakers and a music control station.",
  },
  {
    image: `${IMG}/sketch-live-stage.jpg`,
    alt: "Hand-drawn sketch of the live stage from the drummer's seat, with the keys player, vocalist and guitarist, stage lighting and the audience",
    title: "Live stage",
    body: "The view from the drummer's seat: keys, vocalist and guitarist, stage lights and the crowd.",
  },
  {
    image: `${IMG}/sketch-ui-drums.jpg`,
    alt: "Hand-drawn UI sketch for playing drums: labelled drums and cymbals, a stick in each hand, and a side panel with level, song and points",
    title: "UI for playing drums",
    body: "Labelled drums, a stick in each hand, and a panel with level, song, points and status.",
  },
];

const shots = [
  {
    image: `${IMG}/learn-kick.jpg`,
    alt: "Practice room prompt panel showing KICK in large yellow letters",
    title: "Learn.",
    body: "The panel names the next drum and how to play it, and the song waits until you do.",
  },
  {
    image: `${IMG}/learn-done.jpg`,
    alt: "Practice room panel reading Well done, 32 correct, 0 wrong",
    title: "Song finished.",
    body: "A full run of the first song: 32 correct hits, 0 wrong, in 37 seconds.",
  },
  {
    image: `${IMG}/rehearse-lane.jpg`,
    alt: "Band room note lane with coloured notes scrolling toward a hit line, with score, combo and accuracy",
    title: "Rehearse.",
    body: "Notes scroll to a hit line, one row per drum, with live score, combo and accuracy.",
  },
  {
    image: `${IMG}/perform-lane.jpg`,
    alt: "On stage, the drum kit and note lane in front of the singer, with the crowd behind",
    title: "Perform.",
    body: "The same lane on the stage monitor, at full speed, with the band and crowd around you.",
  },
];

const featureGroups = [
  {
    label: "Playing the kit",
    items: [
      "Hit detection on every drum and cymbal: a strike only counts on the way down, not the way back out",
      "Real drumsticks that snap into your hands when you sit and return to the snare when you stand",
      "Grab, distance grab, poke and ray interactions with Meta's Interaction SDK building blocks",
    ],
  },
  {
    label: "The song system",
    items: [
      "Learn mode across two songs, with glowing drums, drum labels and a note-preview panel",
      "Metronome and tempo control (50–100%) on kit buttons you poke, point at or tap with a stick",
    ],
  },
  {
    label: "The world",
    items: [
      "Teleport hotspots between rooms, background music and a START SHOW button on stage",
      "A crowd of people that bounce on the beat during a show",
      "25 custom Unity Editor tools (40 menu commands) that set up kits, buttons, panels and the stage in one click",
    ],
  },
];

const tools = [
  { name: "Unity 6", kind: "engine" as const },
  { name: "Universal Render Pipeline", kind: "engine" as const },
  { name: "C#", kind: "code" as const },
  { name: "Meta XR SDK", kind: "code" as const },
  { name: "Interaction SDK building blocks", kind: "code" as const },
  { name: "TextMesh Pro", kind: "platform" as const },
  { name: "Android build for Quest 2", kind: "platform" as const },
];

const toolKindStyles = {
  engine: "border-primary/40 bg-primary/15 text-primary",
  code: "border-offset/50 bg-offset/20 text-current/80",
  platform: "border-accent/60 bg-accent/25 text-current/80",
} as const;

const problems = [
  {
    title: "Hits that weren't hits",
    problem: "Controller tracking can jump, which looked like a fast strike.",
    fix: "Hits now need a downward motion into the drum, and movements faster than 20 m/s are ignored as tracking glitches.",
    diagram: true,
  },
  {
    title: "The silent headset",
    problem:
      "The game made no sound on the Quest, even though Unity reported audio playing. It took two days of headset logs and test tones to find the cause.",
    fix: "A game launched while the headset isn't worn never gets an audio route — starting it from inside the headset fixed it.",
  },
  {
    title: "Sticks held backwards",
    problem:
      "When the sticks first snapped into the hands, they were butt-first.",
    fix: "Added grip points that find the tip of each stick, so they now sit tip-forward like a real drummer's grip.",
  },
  {
    title: "A scene too heavy to run",
    problem:
      "Large AI-generated set pieces made the PC crash over a Link cable.",
    fix: "Testing moved to builds on the headset, with the heaviest models switched off — the game now runs smoothly on Quest 2.",
  },
];

const worksNow = [
  { title: "Sit at the kit", body: "Press A and the real drumsticks snap into your hands." },
  {
    title: "Learn mode, 2 songs",
    body: "Glowing drums, drum labels and a note-preview panel.",
  },
  {
    title: "Metronome and tempo (50–100%)",
    body: "On kit buttons you poke, point at or tap with a stick.",
  },
  {
    title: "All four interactions",
    body: "Grab the sticks, distance-grab the guitar, poke and ray the buttons.",
  },
  {
    title: "Three rooms",
    body: "Joined by teleport hotspots, with background music and a START SHOW button on stage.",
  },
];

const vision = [
  {
    title: "Rhythm scoring",
    body: "Every hit timed to the backing track, Perfect, Good or Miss, with combos.",
  },
  { title: "Real drum sounds", body: "A recorded sample for every drum and cymbal." },
  {
    title: "A stage that reacts",
    body: "Lights, sparkles and the crowd grow as your accuracy climbs.",
  },
  {
    title: "Earn the stage",
    body: "Pass a song in the band room to unlock it on the main stage.",
  },
  {
    title: "Any song",
    body: "Load a MIDI drum track and the game builds the chart for you.",
  },
];

function HitDetectionDiagram() {
  return (
    <div className="mt-2 overflow-hidden rounded-xl">
      <Image
        src={`${IMG}/hit-detection-diagram.png`}
        alt="Diagram of three stick motions: a downward stroke into the drum counts as a hit, pulling the stick out of the drum is ignored, and a motion faster than 20 meters per second is ignored as a tracking glitch"
        width={1458}
        height={512}
        sizes="(min-width: 640px) 700px, 100vw"
        className="h-auto w-full"
      />
    </div>
  );
}

export default function VrDrumGameCaseStudy() {
  return (
    <div className="flex flex-col gap-20">
      <Link
        href="/#work"
        className="label w-fit text-base text-current/45 transition-colors hover:text-current"
      >
        ← Back to projects
      </Link>

      {/* Hero */}
      <motion.header {...fadeUp} className="flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-2">
          <p className="label text-base text-current/45">Personal Project</p>
          <span className="label text-base text-current/35">2026</span>
        </div>
        <h1 className="text-6xl text-current/90 sm:text-7xl">Road to Rhythm</h1>
        <p className="max-w-3xl text-2xl leading-relaxed text-current/60">
          From your first beat to a live show. Three rooms take you from
          learning a groove, to keeping time with a band, to playing for a
          crowd, with a little less help in each one.
        </p>

        <div className="mt-3 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-current/15 pt-6 sm:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1">
              <span className="label text-sm text-primary">{fact.label}</span>
              <span className="text-lg text-current/75">{fact.value}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 overflow-hidden rounded-[1.75rem] border border-current/10">
          <Image
            src={`${IMG}/cover.png`}
            alt="Road to Rhythm cover art: a VR drum kit on stage with glowing rainbow note lanes streaming toward a cheering crowd under red stage lighting"
            width={1600}
            height={1000}
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="h-auto w-full object-cover"
            priority
          />
        </div>
      </motion.header>

      {/* Three rooms */}
      <motion.section {...fadeUp} className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h2 className="font-serif text-4xl text-current/90 sm:text-5xl">
            Three rooms, less help in each
          </h2>
          <p className="max-w-2xl text-xl leading-relaxed text-current/60">
            Each room is a step I went through as a drummer. The game keeps
            the same songs and kit across all three, and takes the training
            wheels off one by one.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {rooms.map((room) => (
            <motion.div
              key={room.name}
              whileHover={tapScale.whileHover}
              transition={tapScale.transition}
              className="flex flex-col overflow-hidden rounded-2xl border border-current/10 bg-current/[0.03]"
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={room.image}
                  alt={room.alt}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-3 p-6">
                <span className="label w-fit rounded-full bg-primary px-3 py-1 text-xs text-background">
                  {room.mode}
                </span>
                <h3 className="font-serif text-2xl text-current/90">
                  {room.name}
                </h3>
                <div className="flex items-center gap-1">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className={`h-1.5 flex-1 rounded-full ${
                        i < room.help ? "bg-primary" : "bg-current/15"
                      }`}
                    />
                  ))}
                </div>
                <p className="label -mt-2 text-xs text-current/40">
                  {room.helpLabel}
                </p>
                <p className="text-base leading-relaxed text-current/60">
                  {room.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Prototype sketches */}
      <motion.section {...fadeUp} className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <p className="label text-base text-current/45">
            Prototype sketches
          </p>
          <h2 className="font-serif text-4xl text-current/90 sm:text-5xl">
            Every room started on paper
          </h2>
          <p className="max-w-2xl text-xl leading-relaxed text-current/60">
            Before any of this was in Unity, it was pencil on a sketchbook —
            drum placement, band layout, and the UI the player would see
            mid-song.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {sketches.map((sketch) => (
            <motion.figure
              key={sketch.title}
              whileHover={tapScale.whileHover}
              transition={tapScale.transition}
              className="flex flex-col gap-3 rounded-2xl border border-current/10 bg-current/[0.03] p-4"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-current/5">
                <Image
                  src={sketch.image}
                  alt={sketch.alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-contain"
                />
              </div>
              <figcaption className="text-base leading-relaxed text-current/60">
                <b className="text-current/85">{sketch.title}.</b>{" "}
                {sketch.body}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </motion.section>

      {/* Why I built it */}
      <motion.section
        {...fadeUp}
        className="flex flex-col gap-5 rounded-[2rem] border border-current/10 bg-current/[0.03] p-8 sm:p-12"
      >
        <h2 className="font-serif text-4xl text-current/90 sm:text-5xl">
          Why I built it
        </h2>
        <blockquote className="border-l-4 border-primary pl-6 text-xl leading-relaxed text-current/80 sm:text-2xl">
          This game comes from my own journey. I learned to play the drums,
          and later I got to play live. Each room matches a step I went
          through. I wanted to turn that path into a learning experience in
          XR, so anyone can get there.
        </blockquote>
        <p className="text-lg text-current/60">
          Not everyone has a drum kit, a rehearsal room or a stage. In a
          headset, everyone does.
        </p>
      </motion.section>

      {/* How it plays */}
      <motion.section {...fadeUp} className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h2 className="font-serif text-4xl text-current/90 sm:text-5xl">
            How it plays
          </h2>
          <p className="max-w-2xl text-xl leading-relaxed text-current/60">
            Captured in the headset. Press A to sit at a kit and the
            drumsticks snap into your hands; swing them down onto the drums,
            and pull the left trigger for the kick drum.
          </p>
        </div>

        <div className="overflow-hidden rounded-[1.75rem] border border-current/10">
          <video
            src={`${IMG}/gameplay-highlight.mp4`}
            autoPlay
            loop
            muted
            playsInline
            controls
            className="h-auto w-full"
          />
        </div>
        <p className="label text-sm text-current/40">
          Gameplay footage from the practice room, band room and main stage.
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {shots.map((shot) => (
            <motion.figure
              key={shot.title}
              whileHover={tapScale.whileHover}
              transition={tapScale.transition}
              className="flex flex-col gap-3"
            >
              <div className="overflow-hidden rounded-2xl border border-current/10">
                <Image
                  src={shot.image}
                  alt={shot.alt}
                  width={1600}
                  height={900}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full object-cover"
                />
              </div>
              <figcaption className="text-base leading-relaxed text-current/60">
                <b className="text-current/85">{shot.title}</b> {shot.body}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </motion.section>

      {/* What I built */}
      <motion.section
        {...fadeUp}
        className="flex flex-col gap-8 rounded-[2rem] border border-current/10 bg-current/[0.03] p-8 sm:p-12"
      >
        <h2 className="font-serif text-4xl text-current/90 sm:text-5xl">
          What I built
        </h2>

        <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-3">
          {featureGroups.map((group, i) => (
            <motion.div
              key={group.label}
              whileHover={{ y: -4 }}
              transition={tapScale.transition}
              className="flex flex-col gap-4 border-t-2 border-primary pt-5"
            >
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-xl text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="label text-sm text-current/85">
                  {group.label}
                </h3>
              </div>
              <ul className="flex flex-col gap-4">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="relative border-l-2 border-current/10 pl-4 text-base leading-relaxed text-current/65"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 border-t border-current/10 pt-6">
          {tools.map((tool) => (
            <motion.span
              key={tool.name}
              whileHover={{ y: -6, scale: 1.08 }}
              whileTap={{ y: 0, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 12 }}
              className={`label cursor-default rounded-full border px-3 py-1.5 text-xs transition-colors ${toolKindStyles[tool.kind]}`}
            >
              {tool.name}
            </motion.span>
          ))}
        </div>
      </motion.section>

      {/* Problems solved */}
      <motion.section {...fadeUp} className="flex flex-col gap-6">
        <h2 className="font-serif text-4xl text-current/90 sm:text-5xl">
          Problems I solved
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {problems.map((problem) => (
            <motion.div
              key={problem.title}
              whileHover={tapScale.whileHover}
              transition={tapScale.transition}
              className={`flex flex-col gap-4 rounded-2xl border border-current/10 p-6 ${
                problem.diagram ? "sm:col-span-3" : ""
              }`}
            >
              <h3 className="font-serif text-xl text-current/90">
                {problem.title}
              </h3>
              <p className="text-base leading-relaxed text-current/75">
                <span className="label mr-2 text-sm font-semibold text-current/70">
                  Problem
                </span>
                {problem.problem}
              </p>
              <p className="text-base leading-relaxed text-current/85">
                <span className="label mr-2 text-sm font-semibold text-primary">
                  Fix
                </span>
                {problem.fix}
              </p>
              {problem.diagram && <HitDetectionDiagram />}
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* What works today, and what comes next */}
      <motion.section
        {...fadeUp}
        className="flex flex-col gap-8 rounded-[2rem] bg-gradient-to-br from-primary/20 to-transparent p-8 sm:p-12"
      >
        <div className="flex flex-col gap-3">
          <p className="label text-base text-current/45">
            Where it is · Where it&apos;s going
          </p>
          <h2 className="font-serif text-4xl text-current/90 sm:text-5xl">
            What works today, and what comes next
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
          <div className="flex flex-col gap-5">
            <h3 className="font-serif text-2xl text-current/90 border-b border-primary pb-3">
              In the headset now
            </h3>
            <div className="flex flex-col">
              {worksNow.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 border-b border-current/10 py-4 first:pt-0 last:border-0"
                >
                  <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-primary">
                    <svg
                      viewBox="0 0 16 16"
                      className="h-3 w-3 text-background"
                      fill="none"
                    >
                      <path
                        d="M3 8.5L6.5 12L13 4.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div className="flex flex-col gap-1">
                    <b className="text-base text-current/85">{item.title}</b>
                    <p className="text-base leading-relaxed text-current/60">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <h3 className="font-serif text-2xl text-current/90 border-b border-offset pb-3">
              The vision, with more time
            </h3>
            <div className="flex flex-col">
              {vision.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 border-b border-current/10 py-4 first:pt-0 last:border-0"
                >
                  <span className="mt-0.5 h-5 w-5 flex-none rounded-full border-2 border-dashed border-offset" />
                  <div className="flex flex-col gap-1">
                    <b className="text-base text-current/85">{item.title}</b>
                    <p className="text-base leading-relaxed text-current/60">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
