export type Project = {
  id: string;
  name: string;
  tagline: string;
  date: string;
  summary: string;
  points: string[];
  stack: string[];
  /** Replaces the build date on the stamp, for work that isn't public yet. */
  status?: string;
  image: { src: string; alt: string };
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "crew",
    name: "Crew",
    tagline: "Self-hosted multi-agent AI platform",
    date: "Dec 2026",
    summary:
      "An open-source platform for persistent AI agents that work together. A coordinating agent sorts incoming work and hands tasks to specialists, and every handoff is tracked as its own task and thread.",
    points: [
      "Model router across Anthropic, Gemini, OpenRouter and Together AI that picks by role, falls back on errors and tracks cost against daily budgets.",
      "Python worker pools take runs from a Convex queue with 60-second leases; runs whose worker died are re-queued.",
      "Connects to any remote MCP server with OAuth. Tools that change things outside the app wait for human approval.",
      "Vector and keyword retrieval over PDF, Office and image files with page-level citations, plus a four-layer agent memory.",
      "Bring-your-own-key secrets sealed with AES-256-GCM, workspace isolation and SSRF protection.",
    ],
    stack: ["Next.js", "TypeScript", "Convex", "Python", "FastAPI", "Docker"],
    status: "Coming soon",
    image: {
      src: "/images/Projects/crew.png",
      alt: "Crew: a chief agent routing work to specialist agents, beside a run waiting for approval",
    },
    links: [],
  },
  {
    id: "anatomy-lab",
    name: "Anatomy Lab",
    tagline: "3D anatomy study bench for medical students",
    date: "Nov 2026",
    summary:
      "Students rotate full-body, limb, heart, skull and brain models in the browser, peel them from skin to bone, and pull the parts apart by mouse, hand gesture or voice.",
    points: [
      "Hand-gesture control runs on the device with MediaPipe, so no video leaves the browser.",
      "Mambo, a voice tutor, moves the model on request: “peel to bone”, “focus the heart”.",
      "Streamed AI explanations are grounded in a curated catalog of anatomy notes.",
    ],
    stack: ["React", "Three.js", "MediaPipe", "Convex", "Deepgram"],
    image: {
      src: "/images/Projects/anatomy.png",
      alt: "Anatomy Lab running in the browser",
    },
    links: [
      { label: "Open Anatomy Lab", href: "https://anatomy-tan.vercel.app" },
      { label: "View code", href: "https://github.com/peterkessibu/Anatomy" },
    ],
  },
  {
    id: "mockly",
    name: "Mockly",
    tagline: "AI voice mock-interview platform",
    date: "Feb 2026",
    summary:
      "Practise real-time voice interviews with an AI interviewer across five round types: behavioral, technical, case, HR screen and salary negotiation.",
    points: [
      "Questions are written from the user's resume and the job description, then each session is scored on skills specific to that round.",
      "A progress dashboard tracks readiness, skill trends and streaks, and picks the next session from the weakest skill.",
      "Pay-as-you-go time credits through Paystack, with server-side payment checks and rate limiting.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Deepgram", "Gemini", "Groq"],
    image: {
      src: "/images/Projects/mockly-home.png",
      alt: "Mockly home page",
    },
    links: [{ label: "Open Mockly", href: "https://usemockly.com" }],
  },
];

export type EarlierProject = {
  name: string;
  short: string;
  description: string;
  image: { src: string; alt: string };
  demo: string;
  code: string;
};

export const earlierProjects: EarlierProject[] = [
  {
    name: "Tiny Notes AI",
    short: "Speech to text notes with Google Calendar",
    description:
      "Turns speech into text notes, tidies them up with Gemini, and adds reminders to Google Calendar.",
    image: { src: "/images/Projects/tiny-notes-home.png", alt: "Tiny Notes home page" },
    demo: "https://tinynote-ai.vercel.app/",
    code: "https://github.com/peterkessibu/tinynote",
  },
  {
    name: "Brain Tumor Classification",
    short: "MRI classifier with saliency maps",
    description:
      "MRI classifier using Xception transfer learning and a custom CNN, with saliency maps that show what the model saw.",
    image: {
      src: "/images/Projects/brain-tumor.png",
      alt: "Brain Tumor Classification app with sample MRI scans",
    },
    demo: "https://brain-tumor-classification-nsfgzhpinkmqv8jxsdqbhn.streamlit.app/",
    code: "https://github.com/peterkessibu/brain-tumor-classification",
  },
  {
    name: "MediScript AI",
    short: "Clinical notes and summaries with Gemini",
    description:
      "Turns patient conversations into SOAP notes and summaries with Gemini, with translation and read-aloud.",
    image: { src: "/images/Projects/mediscript-home.png", alt: "MediScript home page" },
    demo: "https://medi-script-one.vercel.app/",
    code: "https://github.com/peterkessibu/medscript",
  },
];
