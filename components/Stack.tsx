"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const stackItems = [
  {
    id: "01",
    category: "SYSTEMS & LOW LEVEL",
    desc: "Memory safety & high performance.",
    tools: ["Rust", "Golang", "C / C++", "Algorithms"],
  },
  {
    id: "02",
    category: "FRONTEND ENGINEERING",
    desc: "Pixel-perfect interaction.",
    tools: [
      "Next.js 15",
      "TypeScript",
      "Tailwind v4",
      "Angular",
      "Framer Motion",
    ],
  },
  {
    id: "03",
    category: "BACKEND ARCHITECTURE",
    desc: "Scalable & secure APIs.",
    tools: ["Spring Boot", "GraphQL", "PostgreSQL", "NoSQL / Mongo", "Docker"],
  },
  {
    id: "04",
    category: "DESIGN & CREATIVE",
    desc: "Visual identity & branding.",
    tools: ["Figma", "UI/UX System", "Logo Design", "Adobe Suite"],
  },
];

export default function Stack() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="py-32 px-6 md:px-20 bg-background relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-white/20 pb-6">
        <div>
          <h2 className="text-sm font-mono text-accent mb-2">/ ARSENAL</h2>
          <h3 className="text-4xl md:text-6xl font-bold uppercase tracking-tight">
            Technical
            <br />
            Stack
          </h3>
        </div>
        <p className="hidden md:block text-gray-400 font-mono text-xs max-w-xs text-right">
          // A curated list of technologies used to build scalable,
          high-performance digital solutions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10">
        {stackItems.map((item, index) => (
          <div
            key={item.id}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
            className={`relative bg-background p-8 md:p-12 transition-all duration-500 group overflow-hidden ${
              hovered !== null && hovered !== index
                ? "opacity-30"
                : "opacity-100"
            }`}
          >
            {/* Hover Gradient Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Animated Border Reveal */}
            <motion.div
              className="absolute inset-0 border-2 border-accent opacity-0 group-hover:opacity-100"
              layoutId="hoverBorder"
              transition={{ duration: 0.3 }}
            />

            <div className="relative z-10 flex flex-col h-full justify-between gap-10">
              <div className="flex justify-between items-start">
                <span className="font-mono text-accent text-xs border border-accent/30 px-2 py-1 rounded">
                  {item.id}
                </span>
                <ArrowIcon className="w-6 h-6 text-gray-600 group-hover:text-accent transform group-hover:rotate-45 transition-all duration-300" />
              </div>

              <div>
                <h4 className="text-2xl font-bold mb-2 group-hover:text-accent transition-colors">
                  {item.category}
                </h4>
                <p className="text-gray-500 text-sm mb-6 font-mono border-l-2 border-white/10 pl-3">
                  {item.desc}
                </p>

                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-lg font-medium text-gray-300 hover:text-white transition-colors cursor-default"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Simple internal icon component
function ArrowIcon({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}
