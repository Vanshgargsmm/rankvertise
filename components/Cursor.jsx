"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Custom cursor system:
 * - glowing dot follows instantly
 * - outer ring follows with easing + velocity-based squash/stretch
 * - elements with [data-cursor="Label"] expand the ring and show a contextual label
 */
export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(hover: none)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x, ry = y, px = x, py = y;

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      gsap.set(dot, { x, y, xPercent: -50, yPercent: -50 });
    };

    const tick = () => {
      rx += (x - rx) * 0.13;
      ry += (y - ry) * 0.13;
      const vx = rx - px;
      const vy = ry - py;
      px = rx;
      py = ry;
      // Velocity-based distortion: stretch along movement direction
      const speed = Math.min(Math.hypot(vx, vy) / 40, 0.3);
      gsap.set(ring, {
        x: rx,
        y: ry,
        xPercent: -50,
        yPercent: -50,
        scaleX: 1 + speed,
        scaleY: 1 - speed * 0.6,
      });
      gsap.set(label, { x: rx, y: ry, xPercent: -50, yPercent: -50 });
    };

    const onOver = (e) => {
      const target = e.target.closest("[data-cursor]");
      if (target) {
        ring.classList.add("is-active");
        label.classList.add("is-active");
        label.textContent = target.dataset.cursor || "Explore";
      } else {
        ring.classList.remove("is-active");
        label.classList.remove("is-active");
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    gsap.ticker.add(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
      <div ref={labelRef} className="cursor-label" />
    </>
  );
}
