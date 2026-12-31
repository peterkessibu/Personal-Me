export type Role = {
  title: string;
  company: string;
  place?: string;
  dates: string;
  about?: string;
  summary?: string;
  logo: string;
  highlights: string[];
  more?: string[];
};

export const roles: Role[] = [
  {
    title: "AI Engineer",
    company: "Mande",
    place: "Accra, Ghana (remote)",
    dates: "Jan to Dec 2025, then Nov 2026 to present",
    about:
      "An AI career-progression tool: users log daily work, surface performance patterns and get personalised next-step guidance.",
    logo: "/images/Experience/mande.png",
    highlights: [
      "Launched Mande AI and Mande Empulse in a 4-person team, drawing 1,000+ users on first release and keeping 100+ active.",
      "Built the Mande AI career assistant: a LangChain agent on Django that plans each turn and calls tools to fetch the user's journal entries, goals and skills before answering.",
      "Shipped Mande Empulse, a productivity tracker for National Service personnel, in 4 days.",
    ],
    more: [
      "Grounded responses with a RAG pipeline over each user's career history, with Gemini for reasoning.",
      "Added Langfuse tracing of agent steps, tool calls, latency and cost, and used the traces to debug and improve response quality.",
      "Exposed the assistant through Django REST Framework APIs with JWT auth, PostgreSQL storage and conversation memory, streaming replies to a Next.js front end.",
      "Built the career progression engine on Gemini, with schema-validated structured outputs and guardrailed prompts that turn daily logs into performance patterns and next steps.",
    ],
  },
  {
    title: "Digital Sales Officer",
    company: "GCB Bank PLC",
    place: "Accra, Ghana (National Service)",
    dates: "Jan to Nov 2026",
    about:
      "Ghana's largest indigenous bank, serving retail, SME and corporate customers nationwide.",
    summary:
      "At GCB Bank, I drive customer growth and lending. I onboard customers onto the mobile app and USSD, open accounts and bring in deposits, follow up on drop-offs in the COS onboarding system, and help customers from the police, teaching, nursing, and public works secure loans. That work helped the branch rank among the top performers in June.",
    logo: "/images/Experience/gcb.png",
    highlights: [
      "Onboarded 2,000+ customers onto the mobile app and USSD through customer outreach, branch referrals, and follow-up calls.",
      "Brought in over GHS 300,000 in deposits through account opening, using marketing calls and walk-in conversions.",
      "Reduced customer drop-off on the new COS onboarding system through follow-up and recovery calls, with a success rate above 40%.",
      "Helped disburse GHS 6M+ in loans.",
      "Contributed to the branch being ranked 2nd best-performing branch in June 2026.",
    ],
  },
  {
    title: "AI Engineering Intern",
    company: "ShaQ Express",
    place: "Accra, Ghana (on-site)",
    dates: "Mar to May 2025",
    about:
      "Ghana's first super app: e-commerce, virtual healthcare, food delivery and electric-motorcycle logistics.",
    logo: "/images/Experience/shaq.png",
    highlights: [
      "Shipped an AI feature that reads each product's label and writes its description, intended use and restrictions, so shoppers can see how to use an item safely before they buy.",
      "Improved Gemini response accuracy and contextual relevance by 70% in production, tracked through user analytics.",
    ],
    more: [
      "Acted as the intermediary between the backend and frontend teams in a 10-person engineering team, coordinating the integration so the feature could ship.",
      "Integrated AI capabilities across the web and mobile apps, raising feature engagement 20%.",
      "Built AI-powered backend services with AdonisJS and REST APIs, cutting API latency 15%, verified with unit and end-to-end tests.",
    ],
  },
  {
    title: "Software Engineer Fellow, then Head of Operations (Ghana)",
    company: "Headstarter AI",
    dates: "Jul 2024 to Dec 2025",
    logo: "/images/Experience/headstarter.png",
    highlights: [
      "Led operations for Headstarter Ghana: ran weekly sessions at the University of Cape Coast and national Sunday sessions across Ghanaian universities, and mentored members.",
      "Delivered full-stack and AI/ML sprint projects reviewed by senior engineers as a fellow (July to September 2024).",
    ],
  },
];

export const education = {
  title: "BSc. Computer Science",
  company: "University of Cape Coast, Ghana",
  dates: "Jan 2022 to Aug 2025",
  logo: "/images/Experience/citsa.jpg",
  detail:
    "Second Class Upper Division. Coursework in Algorithms, Data Structures, Artificial Intelligence, Database Design, Software Engineering, Computer Security and HCI.",
};
