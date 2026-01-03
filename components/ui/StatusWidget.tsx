"use client";
import { useEffect, useState } from "react";

export default function StatusWidget() {
  const [time, setTime] = useState("");

  useEffect(() => {
    // Update time every second
    const interval = setInterval(() => {
      const moroccoTime = new Date().toLocaleTimeString("en-US", {
        timeZone: "Africa/Casablanca",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      setTime(moroccoTime);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-[40] hidden md:flex flex-col items-end font-mono text-xs mix-blend-difference text-white bg-green">
      <div className="flex items-center gap-2 mb-1">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
        </span>
        <span className="uppercase tracking-widest">System Online</span>
      </div>
      <div className="flex flex-col items-end opacity-50">
        <span>OUJDA, MOROCCO</span>
        <span>{time} GMT+1</span>
      </div>
    </div>
  );
}
