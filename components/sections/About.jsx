"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STATS = [
  ["100+", "Projects Delivered"],
  ["50+", "Brands Transformed"],
  ["5+", "Years of Craft"],
];

const STATEMENT = "From strategy to execution, we transform businesses into digital experiences.";

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Word-by-word scrub reveal of the statement
      gsap.fromTo(
        ".about-word",
        { opacity: 0.12, y: 12 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: { trigger: ".about-statement", start: "top 75%", end: "bottom 45%", scrub: true },
        }
      );
      gsap.fromTo(
        ".stat-item",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".about-stats", start: "top 85%" },
        }
      );
      // Drifting glow orb parallax
      gsap.to(".about-orb", {
        yPercent: -30,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden px-[6vw] py-40">
      <div className="about-orb absolute -right-40 top-20 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(79,124,255,.18),transparent_60%)] blur-2xl" />

      <p className="mb-10 text-xs tracking-[0.5em] text-[#8a8a96]">/ 01 — WHO WE ARE</p>
      <h2 className="about-statement font-display max-w-5xl font-bold leading-[1.15] text-[clamp(1.8rem,4.5vw,4rem)]">
        {STATEMENT.split(" ").map((w, i) => (
          <span key={i} className="about-word mr-[0.28em] inline-block">
            {w}
          </span>
        ))}
      </h2>

      <div className="about-stats mt-28 grid grid-cols-1 gap-10 md:grid-cols-3">
        {STATS.map(([n, l]) => (
          <div key={l} className="stat-item glass rounded-3xl p-10">
            <span className="font-display grad-text text-6xl font-extrabold">{n}</span>
            <p className="mt-3 text-sm uppercase tracking-[0.25em] text-[#8a8a96]">{l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
