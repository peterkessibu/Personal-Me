const groups = [
  {
    title: "LLM and AI",
    skills: [
      "Multi-agent systems",
      "LangChain",
      "Tool calling",
      "MCP",
      "RAG with hybrid search",
      "Model routing (Anthropic, Gemini, Groq, Together AI)",
      "Structured outputs",
      "Guardrails",
      "Langfuse tracing",
      "Real-time voice agents",
    ],
  },
  {
    title: "Full stack",
    skills: [
      "TypeScript",
      "Python",
      "Next.js",
      "React",
      "FastAPI",
      "Django",
      "Convex",
      "Supabase",
      "PostgreSQL",
      "Three.js",
      "Docker",
      "Vercel",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
          Skills
        </h2>
        <div className="mt-10 grid gap-12 md:grid-cols-2 lg:gap-14">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="font-display text-2xl font-bold tracking-tight text-primary">
                {group.title}
              </h3>
              <ul className="mt-4 gap-x-8 text-lg leading-snug sm:columns-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="break-inside-avoid py-1.5">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
