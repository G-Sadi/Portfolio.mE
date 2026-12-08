"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorVariant = "default" | "interactive" | "project";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [isPressed, setIsPressed] = useState(false);

  const variantRef = useRef<CursorVariant>("default");
  const visibleRef = useRef(false);
  const magneticTargetRef = useRef<HTMLElement | null>(null);

  // Instant pointer coordinates for the precision Cyberpunk '+' crosshair
  const crossX = useMotionValue(-100);
  const crossY = useMotionValue(-100);

  // Smooth spring-lagged coordinates for the outer Cyberpunk HUD brackets
  const targetHudX = useMotionValue(-100);
  const targetHudY = useMotionValue(-100);

  const hudX = useSpring(targetHudX, {
    stiffness: 360,
    damping: 26,
    mass: 0.42,
  });
  const hudY = useSpring(targetHudY, {
    stiffness: 360,
    damping: 26,
    mass: 0.42,
  });

  useEffect(() => {
    const pointerQuery = window.matchMedia("(pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateAvailability = () => {
      const shouldEnable = pointerQuery.matches && !motionQuery.matches;
      setEnabled(shouldEnable);
      if (shouldEnable) {
        document.documentElement.classList.add("custom-cursor-active");
      } else {
        document.documentElement.classList.remove("custom-cursor-active");
      }
    };

    updateAvailability();
    pointerQuery.addEventListener("change", updateAvailability);
    motionQuery.addEventListener("change", updateAvailability);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      pointerQuery.removeEventListener("change", updateAvailability);
      motionQuery.removeEventListener("change", updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const setCursorVariant = (next: CursorVariant) => {
      if (variantRef.current !== next) {
        variantRef.current = next;
        setVariant(next);
      }
    };

    const resolveTarget = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) {
        magneticTargetRef.current = null;
        setCursorVariant("default");
        return;
      }

      const interactiveEl = target.closest(
        'a, button, [role="button"], input, textarea, select, [data-cursor="interactive"]'
      ) as HTMLElement | null;

      if (interactiveEl) {
        const rect = interactiveEl.getBoundingClientRect();
        magneticTargetRef.current =
          rect.width <= 320 && rect.height <= 96 ? interactiveEl : null;
        setCursorVariant("interactive");
        return;
      }

      const projectEl = target.closest(
        '[data-cursor="project"]'
      ) as HTMLElement | null;
      if (projectEl) {
        magneticTargetRef.current = null;
        setCursorVariant("project");
        return;
      }

      magneticTargetRef.current = null;
      setCursorVariant("default");
    };

    const handleMouseMove = (event: MouseEvent) => {
      const { clientX, clientY } = event;
      crossX.set(clientX);
      crossY.set(clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const magneticEl = magneticTargetRef.current;
      if (magneticEl) {
        const rect = magneticEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const pullX = (centerX - clientX) * 0.22;
        const pullY = (centerY - clientY) * 0.22;
        targetHudX.set(clientX + pullX);
        targetHudY.set(clientY + pullY);
      } else {
        targetHudX.set(clientX);
        targetHudY.set(clientY);
      }
    };

    const handleMouseOver = (event: MouseEvent) => {
      resolveTarget(event.target);
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    const handleMouseLeave = () => {
      visibleRef.current = false;
      setVisible(false);
      magneticTargetRef.current = null;
      setCursorVariant("default");
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.documentElement.removeEventListener(
        "mouseleave",
        handleMouseLeave
      );
    };
  }, [enabled, crossX, crossY, targetHudX, targetHudY]);

  if (!enabled) return null;

  const isProject = variant === "project";
  const isInteractive = variant === "interactive";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Layer 1: Spring-lagged Cyberpunk HUD Reticle Brackets / Project Lock */}
      <motion.div
        style={{
          x: hudX,
          y: hudY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isProject ? 78 : isInteractive ? 38 : 28,
          height: isProject ? 28 : isInteractive ? 38 : 28,
          rotate: isInteractive ? 45 : 0,
          scale: isPressed ? 0.8 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 420,
          damping: 28,
          opacity: { duration: 0.14 },
        }}
        className="fixed top-0 left-0 flex items-center justify-center"
      >
        {/* Subtle cyberpunk backdrop when locked onto a project card */}
        <motion.div
          animate={{
            opacity: isProject ? 1 : 0,
            scale: isProject ? 1 : 0.85,
          }}
          transition={{ duration: 0.15 }}
          className="absolute inset-0 rounded-[4px] border border-accent-cyan/70 bg-canvas/85 shadow-[0_0_16px_rgba(34,211,238,0.35),0_0_6px_rgba(236,72,153,0.28)] backdrop-blur-sm"
        />

        {/* Four Neon Corner Reticle Brackets */}
        <span
          className={[
            "absolute top-0 left-0 h-2 w-2 border-t-[1.5px] border-l-[1.5px] transition-colors duration-150",
            isInteractive
              ? "border-cyber-pink shadow-[-2px_-2px_8px_rgba(236,72,153,0.65)]"
              : "border-accent-cyan",
          ].join(" ")}
        />
        <span
          className={[
            "absolute top-0 right-0 h-2 w-2 border-t-[1.5px] border-r-[1.5px] transition-colors duration-150",
            isInteractive
              ? "border-cyber-pink shadow-[2px_-2px_8px_rgba(236,72,153,0.65)]"
              : "border-accent-cyan",
          ].join(" ")}
        />
        <span
          className={[
            "absolute bottom-0 left-0 h-2 w-2 border-b-[1.5px] border-l-[1.5px] transition-colors duration-150",
            isInteractive
              ? "border-cyber-pink shadow-[-2px_2px_8px_rgba(236,72,153,0.65)]"
              : "border-accent-cyan",
          ].join(" ")}
        />
        <span
          className={[
            "absolute right-0 bottom-0 h-2 w-2 border-r-[1.5px] border-b-[1.5px] transition-colors duration-150",
            isInteractive
              ? "border-cyber-pink shadow-[2px_2px_8px_rgba(236,72,153,0.65)]"
              : "border-accent-cyan",
          ].join(" ")}
        />

        {/* Project Card HUD Label */}
        <motion.span
          initial={false}
          animate={{
            opacity: isProject ? 1 : 0,
            scale: isProject ? 1 : 0.75,
          }}
          transition={{ duration: 0.14 }}
          className="relative z-10 flex items-center gap-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-accent-cyan uppercase select-none"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyber-pink" />
          VIEW
        </motion.span>
      </motion.div>

      {/* Layer 2: Instant Animated Cyberpunk '+' Crosshair */}
      <motion.div
        style={{
          x: crossX,
          y: crossY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible && !isProject ? 1 : 0,
          scale: isPressed ? 0.72 : isInteractive ? 1.15 : 1,
          rotate: isPressed ? 45 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 520,
          damping: 30,
          opacity: { duration: 0.1 },
        }}
        className="fixed top-0 left-0 flex h-4 w-4 items-center justify-center"
      >
        {/* Horizontal '+' bar with neon cyan/magenta chromatic glow */}
        <span
          className={[
            "absolute h-[1.5px] w-3.5 rounded-full transition-colors duration-150",
            isInteractive
              ? "bg-cyber-pink shadow-[0_0_10px_rgba(236,72,153,0.9),0_0_4px_rgba(34,211,238,0.8)]"
              : "bg-accent-cyan shadow-[0_0_10px_rgba(34,211,238,0.95),0_0_4px_rgba(236,72,153,0.5)]",
          ].join(" ")}
        />
        {/* Vertical '+' bar */}
        <span
          className={[
            "absolute h-3.5 w-[1.5px] rounded-full transition-colors duration-150",
            isInteractive
              ? "bg-cyber-pink shadow-[0_0_10px_rgba(236,72,153,0.9),0_0_4px_rgba(34,211,238,0.8)]"
              : "bg-accent-cyan shadow-[0_0_10px_rgba(34,211,238,0.95),0_0_4px_rgba(236,72,153,0.5)]",
          ].join(" ")}
        />
        {/* Center pixel core */}
        <span className="h-[3px] w-[3px] rounded-full bg-white shadow-[0_0_6px_#ffffff]" />
      </motion.div>
    </div>
  );
}
