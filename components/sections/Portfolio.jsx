"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const PROJECTS = [
  { title: "Nova Fintech", tag: "SEO × Content Engine", result: "312% organic growth", hue: "from-[#0b1b4d] via-[#15306e] to-[#050507]" },
  { title: "Atlas Wear", tag: "Rebrand × 3D Commerce", result: "2.4x conversion lift", hue: "from-[#2a0d4d] via-[#4c1d95] to-[#050507]" },
  { title: "Pulse Health", tag: "Performance Marketing", result: "4.2x ROAS in 90 days", hue: "from-[#042f2e] via-[#0f766e] to-[#050507]" },
  { title: "Orbit SaaS", tag: "SEO × CRO", result: "#1 for 40+ keywords", hue: "from-[#3b0764] via-[#7e22ce] to-[#050507]" },
];

export default function Portfolio() {
  const ref = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      // Pinned horizontal cinematic gallery driven by vertical scroll
      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={ref} className="relative overflow-hidden">
      <div className="absolute left-[6vw] top-16 z-10">
        <p className="mb-4 text-xs tracking-[0.5em] text-[#8a8a96]">/ 03 — SELECTED WORK</p>
        <h2 className="font-display text-4xl font-extrabold md:text-6xl">Case studies in dominance.</h2>
      </div>

      <div
        ref={trackRef}
        className="flex h-screen w-max items-end gap-[4vw] pb-[8vh] pl-[6vw] pr-[10vw]"
      >
        {PROJECTS.map((p, i) => (
          <article
            key={p.title}
            data-cursor="View Project"
            className="group relative h-[58vh] w-[78vw] shrink-0 overflow-hidden rounded-3xl md:w-[44vw]"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${p.hue} transition-transform duration-700 group-hover:scale-110`}
            />
            <div
              className="absolute inset-0 opacity-30 mix-blend-overlay"
              style={{ backgroundImage: "radial-gradient(circle at 30% 20%, rgba(255,255,255,.25), transparent 40%)" }}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-8">
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9ccd6]">{p.tag}</span>
              <h3 className="font-display mt-2 text-3xl font-bold md:text-4xl">{p.title}</h3>
              <p className="mt-1 text-sm text-[#9bb4ff]">{p.result}</p>
            </div>
            <span className="font-display absolute right-8 top-6 text-6xl font-extrabold text-white/10">
              0{i + 1}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
