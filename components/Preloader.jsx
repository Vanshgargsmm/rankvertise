"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Cinematic entry: progress counter, staggered logo letters,
 * a light sweep across the wordmark, then a clip-path reveal
 * that transitions into the hero.
 */
export default function Preloader() {
  const ref = useRef(null);
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const obj = { v: 0 };
    const tl = gsap.timeline({ onComplete: () => setDone(true) });

    tl.to(obj, {
      v: 100,
      duration: 1.8,
      ease: "power2.inOut",
      onUpdate: () => setCount(Math.round(obj.v)),
    })
      .fromTo(
        ".pre-letter",
        { yPercent: 120, opacity: 0 },
        { yPercent: 0, opacity: 1, stagger: 0.05, duration: 0.7, ease: "power3.out" },
        0.2
      )
      .fromTo(
        ".pre-sweep",
        { xPercent: -150 },
        { xPercent: 420, duration: 1, ease: "power2.inOut" },
        0.9
      )
      .to(ref.current, {
        clipPath: "inset(0 0 100% 0)",
        duration: 1,
        ease: "power4.inOut",
        delay: 0.15,
      });
  }, []);

  if (done) return null;

  return (
    <div
      ref={ref}
      style={{ clipPath: "inset(0 0 0% 0)" }}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden bg-[#050507]"
    >
      <div className="relative overflow-hidden px-4">
        <h1 className="font-display flex text-4xl font-extrabold tracking-tight md:text-6xl">
          {"RANKVERTISE".split("").map((l, i) => (
            <span key={i} className="pre-letter inline-block">
              {l}
            </span>
          ))}
        </h1>
        <span className="pre-sweep absolute inset-y-0 left-0 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      </div>
      <p className="mt-6 text-[10px] tracking-[0.5em] text-[#8a8a96]">CRAFTING DIGITAL DOMINANCE</p>
      <span className="font-display absolute bottom-8 right-8 text-5xl font-extrabold text-white/15 md:text-7xl">
        {count}%
      </span>
    </div>
  );
}
