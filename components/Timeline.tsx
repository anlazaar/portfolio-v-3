"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const history = [
  {
    year: "2024-Now",
    role: "Full Stack Talent",
    company: "Zone 01 Oujda",
    detail: "Selected top 5% of pool.",
  },
  {
    year: "2022-2024",
    role: "BTS DSI",
    company: "Lycée Technique",
    detail: "Systems Development.",
  },
  {
    year: "2021",
    role: "Baccalauréat",
    company: "Electrical Science",
    detail: "Technical Foundation.",
  },
];

export default function Timeline() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={containerRef}
      className="py-32 px-6 md:px-20 flex flex-col md:flex-row gap-20"
    >
      <div className="md:w-1/3">
        <h2 className="text-sm font-mono text-accent mb-4">/ HISTORY</h2>
        <h3 className="text-4xl font-bold uppercase">
          Experience &<br />
          Education
        </h3>
      </div>

      <div className="md:w-2/3 relative pl-8 border-l border-white/10">
        {/* Animated Red Line */}
        <motion.div
          style={{ height }}
          className="absolute left-[-1px] top-0 w-[2px] bg-accent z-10"
        />

        <div className="space-y-16">
          {history.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
              className="relative"
            >
              <div className="absolute -left-[41px] top-2 w-4 h-4 bg-black border border-accent rounded-full" />
              <span className="font-mono text-xs text-accent mb-2 block">
                {item.year}
              </span>
              <h4 className="text-2xl font-bold mb-1">{item.role}</h4>
              <p className="text-lg text-gray-400 mb-2">{item.company}</p>
              <p className="text-sm text-gray-500 max-w-sm">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
