"use client";
import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

// Placeholder images - replace with your own project screenshots or design work
const images = [
  "/572shots_so.png",
  "/145shots_so.png",
  "/193shots_so.png",
  "/586shots_so.png",
  "/594shots_so.png",
  "/896shots_so.png",
  "/919shots_so.png",
  "/929shots_so.png",
];

export default function Gallery() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <section
      ref={container}
      className="h-[80vh] md:h-screen overflow-hidden bg-background relative flex gap-4 md:gap-8 px-4 md:px-8 box-border transform -skew-y-2 my-20"
    >
      {/* Column 1 - Moves Up */}
      <motion.div
        style={{ y }}
        className="w-1/2 md:w-1/4 flex flex-col gap-4 md:gap-8 relative -top-[20%]"
      >
        <div className="h-[40vh] md:h-[60vh] relative w-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
          <Image
            src={images[0]}
            alt="Design work"
            fill
            className="object-cover"
          />
        </div>
        <div className="h-[30vh] md:h-[40vh] relative w-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
          <Image
            src={images[1]}
            alt="Design work"
            fill
            className="object-cover"
          />
        </div>
        <div className="h-[40vh] md:h-[60vh] relative w-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
          <Image
            src={images[0]}
            alt="Design work"
            fill
            className="object-cover"
          />
        </div>
      </motion.div>

      {/* Column 2 - Moves Down */}
      <motion.div
        style={{ y: y2 }}
        className="w-1/2 md:w-1/4 flex flex-col gap-4 md:gap-8 relative -top-[10%]"
      >
        <div className="h-[30vh] md:h-[40vh] relative w-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
          <Image
            src={images[2]}
            alt="Design work"
            fill
            className="object-cover"
          />
        </div>
        <div className="h-[40vh] md:h-[60vh] relative w-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
          <Image
            src={images[3]}
            alt="Design work"
            fill
            className="object-cover"
          />
        </div>
        <div className="h-[30vh] md:h-[40vh] relative w-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
          <Image
            src={images[2]}
            alt="Design work"
            fill
            className="object-cover"
          />
        </div>
      </motion.div>

      {/* Desktop only columns for a fuller look */}
      <motion.div
        style={{ y }}
        className="hidden md:flex w-1/4 flex-col gap-8 relative -top-[30%]"
      >
        <div className="h-[60vh] relative w-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
          <Image
            src={images[1]}
            alt="Design work"
            fill
            className="object-cover"
          />
        </div>
        <div className="h-[40vh] relative w-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
          <Image
            src={images[0]}
            alt="Design work"
            fill
            className="object-cover"
          />
        </div>
      </motion.div>

      <motion.div
        style={{ y: y2 }}
        className="hidden md:flex w-1/4 flex-col gap-8 relative -top-[5%]"
      >
        <div className="h-[40vh] relative w-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
          <Image
            src={images[3]}
            alt="Design work"
            fill
            className="object-cover"
          />
        </div>
        <div className="h-[60vh] relative w-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
          <Image
            src={images[2]}
            alt="Design work"
            fill
            className="object-cover"
          />
        </div>
      </motion.div>

      {/* Overlay Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        <h2 className="text-[15vw] font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-transparent opacity-80 mix-blend-difference">
          VISION
        </h2>
      </div>
    </section>
  );
}
