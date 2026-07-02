"use client";

import { useEffect, useState, useCallback } from "react";

export function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [center, setCenter] = useState({ cx: 0, cy: 0 });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setCenter({ cx: window.innerWidth / 2, cy: window.innerHeight / 2 });
    setReady(true);

    const handleResize = () => {
      setCenter({ cx: window.innerWidth / 2, cy: window.innerHeight / 2 });
    };
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handler, { passive: true });
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  const parallax = useCallback(
    (multiplier: number) => {
      if (!ready) return { x: 0, y: 0 };
      return {
        x: (position.x - center.cx) * multiplier,
        y: (position.y - center.cy) * multiplier,
      };
    },
    [position.x, position.y, center.cx, center.cy, ready]
  );

  return { position, center, ready, parallax };
}
