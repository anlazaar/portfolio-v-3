"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import HyperText from "./ui/HyperText"; // Import the new component

const services = [
  {
    title: "Full Stack Development",
    id: "01",
    description:
      "End-to-end web application development using Next.js, Golang, and Rust. I build systems that are secure, scalable, and blazingly fast.",
  },
  {
    title: "UI/UX & Interaction",
    id: "02",
    description:
      "Designing fluid user interfaces with Framer Motion and Tailwind. I focus on micro-interactions that make the web feel alive.",
  },
  {
    title: "Brand Identity",
    id: "03",
    description:
      "Creating distinct visual identities, logos, and design systems that stand out in a crowded digital landscape.",
  },
  {
    title: "System Architecture",
    id: "04",
    description:
      "Database design (SQL/NoSQL), API architecture (GraphQL/REST), and low-level optimization for high-traffic environments.",
  },
];

export default function Services() {
  const [selected, setSelected] = useState<number | null>(0);

  return (
    <section className="py-32 px-6 md:px-20 bg-background border-b border-white/10 relative z-20">
      <div className="mb-16">
        <h2 className="text-sm font-mono text-accent mb-2">/ WHAT I DO</h2>
        <h3 className="text-4xl md:text-6xl font-bold uppercase tracking-tight">
          <HyperText text="Services" />
        </h3>
      </div>

      <div className="flex flex-col">
        {services.map((service, index) => (
          <div key={index} className="border-t border-white/10 last:border-b">
            <button
              onClick={() => setSelected(selected === index ? null : index)}
              className="w-full py-10 flex items-center justify-between group text-left"
            >
              <div className="flex items-baseline gap-6 md:gap-12">
                <span className="font-mono text-accent text-xs">
                  0{index + 1}
                </span>
                <h4
                  className={`text-2xl md:text-4xl font-bold transition-colors duration-300 ${
                    selected === index
                      ? "text-white"
                      : "text-gray-500 group-hover:text-white"
                  }`}
                >
                  {service.title}
                </h4>
              </div>
              <div className="relative">
                <Plus
                  className={`transition-all duration-300 ${
                    selected === index ? "rotate-45 opacity-0" : "opacity-100"
                  }`}
                />
                <Minus
                  className={`absolute top-0 left-0 transition-all duration-300 ${
                    selected === index
                      ? "rotate-0 opacity-100"
                      : "-rotate-45 opacity-0"
                  }`}
                />
              </div>
            </button>

            <AnimatePresence>
              {selected === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-10 pl-12 md:pl-20 text-gray-400 max-w-2xl text-lg leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
