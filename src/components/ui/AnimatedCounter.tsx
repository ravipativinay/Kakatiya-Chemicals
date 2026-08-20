"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  value: number;
  duration?: number; // ms
  suffix?: string;
}

export default function AnimatedCounter({ value, duration = 1500, suffix = "" }: Props) {
  const [display, setDisplay] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const startedRef = useRef(false);
  const elRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = elRef.current;
    if (!node) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          startRef.current = null;
          const start = performance.now();
          const step = (now: number) => {
            if (!startRef.current) startRef.current = now;
            const elapsed = now - startRef.current;
            const t = Math.min(1, elapsed / duration);
            const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
            const current = Math.round(eased * value);
            setDisplay(current);
            if (t < 1) {
              rafRef.current = requestAnimationFrame(step);
            }
          };
          rafRef.current = requestAnimationFrame(step);
        }
      });
    }, { threshold: 0.4 });

    io.observe(node);
    return () => {
      io.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [value, duration]);

  return (
    <div ref={elRef}>
      {display}
      {suffix}
    </div>
  );
}
