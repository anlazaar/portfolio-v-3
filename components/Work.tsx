"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import HyperText from "./ui/HyperText";
import ProjectModal from "./ProjectModal"; // Import the modal

// Enhanced Project Data with Descriptions
const projects = [
  {
    title: "LoyelPass",
    cat: "Full Stack Web Application",
    stack: "Next.js / Spring Boot / PostgreSQL",
    year: "2025",
    src: "/145shots_so.png",
    description:
      "A comprehensive loyalty management system designed for small to medium businesses. \n\nThe system utilizes Spring Boot for a robust backend API, managing secure transactions and point calculations, while Next.js provides a reactive dashboard for business owners. PostgreSQL ensures data integrity for thousands of concurrent user transactions.",
  },
  {
    title: "Social Network",
    cat: "Full Stack System Design",
    stack: "Golang / Next.js / SQLite",
    year: "2025",
    src: "/145shots_so.png",
    description:
      "A lightweight, high-performance social networking platform built to understand graph relationships. \n\nFeatures include real-time messaging using WebSockets, optimized SQL queries for feed generation, and a custom authentication system. The Go backend handles heavy concurrency with ease.",
  },
  {
    title: "Blog Platform",
    cat: "Full Stack Web Application",
    stack: "Spring Boot / Angular",
    year: "2025",
    src: "/145shots_so.png",
    description:
      "A classic CMS built with enterprise-grade architecture. \n\nUses Angular for a component-based frontend and Spring Security for role-based access control (RBAC). Implements JWT authentication and a RESTful API structure.",
  },
  {
    title: "Mini JS Framework",
    cat: "Frontend Framework Engineering",
    stack: "JavaScript / DOM API",
    year: "2025",
    src: "/145shots_so.png",
    description:
      "A custom-built JavaScript framework created from scratch to understand the internal workings of React and Vue. \n\nFeatures a virtual DOM implementation, state management system, and custom router. It demonstrates deep knowledge of JavaScript prototypes and the browser rendering cycle.",
  },
  {
    title: "Bomberman Online",
    cat: "Real-Time Multiplayer Game",
    stack: "Mini JS Framework / WebSockets",
    year: "2025",
    src: "/145shots_so.png",
    description:
      "A multiplayer arcade game running in the browser. \n\nThe challenge was syncing player states across clients with low latency. Implements a custom game loop, collision detection physics, and a WebSocket server in Go to broadcast player movements.",
  },
  {
    title: "Rust Mini Shell",
    cat: "Systems Programming",
    stack: "Rust / Syscalls",
    year: "2025",
    src: "/145shots_so.png",
    description:
      "A UNIX-like command line interpreter written in Rust. \n\nIt handles process creation (fork/exec), pipes, and signal handling. This project explores memory safety, lifetime management in Rust, and low-level OS interaction.",
  },
  {
    title: "Forum Platform",
    cat: "Backend-Focused App",
    stack: "Golang / SQLite",
    year: "2025",
    src: "/145shots_so.png",
    description:
      "An old-school forum board modernized with Go. \n\nFocuses on raw SQL performance without ORMs, efficient session management, and Docker containerization for easy deployment.",
  },
];

export default function Work() {
  const [modal, setModal] = useState({ active: false, index: 0 });
  const [activeProject, setActiveProject] = useState<any | null>(null); // State for Click Modal
  const cursorImage = useRef<HTMLDivElement>(null);

  return (
    <>
      <section className="py-32 px-6 md:px-20 bg-background relative z-20">
        <div className="flex items-end justify-between mb-16 border-b border-white/20 pb-6">
          <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight">
            <HyperText text="Selected Work" />
          </h2>
          <span className="text-accent font-mono hidden md:block">(07)</span>
        </div>

        <div className="flex flex-col relative">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group flex flex-col md:flex-row md:items-center justify-between py-12 border-b border-white/10 cursor-pointer transition-colors hover:bg-white/5 px-4"
              onMouseEnter={() => setModal({ active: true, index })}
              onMouseLeave={() => setModal({ active: false, index })}
              onClick={() => setActiveProject(project)} // <--- Trigger Modal
              onMouseMove={(e) => {
                if (cursorImage.current) {
                  const { clientX, clientY } = e;
                  const x = clientX - 150;
                  const y = clientY - 100;
                  cursorImage.current.style.transform = `translate(${x}px, ${y}px)`;
                }
              }}
            >
              <div className="flex items-baseline gap-6 md:w-1/3 pointer-events-none">
                <span className="text-xs font-mono text-accent">
                  0{index + 1}
                </span>
                <h3 className="text-3xl md:text-5xl font-bold group-hover:translate-x-2 transition-transform duration-300">
                  {project.title}
                </h3>
              </div>
              <div className="mt-4 md:mt-0 md:w-1/3 font-mono text-sm text-gray-400 group-hover:text-white transition-colors pointer-events-none">
                {project.cat}
              </div>
              <div className="hidden md:block md:w-1/3 text-right text-xs font-mono text-gray-500 group-hover:text-accent transition-colors pointer-events-none">
                Click to view details
              </div>
            </div>
          ))}
        </div>

        {/* The Floating Hover Image (Only visible on Desktop when hovering) */}
        <div
          ref={cursorImage}
          className="pointer-events-none fixed top-0 left-0 z-50 w-[300px] h-[200px] hidden md:block overflow-hidden rounded-lg mix-blend-difference"
          style={{ transition: "opacity 0.4s ease" }}
        >
          <motion.div
            animate={{
              opacity: modal.active ? 1 : 0,
              scale: modal.active ? 1 : 0.8,
            }}
            className="relative w-full h-full"
          >
            {projects.map((project, index) => {
              return index === modal.index ? (
                <Image
                  key={index}
                  src={project.src || "/default.jpg"}
                  alt="project"
                  fill
                  className="object-cover"
                />
              ) : null;
            })}
          </motion.div>
        </div>
      </section>

      {/* THE MODAL - Slides up when activeProject is set */}
      <AnimatePresence>
        {activeProject && (
          <ProjectModal
            project={activeProject}
            setModal={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
