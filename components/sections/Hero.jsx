"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "../Magnetic";

// Lazy-load the WebGL scene client-side only
const HeroScene = dynamic(() => import("../three/HeroScene"), { ssr: false });

export default function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Entrance choreography, timed after the preloader exits
      gsap.fromTo(
        ".hero-line > span",
        { yPercent: 120 },
        { yPercent: 0, stagger: 0.12, duration: 1.1, ease: "power4.out", delay: 2.9 }
      );
      gsap.fromTo(
        ".hero-fade",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.15, duration: 1, ease: "power3.out", delay: 3.4 }
      );
      // Depth parallax: the 3D scene drifts and scales as you scroll away
      gsap.to(".hero-canvas", {
        yPercent: 18,
        scale: 1.08,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="hero" className="relative flex h-screen items-center justify-center overflow-hidden">
      <div className="hero-canvas absolute inset-0">
        <HeroScene />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#050507]" />

      <div className="relative z-10 px-6 text-center">
        <p className="hero-fade mb-8 text-[11px] tracking-[0.5em] text-[#8a8a96]">
          DIGITAL MARKETING × CREATIVE TECHNOLOGY
        </p>
        <h1 className="font-display font-extrabold leading-[0.98] text-[clamp(2.4rem,7vw,6.2rem)]">
          <span className="hero-line block overflow-hidden">
            <span className="text-stroke block">WE DON'T JUST MARKET BRANDS.</span>
          </span>
          <span className="hero-line block overflow-hidden">
            <span className="grad-text block">WE CREATE DIGITAL DOMINANCE.</span>
          </span>
        </h1>
        <div className="hero-fade mt-10 flex flex-wrap items-center justify-center gap-4">
          <Magnetic>
            <a href="#work" data-cursor="Explore" className="btn-primary">
              Explore Our Work
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#contact" data-cursor="Let's Talk" className="btn-ghost">
              Start A Project
            </a>
          </Magnetic>
        </div>
      </div>

      <div className="hero-fade absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.4em] text-[#8a8a96]">
        SCROLL TO EXPLORE
      </div>
    </section>
  );
}
