"use client";
import { motion } from "framer-motion";
import { useRef, useState } from "react";

export default function MagneticButton({ children, onClick, className }: any) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.15, y: middleY * 0.15 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.button
      ref={ref}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      onClick={onClick}
      className={`relative z-10 overflow-hidden border border-white/20 bg-transparent px-8 py-3 text-sm font-medium uppercase tracking-wider text-white transition-colors hover:border-accent hover:text-accent hover:bg-white/5 ${className}`}
    >
      {children}
    </motion.button>
  );
}
