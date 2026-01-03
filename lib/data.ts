import { Code2, Database, Layout, Server, Cpu, Globe } from "lucide-react";

export const navLinks = [
  { name: "About", hash: "#about" },
  { name: "Experience", hash: "#experience" },
  { name: "Projects", hash: "#projects" },
  { name: "Skills", hash: "#skills" },
  { name: "Contact", hash: "#contact" },
];

export const experienceData = [
  {
    title: "Full Stack Developer (Talent)",
    location: "Zone 01 Oujda",
    description:
      "Selected as a top talent. Building scalable systems using Golang, Rust, and Next.js in a peer-to-peer agile environment.",
    icon: Code2,
    date: "2024 - Present",
  },
  {
    title: "Systems Development Diplomat",
    location: "BTS - Lycée Technique",
    description:
      "Specialized in Information Systems. Mastered SQL, Java, and PHP architecture.",
    icon: Database,
    date: "2022 - 2024",
  },
  {
    title: "Baccalauréat STE",
    location: "Electrical Technologies",
    description: "Foundation in logic, algorithms, and electrical engineering.",
    icon: Cpu,
    date: "2021",
  },
];

export const projectsData = [
  {
    title: "Zone 01 Social",
    description:
      "A GraphQL-based social network with real-time chat and post feeds. Built with Golang and JS.",
    tags: ["Golang", "GraphQL", "SQLite", "JavaScript"],
    imageUrl: "/projects/social.png",
    category: "Full Stack",
  },
  {
    title: "E-Commerce Dashboard",
    description:
      "High-performance admin dashboard with analytics charts and inventory management.",
    tags: ["Next.js", "Tailwind", "Typescript", "Recharts"],
    imageUrl: "/projects/dash.png",
    category: "Frontend",
  },
  {
    title: "Rust File Compressor",
    description:
      "CLI tool for compressing large datasets using Huffman coding algorithms.",
    tags: ["Rust", "System Programming", "CLI"],
    imageUrl: "/projects/rust.png",
    category: "Systems",
  },
];

export const skillsData = [
  { name: "Next.js", icon: Globe, category: "Frontend" },
  { name: "TypeScript", icon: Code2, category: "Frontend" },
  { name: "Tailwind", icon: Layout, category: "Frontend" },
  { name: "Golang", icon: Server, category: "Backend" },
  { name: "Rust", icon: Cpu, category: "Backend" },
  { name: "SpringBoot", icon: Database, category: "Backend" },
  { name: "PostgreSQL", icon: Database, category: "Database" },
  { name: "GraphQL", icon: Globe, category: "Database" },
];
