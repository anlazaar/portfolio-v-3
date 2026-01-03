"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";

// Components
import SmoothScroll from "@/components/SmoothScroll";
import Menu from "@/components/Menu";
import Hero from "@/components/Hero";
import GravityStack from "@/components/GravityStack";
import Work from "@/components/Work";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Timeline from "@/components/Timeline";
import Footer from "@/components/Footer";
import Stack from "@/components/Stack";

// UI / Utilities
import Preloader from "@/components/Preloader";
import Cursor from "@/components/ui/Cursor";
import StatusWidget from "@/components/ui/StatusWidget";
import Terminal from "@/components/Terminal";
import BlueprintButton from "@/components/ui/BlueprintButton";
import GlobalSpotlight from "@/components/ui/GlobalSpotlight"; // <--- New Optimized Component
import WorldMap from "@/components/WorldMap"; // <--- Add your map

export default function Home() {
  // Optimized Keyboard Listener (Matrix Mode)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl + M: Toggle Matrix Mode
      if (e.ctrlKey && e.key === "m") {
        document.documentElement.classList.toggle("matrix-theme");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <Cursor />
      <Preloader />
      <Terminal />
      <BlueprintButton />
      <StatusWidget />

      {/* Optimized Spotlight (Does not re-render the whole page) */}
      <GlobalSpotlight />

      {/* 1. GRAINY BLOBS (The Atmosphere) */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-accent/10 blur-[100px] animate-pulse" />
        <div
          className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-blue-900/10 blur-[100px] animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <SmoothScroll>
        <main className="relative min-h-screen w-full selection:bg-accent selection:text-white bg-background z-10">
          <Menu />

          <div id="top">
            <Hero />
          </div>

          {/* Marquee */}
          <section className="py-20 bg-accent text-black overflow-hidden border-y border-transparent relative z-20">
            <motion.div
              initial={{ x: "0%" }}
              animate={{ x: "-100%" }}
              transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
              className="flex whitespace-nowrap"
            >
              <h2 className="text-[10vw] font-black leading-none px-4">
                FULL STACK DEVELOPER — SYSTEM ARCHITECT — UI DESIGNER —{" "}
              </h2>
              <h2 className="text-[10vw] font-black leading-none px-4">
                FULL STACK DEVELOPER — SYSTEM ARCHITECT — UI DESIGNER —{" "}
              </h2>
            </motion.div>
          </section>

          <div id="services">
            <Services />
          </div>

          <Gallery />

          {/* Only render Physics on Desktop for performance */}
          <div className="hidden md:block">
            <GravityStack />
          </div>

          <div id="stack">
            <Stack />
          </div>

          <div id="work" className="bg-background relative z-20">
            <Work />
          </div>

          <div id="about" className="bg-background relative z-20">
            <Timeline />
          </div>

          {/* CONTACT SECTION WITH MAP */}
          <section
            id="contact"
            className="bg-background relative z-20 pb-20 overflow-hidden"
          >
            <div className="px-6 md:px-20 mb-10">
              <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight mb-8">
                Global Connection
              </h2>
              <div className="border border-white/10 bg-white/5 p-4 rounded-lg">
                <WorldMap />
              </div>
            </div>
          </section>

          <Footer />
        </main>
      </SmoothScroll>
    </>
  );
}
