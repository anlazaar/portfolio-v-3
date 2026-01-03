"use client";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TerminalIcon, X } from "lucide-react";

export default function Terminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState<string[]>([
    "Welcome to Lazaar_OS v1.0.0",
    "Type 'help' for available commands.",
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Toggle with Keyboard Shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    if (isOpen) inputRef.current?.focus();
  }, [output, isOpen]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    const newOutput = [...output, `> ${input}`];

    switch (cmd) {
      case "help":
        newOutput.push(
          "Available commands:",
          "- about: Who am I?",
          "- stack: My tech arsenal",
          "- contact: Get my email",
          "- clear: Clear terminal",
          "- exit: Close terminal"
        );
        break;
      case "about":
        newOutput.push("Anass Lazaar. System Architect based in Oujda.");
        break;
      case "stack":
        newOutput.push("Rust, Go, Next.js, Postgres, Docker.");
        break;
      case "contact":
        newOutput.push("anasslazaar9@gmail.com");
        window.location.href = "mailto:anasslazaar9@gmail.com";
        break;
      case "clear":
        setOutput([]);
        setInput("");
        return;
      case "exit":
        setIsOpen(false);
        setInput("");
        return;
      default:
        newOutput.push(`Command not found: ${cmd}`);
    }

    setOutput(newOutput);
    setInput("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-[#0c0c0c] border border-white/10 rounded-lg shadow-2xl overflow-hidden font-mono text-sm"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-2 bg-[#1a1a1a] border-b border-white/10">
              <div className="flex items-center gap-2 text-gray-400">
                <TerminalIcon size={14} />
                <span>anass@lazaar:~</span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X size={14} />
              </button>
            </div>

            {/* Body */}
            <div className="h-[300px] overflow-y-auto p-4 text-gray-300 space-y-1">
              {output.map((line, i) => (
                <div
                  key={i}
                  className={
                    line.startsWith(">") ? "text-accent" : "text-gray-300"
                  }
                >
                  {line}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleCommand}
              className="flex items-center gap-2 p-4 bg-[#0c0c0c] border-t border-white/10"
            >
              <span className="text-accent">{">"}</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent outline-none text-white placeholder-gray-600"
                placeholder="Type 'help'..."
                autoFocus
              />
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
