"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu as MenuIcon, X, ArrowRight } from "lucide-react";
import Link from "next/link";

const links = [
  { name: "Home", href: "#top" }, // changed / to #top for scroll tracking
  { name: "Services", href: "#services" },
  { name: "Work", href: "#work" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "mailto:anasslazaar9@gmail.com" },
];

export default function Menu() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");

  // Logic to track scroll position
  useEffect(() => {
    const sections = document.querySelectorAll("section, div[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Map ID to readable name
            let id = entry.target.getAttribute("id");
            if (id === "top") setActiveSection("Home");
            if (id === "services") setActiveSection("Services");
            if (id === "work") setActiveSection("Work");
            if (id === "about") setActiveSection("About");
          }
        });
      },
      { threshold: 0.2, rootMargin: "-30% 0px -30% 0px" } // Detects center of screen
    );

    sections.forEach((section) => observer.observe(section));
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  // Animation Variants
  const menuVars = {
    initial: { scaleY: 0 },
    animate: {
      scaleY: 1,
      transition: { duration: 0.5, ease: [0.12, 0, 0.39, 0] },
    },
    exit: {
      scaleY: 0,
      transition: { delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const containerVars = {
    initial: { transition: { staggerChildren: 0.09, staggerDirection: -1 } },
    open: {
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.09,
        staggerDirection: 1,
      },
    },
  };

  const linkVars = {
    initial: {
      y: "30vh",
      transition: { duration: 0.5, ease: [0.37, 0, 0.63, 1] },
    },
    open: { y: 0, transition: { duration: 0.7, ease: [0, 0.55, 0.45, 1] } },
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-[100] flex justify-between items-center px-6 py-6 mix-blend-difference text-white pointer-events-none">
        {/* Logo / Active Section Indicator */}
        <div className="font-bold text-xl tracking-tighter pointer-events-auto flex items-center gap-4">
          <span>ANASS LAZAAR©</span>

          {/* Show current section when scrolling */}
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:flex items-center gap-2 text-xs font-mono text-accent"
          >
            <span className="w-1 h-1 bg-accent rounded-full" />
            {activeSection.toUpperCase()}
          </motion.div>
        </div>

        <button
          onClick={() => setIsOpen(true)}
          className="pointer-events-auto flex items-center gap-2 group cursor-pointer"
        >
          <span className="font-mono text-xs uppercase hidden md:block">
            Menu
          </span>
          <MenuIcon className="group-hover:rotate-90 transition-transform" />
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVars}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed left-0 top-0 w-full h-screen bg-accent origin-top z-[110] flex flex-col justify-center items-center text-black"
          >
            <div className="absolute top-6 right-6 flex items-center gap-2">
              <span className="font-mono text-xs uppercase text-black">
                Close
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-black hover:rotate-90 transition-transform"
              >
                <X size={32} />
              </button>
            </div>

            <motion.div
              variants={containerVars}
              initial="initial"
              animate="open"
              exit="initial"
              className="flex flex-col gap-4 text-center items-start"
            >
              {links.map((link, index) => {
                // Check if this link is currently active
                // (Comparing names for simplicity, can compare hrefs)
                const isActive = activeSection === link.name;

                return (
                  <div key={index} className="overflow-hidden relative group">
                    <motion.div
                      variants={linkVars}
                      className="flex items-center gap-4"
                    >
                      {/* Active Arrow Indicator */}
                      {isActive && (
                        <motion.div
                          layoutId="menuArrow"
                          className="hidden md:block"
                        >
                          <ArrowRight size={48} className="-ml-16 absolute" />
                        </motion.div>
                      )}

                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`text-6xl md:text-8xl font-black uppercase tracking-tighter transition-all duration-300 ${
                          isActive
                            ? "text-white translate-x-4"
                            : "text-black hover:text-white"
                        }`}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>

            <div className="absolute bottom-10 flex gap-10 font-mono text-black text-sm uppercase">
              <a
                href="https://github.com/anlazaar#"
                className="hover:underline"
              >
                Github
              </a>
              <a href="#" className="hover:underline">
                LinkedIn
              </a>
              <a href="#" className="hover:underline">
                Instagram
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
