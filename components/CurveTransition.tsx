"use client";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function CurveTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    function resize() {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <div className="curve_container">
      {/* 
         1. Content Opacity: 
         We hide the content (opacity: 0) for a split second until 
         we know the screen size, preventing a "flash" of unstyled content.
      */}
      <div style={{ opacity: dimensions.width > 0 ? 1 : 0 }}>{children}</div>

      {/* 
         2. The Curtain SVG:
         Only render when we have dimensions.
      */}
      {dimensions.width > 0 && <SVGOverlay dimensions={dimensions} />}
    </div>
  );
}

const SVGOverlay = ({
  dimensions,
}: {
  dimensions: { width: number; height: number };
}) => {
  // Path 1: Screen is FULLY COVERED (Initial State)
  // We add 300px extra at the bottom to accommodate the curve
  const initialPath = `
    M0 0 
    L${dimensions.width} 0 
    L${dimensions.width} ${dimensions.height + 300} 
    Q${dimensions.width / 2} ${dimensions.height + 600} 0 ${
    dimensions.height + 300
  } 
    L0 0
  `;

  // Path 2: Screen is REVEALED (Target State)
  // Pulled up to the top (0 height)
  const targetPath = `
    M0 0 
    L${dimensions.width} 0 
    L${dimensions.width} 0 
    Q${dimensions.width / 2} 0 0 0 
    L0 0
  `;

  const curve = {
    initial: {
      d: initialPath, // Start Covered
    },
    enter: {
      d: targetPath, // Animate to Reveal (Go Up)
      transition: { duration: 1, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      d: initialPath, // Animate to Cover (Go Down)
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
    },
  };

  return (
    <motion.svg
      className="fixed top-0 left-0 w-full h-[calc(100vh+600px)] pointer-events-none z-[9999]"
      // Use your specific background color here to match the site
      style={{ fill: "#050505" }}
      initial="initial"
      animate="enter"
      exit="exit"
    >
      <motion.path variants={curve} />
    </motion.svg>
  );
};
