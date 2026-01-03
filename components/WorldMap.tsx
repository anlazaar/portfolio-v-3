"use client";
import { motion } from "framer-motion";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";

// TopoJSON file for the world map (standard low-res version for performance)
const GEO_URL = "https://unpkg.com/world-atlas@2.0.2/countries-110m.json";

// Oujda, Morocco Coordinates
const OUJDA_COORDINATES: [number, number] = [-1.9076, 34.6805];

export default function WorldMap() {
  return (
    <div className="relative w-full h-[300px] md:h-[450px] bg-[#050505] overflow-hidden rounded-lg border border-white/10 group">
      {/* 1. Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_100%,transparent_100%)] pointer-events-none z-0" />

      {/* 2. The Map Library */}
      <div className="absolute inset-0 flex items-center justify-center mt-12 md:mt-0">
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{
            scale: 140, // Adjust zoom level
          }}
          className="w-full h-full"
        >
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  // Styling the continents
                  style={{
                    default: {
                      fill: "#1a1a1a",
                      stroke: "#333",
                      strokeWidth: 0.5,
                      outline: "none",
                    },
                    hover: {
                      fill: "#2a2a2a",
                      stroke: "#444",
                      strokeWidth: 0.5,
                      outline: "none",
                    },
                    pressed: {
                      fill: "#1a1a1a",
                      outline: "none",
                    },
                  }}
                />
              ))
            }
          </Geographies>

          {/* 3. The Radar Marker at Oujda */}
          <Marker coordinates={OUJDA_COORDINATES}>
            <g className="group relative">
              {/* The Rings */}
              <motion.circle
                r={4}
                fill="none"
                stroke="#EB5939" // Your Accent Color
                strokeWidth={1}
                animate={{ r: [4, 20], opacity: [0.8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
              />
              <motion.circle
                r={4}
                fill="none"
                stroke="#EB5939"
                strokeWidth={1}
                animate={{ r: [4, 40], opacity: [0.4, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: 0.5,
                }}
              />

              {/* The Center Dot */}
              <circle r={3} fill="#EB5939" />

              {/* The Label Line & Text */}
              <line
                x1="5"
                y1="0"
                x2="30"
                y2="-20"
                stroke="#EB5939"
                strokeWidth={1}
                className="opacity-50"
              />
              <text
                x="35"
                y="-20"
                textAnchor="start"
                alignmentBaseline="middle"
                fill="#EB5939"
                className="font-mono text-[8px] md:text-[10px] uppercase font-bold tracking-widest"
                style={{ textShadow: "0 0 5px rgba(0,0,0,1)" }}
              >
                Oujda / Server Node
              </text>
            </g>
          </Marker>
        </ComposableMap>
      </div>

      {/* 4. Overlay Text Data */}
      <div className="absolute bottom-4 left-6 z-10 hidden md:block">
        <div className="flex flex-col font-mono text-[10px] text-gray-500 gap-1">
          <span>PROJECTION: MERCATOR_GEO_V2</span>
          <span>ZOOM_LEVEL: 140%</span>
          <span>RENDERING: VECTOR_SVG</span>
        </div>
      </div>

      {/* 5. Scanline Overlay */}
      <motion.div
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 w-full h-[1px] bg-accent/30 shadow-[0_0_10px_rgba(235,89,57,0.5)] z-20 pointer-events-none"
      />
    </div>
  );
}
