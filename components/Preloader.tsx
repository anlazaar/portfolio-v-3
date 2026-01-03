"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const words = [
  "HELLO",
  "BONJOUR",
  "SALAM",
  "HOLA",
  "GUTEN TAG",
  "CIAO",
  "NAMASTE",
];

export default function Preloader() {
  const [index, setIndex] = useState(0);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setDimension({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  useEffect(() => {
    if (index === words.length - 1) return;
    setTimeout(
      () => {
        setIndex(index + 1);
      },
      index === 0 ? 1000 : 150
    );
  }, [index]);

  // Hide preloader after words are done
  useEffect(() => {
    if (index === words.length - 1) {
      setTimeout(() => setVisible(false), 1000);
    }
  }, [index]);

  const slideUp = {
    initial: { top: 0 },
    exit: {
      top: "-100vh",
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 },
    },
  };

  return (
    <AnimatePresence mode="wait">
      {visible && (
        <motion.div
          variants={slideUp}
          initial="initial"
          exit="exit"
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#141516]"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-white text-4xl md:text-6xl font-bold font-mono"
          >
            {words[index]}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
