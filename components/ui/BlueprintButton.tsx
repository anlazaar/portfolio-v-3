"use client";
import { useState, useEffect } from "react";
import { Bug, Cpu } from "lucide-react";
import { motion } from "framer-motion";

export default function BlueprintButton() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (active) {
      document.body.classList.add("blueprint-mode");
    } else {
      document.body.classList.remove("blueprint-mode");
    }
  }, [active]);

  return (
    <motion.button
      onClick={() => setActive(!active)}
      className={`fixed bottom-6 left-6 z-[9999] flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 backdrop-blur-md hidden md:flex ${
        active
          ? "bg-accent/20 border-accent text-accent"
          : "bg-white/5 border-white/10 text-gray-400 hover:text-white"
      }`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {active ? <Cpu size={16} /> : <Bug size={16} />}
      <span className="font-mono text-xs uppercase tracking-wider">
        {active ? "System: DEBUG" : "System: NORMAL"}
      </span>

      {/* Little green/red led */}
      <span
        className={`w-2 h-2 rounded-full ${
          active ? "bg-accent animate-pulse" : "bg-gray-600"
        }`}
      />
    </motion.button>
  );
}
