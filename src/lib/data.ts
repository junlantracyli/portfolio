export type CaseStudy = {
  problem: string;
  approach: string;
  takeaways: string;
  metrics: string;
};

export const projects = [
  {
    id: "hal9-roadmap",
    label: "HAL9 ROADMAP",
    name: "Hal9 Roadmap",
    year: "2026",
    category: "professional" as const,
    description:
      "Hal9 is an AI-driven strategic tool designed to accelerate the 'zero-to-one' phase for product builders. By leveraging LLMs, the application transforms a simple product premise into a comprehensive, 6-month developmental roadmap.",
    image: "/projects/hal9-roadmap.png",
    caseStudyImages: {
      before: "/projects/case-studies/hal9-roadmap-product.png",
      after: "/projects/case-studies/hal9-roadmap-product-updated.png",
    },
    platformMap: true,
    linkLabel: "roadmap.apps.hal9.com",
    href: "https://roadmap.apps.hal9.com",
    caseStudy: {
      problem:
        "Hal9 needed a product that could act as proof of concept for its core pitch: an AI-powered technical co-founder for non-technical startup founders. The target user was someone with an idea but no engineering background, who needed a concrete plan to get an MVP built in 30 days. Hal9 Roadmap was built to be that entry point — a way to show, not just tell, what \"AI as your technical co-founder\" could mean. Internally, it doubled as a proof point for replacing Hal9's existing Python-based chatbot with something built the same way.",
      approach:
        "I owned the product end to end: scoping what the roadmap needed to do, making the model-selection and frontend-vs-Python calls, and building the experience that translated a raw prompt into a timeline, stack, and UI preview.\n\nDesign thinking started from the user, not the tech — a non-technical founder needed to feel the proof, not read it. That reframed the brief from \"generate a roadmap\" to \"design the moment someone believes an MVP is 30 days away.\" The product took a prompt describing what the founder wanted to build and generated a full roadmap: phased timeline, tech stack recommendation, and a live UI preview — organized into separate tabs so a non-technical user could move from \"what happens when\" to \"what will this look like\" without interpreting dense output.\n\nThe central constraint was model selection: no single LLM was strong at both multi-phase reasoning and generating a usable UI preview, so every choice traded one off against the other. Budget and headcount meant betting on a frontend-first approach without the room to run both paths in parallel — even though Hal9's existing chatbot was Python-based and its dashboard output suffered for it.\n\nIterating happened in the market, not just in code: running ads, reading the actual prompts users typed in, collecting feedback, then pivoting to a 200-free-credit model to test whether hands-on use would convert into client leads.",
      takeaways:
        "The build taught me to separate the quality of a product from the stage it's deployed at — Roadmap wasn't a bad tool, it was the right tool pointed at the wrong moment in the funnel. It likely works better for founders already engaged with Hal9, helping them plan post-engagement, than as the first touchpoint meant to attract them in.\n\nIt also sharpened how I weigh model tradeoffs: optimizing two capabilities at once (reasoning and UI generation) means explicitly choosing what you're willing to lose, rather than hoping one model quietly does both. And it confirmed an instinct toward experience design over feature design — faced with a vague mandate, my first move was to design the moment a founder would feel the proof, not list the features that would imply it.",
      metrics:
        "The tool shipped and reached real users through paid acquisition, but it didn't produce the lead volume it was built to drive, despite multiple pricing and onboarding iterations (including the pivot to 200 free credits). No hard conversion numbers to share publicly — the clearest signal was qualitative: real prompts and feedback that pointed to a timing mismatch rather than a product one.",
    },
  },
  {
    id: "hypd",
    label: "HYPD",
    name: "Hypd",
    year: "2025",
    category: "professional" as const,
    description:
      "HYPD is a hyper-local discovery platform designed to connect people with the pulse of their neighborhood. Developed as a production-ready MVP, it bridges the gap between small businesses and residents by curating high-quality local events—from pop-up markets to live music—into a seamless, community-focused interface.",
    image: "/projects/hypd.png",
    linkLabel: "hypdnow.com",
    href: "https://hypdnow.com",
    caseStudy: {
      problem:
        "A client came to Hal9 with an MVP concept: a hyper-local discovery platform, initially scoped for Seattle and San Francisco with an eye toward expanding city by city. The core idea was social-app-like — users discover nearby events on a map, add them to a personal itinerary, and get notified as an event approaches or as they get close to one. On the other side, businesses needed a way to post events and see analytics on engagement: adds-to-itinerary, attendance, reach. User onboarding captured likes/dislikes to match people with businesses whose \"vibe\" fit.",
      approach:
        "The build spanned both a web app and a native mobile app. The key early constraint was budget and time: shipping a fully separate native codebase wasn't viable, so I chose Natively, a native web wrapper, to get onto the App Store faster while keeping most of the product logic in one place.\n\nThe product was built on Lovable to move quickly on both frontend and backend. Over a year of iteration, that early tooling choice became a bottleneck — both layers grew difficult to move off the platform, adding cost pressure on an already tight budget.",
      takeaways:
        "The clearest lesson in hindsight is tooling: a custom-built wrapper, owned from the start, would likely have avoided the platform lock-in that's now a drag on the budget. I also leaned more heavily toward backend capability than frontend polish, which made it harder to know where to focus — a tension that's arguably contributed to the product still not having shipped its official launch.",
      metrics:
        "Hypd shipped to the App Store and is still being actively iterated on a year later, without an official public launch yet. No public usage metrics to share at this stage.",
    },
  },
  {
    id: "riot-rad",
    label: "RIOT RAD",
    name: "Riot Rad",
    year: "2026",
    category: "personal" as const,
    description:
      "Riot Rad is an immersive, web-based unboxing experience designed for the Peach Riot designer toy universe.",
    linkLabel: "riot-rad-project.vercel.app",
    href: "https://riot-rad-project.vercel.app",
    image: "/projects/riot-rad.png",
    caseStudy: {
      problem:
        "Riot Rad started as a creative project, not a brief — born out of genuinely being a fan of Peach Riot blind boxes and wanting to bring that unboxing thrill to the web. The idea was simple: build a virtual version of Pop Mart, something that captured the same anticipation of not knowing what you're going to get.",
      approach:
        "The build centered on recreating the experience of pulling a blind box from a vending machine — as a web app, in 3D. That meant working across two disciplines that don't usually meet: 3D modeling and frontend engineering. The vending machine itself went through real iteration in Spline to get its look and mechanical behavior to feel physical rather than static.\n\nThe harder constraint was choreography — getting 3D boxes to visibly eject from the machine and animate into view, then bridging that motion cleanly into a standard web frontend stack that wasn't built with that kind of sequencing in mind. It required piecing together a pipeline — 3D authoring, export, and in-browser animation — that doesn't have an obvious off-the-shelf path.",
      takeaways:
        "Looking back, spending more time upfront on visual direction and library choice would have saved some of the friction in the 3D implementation. It's a project built around user experience rather than a business goal, and one with room to grow — a natural candidate to revisit and push further later.",
      metrics:
        "What shipped is a fun, self-contained pop-up experience — less a product than a hobby made real. No usage metrics are tracked; success here was experiential, not quantitative.",
    },
  },
  {
    id: "vr-drum-game",
    label: "ROAD TO RHYTHM",
    name: "Road to Rhythm",
    year: "2026",
    category: "personal" as const,
    description:
      "Road to Rhythm is a virtual reality drumming experience for Meta Quest, built solo in Unity. Three rooms take a player from learning a groove, to rehearsing with a band, to performing for a crowd, with a little less help removed in each one.",
    image: "/projects/vr-drum-game.png",
    imagePosition: "left bottom" as const,
    caseStudyImages: {
      before: "/projects/case-studies/vr-drum-game/practice.jpg",
      after: "/projects/case-studies/vr-drum-game/stage-crowd.jpg",
    },
    caseStudy: {
      problem:
        "This game comes from my own journey: I learned to play the drums, and later got to play live. Not everyone has a drum kit, a rehearsal room, or a stage to work up to — in a headset, everyone does. The goal was to turn that path into a learning experience in XR: three rooms, each matching a step I actually went through as a drummer, using the same songs and kit throughout so the only thing that changes is how much help is still on.",
      approach:
        "I built this solo in Unity 6 with Meta's XR and Interaction SDK, targeting Quest 2. The three rooms strip away scaffolding one at a time. Sit at the kit and the real drumsticks snap into your hands. Learn mode covers two songs with glowing drums, drum labels, and a note-preview panel, with metronome and tempo (50–100%) on kit buttons you can poke, point at, or tap with a stick. All four interaction types are in: grab the sticks, distance-grab the guitar, poke and ray the buttons. The three rooms are joined by teleport hotspots, with background music and a START SHOW button on stage.\n\nHit detection only counts a strike on the way down into the drum, not on the way back out, and ignores anything faster than 20 m/s as a tracking glitch rather than a real hit. Real drumsticks snap into the player's hands when they sit at a kit and return to the snare when they stand. To build all three rooms efficiently, I wrote 25 custom Unity Editor tools — 40 menu commands — that set up kits, buttons, panels, and the stage in one click.",
      takeaways:
        "A few problems taught me the most. The game was silent on the headset even though Unity reported audio playing — two days of headset logs and test tones later, the cause was that a game launched while the headset isn't worn never gets an audio route; starting it from inside the headset fixed it. The drumsticks also first snapped into the hands butt-first, which I fixed by adding grip points that find the tip of each stick so they sit tip-forward like a real grip. And large AI-generated set pieces made the PC crash over a Link cable, which pushed me to test with real builds on the headset instead, with the heaviest models switched off.\n\nBeyond the fixes, building the same content three times at decreasing difficulty clarified how much scaffolding actually matters for a physical skill — and how much of that scaffolding (the count-in, the note lane, the labels) could be built once and selectively switched off rather than rebuilt per room.",
      metrics:
        "Built for TECHIN 599 and playable end to end on a Meta Quest 2 today: sitting at the kit, learn mode across two songs, metronome and tempo control, all four interaction types, and three rooms joined by teleport with a START SHOW button on stage. No usage metrics to share — the vision ahead is rhythm scoring with Perfect/Good/Miss and combos, real drum samples, a stage that reacts to accuracy, unlocking the stage by passing the band room, and loading any MIDI drum track to auto-build a chart.",
    },
  },
  {
    id: "temper-lab",
    label: "TEMPER LAB",
    name: "Temper Lab",
    year: "2026",
    category: "personal" as const,
    description:
      "Temper Lab is a high-performance music production environment that reimagines the traditional DAW through a cyberpunk lens.",
    linkLabel: "temper-lab-project.netlify.app",
    image: "/projects/temper-lab.png",
    href: "https://temper-lab-project.netlify.app",
    caseStudy: {
      problem:
        "Temper Lab was sparked by my own passion as a drummer — a personal itch to build a music tool made specifically for drummers, rather than a general-purpose DAW. The goal was to let a drummer take a track, whether vocal or instrumental, and write a drum part against it. A handful of built-in test tracks made that possible to try out immediately.",
      approach:
        "The main technical constraint was stem separation. The vision was to let a drummer drop in any song, split it into its individual parts, and lay a custom drum part over the isolated track — which meant integrating Moises AI. But Moises AI's API wasn't available to individual developers, only businesses, which closed off the most direct path to that feature and shaped what the tool could actually do without it.",
      takeaways:
        "Looking back, the right next step isn't more features — it's research: talking to actual drummers about what they need, rather than building outward from a personal itch, and using that to shape a tool that's genuinely adaptable to the drumming community rather than a proof of concept.",
      metrics:
        "What shipped is a fun tool to play with, but not yet one built for real, sustained use by drummers. No usage metrics are tracked — it hasn't been validated with its intended audience yet.",
    },
  },
];
