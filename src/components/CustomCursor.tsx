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

  // Instant pointer coordinates for the 6px precision dot
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  // Smooth spring-lagged coordinates for the 32px outer ring / pill
  const targetRingX = useMotionValue(-100);
  const targetRingY = useMotionValue(-100);

  const ringX = useSpring(targetRingX, {
    stiffness: 340,
    damping: 28,
    mass: 0.45,
  });
  const ringY = useSpring(targetRingY, {
    stiffness: 340,
    damping: 28,
    mass: 0.45,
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
        // Apply subtle magnetic pull only to compact interactive controls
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
      dotX.set(clientX);
      dotY.set(clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const magneticEl = magneticTargetRef.current;
      if (magneticEl) {
        const rect = magneticEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const pullX = (centerX - clientX) * 0.24;
        const pullY = (centerY - clientY) * 0.24;
        targetRingX.set(clientX + pullX);
        targetRingY.set(clientY + pullY);
      } else {
        targetRingX.set(clientX);
        targetRingY.set(clientY);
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
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [enabled, dotX, dotY, targetRingX, targetRingY]);

  if (!enabled) return null;

  const isProject = variant === "project";
  const isInteractive = variant === "interactive";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Layer 1: Smooth spring-lagged ring / contextual View pill */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isProject ? 68 : isInteractive ? 46 : 32,
          height: isProject ? 30 : isInteractive ? 46 : 32,
          scale: isPressed ? 0.84 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 420,
          damping: 30,
          opacity: { duration: 0.16 },
        }}
        className={[
          "fixed top-0 left-0 flex items-center justify-center rounded-full border backdrop-blur-[2px] transition-colors duration-200",
          isProject
            ? "border-accent/60 bg-accent/90 text-white shadow-[0_0_24px_rgba(99,102,241,0.35)]"
            : isInteractive
              ? "border-accent-cyan/70 bg-accent/15 shadow-[0_0_20px_rgba(34,211,238,0.22)]"
              : "border-foreground/25 bg-foreground/[0.04]",
        ].join(" ")}
      >
        <motion.span
          initial={false}
          animate={{
            opacity: isProject ? 1 : 0,
            scale: isProject ? 1 : 0.75,
          }}
          transition={{ duration: 0.15 }}
          className="font-mono text-[11px] font-medium tracking-wider uppercase select-none"
        >
          View
        </motion.span>
      </motion.div>

      {/* Layer 2: Instant 6px precision dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible && !isProject ? 1 : 0,
          scale: isPressed ? 0.65 : isInteractive ? 0.75 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 32,
          opacity: { duration: 0.12 },
        }}
        className={[
          "fixed top-0 left-0 h-1.5 w-1.5 rounded-full transition-colors duration-150",
          isInteractive ? "bg-accent-cyan" : "bg-foreground",
        ].join(" ")}
      />
    </div>
  );
}
