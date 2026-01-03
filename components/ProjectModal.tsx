"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { X, ArrowUpRight, Github } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom"; // <--- Import this

const modalVariants = {
  initial: { y: "100%" },
  enter: { y: "0%", transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } },
  exit: { y: "100%", transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } },
};

export default function ProjectModal({
  project,
  setModal,
}: {
  project: any;
  setModal: (active: boolean) => void;
}) {
  const [mounted, setMounted] = useState(false);

  // 1. Wait for component to mount (required for Portals in Next.js)
  useEffect(() => {
    setMounted(true);
    // Lock body scroll
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // 2. If not mounted yet (server-side), return null
  if (!mounted) return null;

  // 3. Render the Modal directly into document.body
  return createPortal(
    <motion.div
      variants={modalVariants}
      initial="initial"
      animate="enter"
      exit="exit"
      // Z-INDEX 9999 ensures it covers the Nav Bar
      className="fixed inset-0 z-[9999] bg-[#101010] flex flex-col h-[100dvh] w-screen"
    >
      {/* HEADER */}
      <div className="flex justify-between items-center p-6 md:p-8 border-b border-white/10 bg-[#101010] relative z-20 shrink-0">
        <h2 className="text-sm md:text-xl font-mono text-accent">
          / PROJECT_LOG_0{project.id || "1"}
        </h2>
        <button
          onClick={() => setModal(false)}
          className="flex items-center gap-2 hover:text-accent transition-colors group cursor-pointer"
        >
          <span className="font-mono text-xs uppercase hidden md:block group-hover:underline">
            Close System
          </span>
          <div className="border border-white/20 p-2 rounded-full group-hover:bg-white/10 transition-colors">
            <X size={20} />
          </div>
        </button>
      </div>

      {/* 
         SCROLLABLE CONTENT 
         Using data-lenis-prevent to stop smooth scroll interference
      */}
      <div
        className="flex-1 overflow-y-auto overscroll-contain"
        data-lenis-prevent="true"
        onWheel={(e) => e.stopPropagation()}
      >
        <div className="p-6 md:p-20 flex flex-col gap-10 pb-40 max-w-[1920px] mx-auto">
          {/* Title Block */}
          <div>
            <h1 className="text-[10vw] leading-[0.8] font-black uppercase text-white mb-6">
              {project.title}
            </h1>
            <div className="flex flex-wrap gap-4 font-mono text-sm text-gray-400">
              <span className="border border-white/20 px-3 py-1 rounded-full">
                {project.year}
              </span>
              <span className="border border-white/20 px-3 py-1 rounded-full">
                {project.cat}
              </span>
              <span className="border border-white/20 px-3 py-1 rounded-full text-accent border-accent/50">
                {project.stack}
              </span>
            </div>
          </div>

          {/* Large Image */}
          <div className="relative w-full h-[40vh] md:h-[60vh] bg-gray-900 overflow-hidden rounded-lg border border-white/10 group shrink-0">
            <Image
              src={project.src || "/placeholder.png"}
              alt={project.title}
              fill
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            />
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-10 border-t border-white/10">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold mb-4">Architecture & Logic</h3>
              <p className="text-lg md:text-xl text-gray-400 leading-relaxed whitespace-pre-line">
                {project.description ||
                  "No classification data available for this project."}
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div>
                <h4 className="font-mono text-xs text-accent mb-2">ROLE</h4>
                <p className="text-lg">Full Stack Engineer</p>
              </div>
              <div className="flex flex-col gap-3 mt-4">
                <a
                  href="#"
                  className="flex items-center gap-2 text-lg font-bold hover:text-accent transition-colors"
                >
                  <Github size={20} /> View Source Code
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 text-lg font-bold hover:text-accent transition-colors"
                >
                  <ArrowUpRight size={20} /> Live Deployment
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>,
    document.body // <--- Attach to Body
  );
}
