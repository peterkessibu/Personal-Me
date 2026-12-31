import type { CSSProperties } from "react";

const tints = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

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
      "MongoDB",
      "Google Cloud",
      "Three.js",
      "Docker",
      "Vercel",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section section--tight">
      <div className="container">
        <h2>What I build with</h2>
        <div className="trays">
          {groups.map((group) => (
            <div key={group.title} className="tray">
              <h3>{group.title}</h3>
              <ul>
                {group.skills.map((skill, index) => (
                  <li
                    key={skill}
                    className="capsule"
                    style={{ "--t": `var(--p-${tints[index % 7]})` } as CSSProperties}
                  >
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
