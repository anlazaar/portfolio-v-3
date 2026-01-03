"use client";
import { motion } from "framer-motion";
import MagneticButton from "./ui/MagneticButton";
import Image from "next/image";

const anim = {
  initial: { y: "100%" },
  enter: (i: number) => ({
    y: "0",
    transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1], delay: 0.05 * i },
  }),
};

export default function Hero() {
  return (
    <section className="h-screen w-full flex flex-col justify-center px-6 md:px-20 pt-20 relative border-b border-subtle/30 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#333_1px,transparent_1px),linear-gradient(to_bottom,#333_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-[0.1] pointer-events-none" />

      {/*
        YOUR IMAGE SECTION
      */}
      <motion.div
        initial={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 z-0
          /* Mobile: Bigger width/height */
          left-1/2 -translate-x-1/2 w-[90vw] h-[60vh]
          md:left-auto md:right-0 md:translate-x-0 md:w-[45vw] md:h-[90vh]"
      >
        <div className="relative w-full h-full">
          {/* Gradient Mask to fade bottom */}
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#050505] via-transparent to-transparent h-full w-full" />

          <Image
            src="/me.png"
            alt="Anass Lazaar"
            fill
            priority
            quality={100} // <--- Forces maximum quality (no compression)
            sizes="(max-width: 768px) 100vw, 50vw" // <--- Tells browser to load high-res version
            className="object-cover object-bottom grayscale opacity-80"
          />
        </div>
      </motion.div>

      {/* Main Text Content */}
      <div className="flex flex-col gap-2 relative z-10 pointer-events-none">
        <div className="overflow-hidden">
          <motion.h1
            variants={anim}
            custom={0}
            initial="initial"
            animate="enter"
            className="text-[12vw] leading-[0.8] font-bold tracking-tighter uppercase text-white mix-blend-difference cursor-default"
          >
            <span className="glitch-hover inline-block pointer-events-auto">
              Anass
            </span>
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            variants={anim}
            custom={1}
            initial="initial"
            animate="enter"
            className="text-[12vw] leading-[0.8] font-bold tracking-tighter uppercase text-white mix-blend-difference pl-[10vw]"
          >
            Lazaar<span className="text-accent">.</span>
          </motion.h1>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-end mt-12 md:mt-24 border-t border-white/10 pt-6 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="max-w-md"
        >
          <p className="text-gray-400 font-mono text-sm leading-relaxed mb-6 mix-blend-difference">
            FULL_STACK_DEV <br />
            ZONE_01_TALENT <br />
            Constructing scalable digital architecture in Oujda, Morocco.
            Specializing in Go, Rust, and Next.js performance.
          </p>
          <div className="pointer-events-auto">
            <MagneticButton>Contact Me</MagneticButton>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="hidden md:block text-right mix-blend-difference"
        >
          <span className="block text-xs font-mono text-accent mb-1">
            AVAILABLE FOR WORK
          </span>
          <span className="block text-4xl font-bold text-white">2026</span>
        </motion.div>
      </div>
    </section>
  );
}
