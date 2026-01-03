"use client";
import { useEffect, useRef } from "react";
import Matter from "matter-js";

const skills = [
  "Rust",
  "Go",
  "Next.js",
  "System Arch",
  "PostgreSQL",
  "Docker",
  "C",
  "GraphQL",
  "Tailwind",
  "Framer",
  "Linux",
  "Java",
  "Angular",
  "Spring Boot",
  "Mongo",
  "Typscript",
  "JavaScript",
];

export default function GravityStack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    const Engine = Matter.Engine,
      Render = Matter.Render,
      Runner = Matter.Runner,
      Bodies = Matter.Bodies,
      Composite = Matter.Composite,
      Mouse = Matter.Mouse,
      MouseConstraint = Matter.MouseConstraint,
      Events = Matter.Events,
      Body = Matter.Body;

    // 1. Setup
    const engine = Engine.create();
    const width = containerRef.current.clientWidth;
    const height = 300;

    const render = Render.create({
      canvas: canvasRef.current,
      engine: engine,
      options: {
        width,
        height,
        background: "transparent",
        wireframes: false,
        pixelRatio: window.devicePixelRatio || 1,
      },
    });

    // 2. Boundaries (Walls)
    // We store these in variables to update them on resize
    const ground = Bodies.rectangle(width / 2, height + 20, width, 40, {
      isStatic: true,
      render: { visible: false },
    });
    const leftWall = Bodies.rectangle(-20, height / 2, 40, height, {
      isStatic: true,
      render: { visible: false },
    });
    const rightWall = Bodies.rectangle(width + 20, height / 2, 40, height, {
      isStatic: true,
      render: { visible: false },
    });

    // 3. The "Pills" (Skills)
    const pills = skills.map((skill) => {
      const pillWidth = skill.length * 14 + 40;
      const x = Math.random() * (width - 100) + 50;
      const y = Math.random() * -500 - 50;

      const body = Bodies.rectangle(x, y, pillWidth, 50, {
        restitution: 0.5, // Less bouncy prevents them from vibrating too much
        friction: 0.01,
        frictionAir: 0.02, // Adds air resistance (falls slower/more naturally)
        chamfer: { radius: 24 }, // <--- THIS FIXES THE STACKING (Makes them round)
        render: {
          fillStyle: "#1a1a1a",
          strokeStyle: "#333",
          lineWidth: 1,
        },
      });

      // Add random initial rotation and spin
      Body.rotate(body, Math.random() * Math.PI * 2);
      Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.1);

      (body as any).label = skill;
      return body;
    });

    Composite.add(engine.world, [ground, leftWall, rightWall, ...pills]);

    // 4. Mouse Control
    const mouse = Mouse.create(render.canvas);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false },
      },
    });
    Composite.add(engine.world, mouseConstraint);

    // 5. Custom Text Rendering
    Events.on(render, "afterRender", function () {
      const context = render.context;
      pills.forEach((body) => {
        const { x, y } = body.position;
        const angle = body.angle;
        const label = (body as any).label;

        context.save();
        context.translate(x, y);
        context.rotate(angle);
        context.font = "bold 16px 'JetBrains Mono', monospace"; // Larger, bolder text
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillStyle = "#ffffff";
        context.fillText(label, 0, 0);
        context.restore();
      });
    });

    // 6. Run
    const runner = Runner.create();
    Runner.run(runner, engine);
    Render.run(render);

    // 7. Handle Window Resize (Flexibility)
    const handleResize = () => {
      if (!containerRef.current) return;
      const newWidth = containerRef.current.clientWidth;

      // Update canvas size
      render.canvas.width = newWidth;
      render.bounds.max.x = newWidth;

      // Reposition walls
      Body.setPosition(ground, { x: newWidth / 2, y: height + 20 });
      Body.setPosition(rightWall, { x: newWidth + 20, y: height / 2 });
      // Update ground width
      Body.set(
        ground,
        "vertices",
        Matter.Bodies.rectangle(newWidth / 2, height + 20, newWidth, 40)
          .vertices
      );
    };

    window.addEventListener("resize", handleResize);

    // Scroll fix
    mouse.element.removeEventListener("mousewheel", (mouse as any).mousewheel);
    mouse.element.removeEventListener(
      "DOMMouseScroll",
      (mouse as any).mousewheel
    );

    return () => {
      window.removeEventListener("resize", handleResize);
      Render.stop(render);
      Runner.stop(runner);
      Composite.clear(engine.world, false);
      Engine.clear(engine);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full relative border-y border-white/10 bg-white/5 my-20"
    >
      <div className="absolute top-4 left-6 text-xs font-mono text-accent/50 pointer-events-none">
        / GRAVITY_SIMULATION
      </div>
      <canvas
        ref={canvasRef}
        className="w-full h-[500px] block cursor-grab active:cursor-grabbing"
      />
    </div>
  );
}
