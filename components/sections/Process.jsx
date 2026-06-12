"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STEPS = [
  ["01", "Discover", "We decode your market, audience, and untapped opportunities."],
  ["02", "Strategize", "A precision roadmap engineered around measurable dominance."],
  ["03", "Create", "Design, content, and technology built to captivate and convert."],
  ["04", "Scale", "Relentless optimization that compounds growth month after month."],
];

export default function Process() {
  const ref = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Glowing timeline draws itself as you scroll
      gsap.fromTo(
        ".process-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ".process-list", start: "top 70%", end: "bottom 60%", scrub: true },
        }
      );
      gsap.utils.toArray(".process-step").forEach((el) => {
        gsap.fromTo(
          el,
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 80%" },
          }
        );
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={ref} className="relative px-[6vw] py-40">
      <p className="mb-4 text-xs tracking-[0.5em] text-[#8a8a96]">/ 04 — HOW WE WORK</p>
      <h2 className="font-display mb-24 text-4xl font-extrabold md:text-6xl">The journey to dominance.</h2>

      <div className="process-list relative ml-4">
        <div className="absolute bottom-0 left-0 top-0 w-px bg-white/10" />
        <div className="process-line absolute bottom-0 left-0 top-0 w-px origin-top bg-gradient-to-b from-[#4f7cff] to-[#8b5cf6] shadow-[0_0_12px_#4f7cff]" />

        {STEPS.map(([n, t, d]) => (
          <div key={n} className="process-step relative pb-20 pl-12 last:pb-0">
            <span className="absolute -left-[9px] top-1 h-[18px] w-[18px] rounded-full border border-[#4f7cff] bg-[#050507] shadow-[0_0_16px_#4f7cff]" />
            <span className="font-mono text-xs tracking-[0.3em] text-[#4f7cff]">{n}</span>
            <h3 className="font-display mt-2 text-3xl font-bold md:text-4xl">{t}</h3>
            <p className="mt-3 max-w-md text-[#8a8a96]">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
