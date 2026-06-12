"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "../Magnetic";

const PortalScene = dynamic(() => import("../three/PortalScene"), { ssr: false });

export default function FinalCTA() {
  const ref = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Portal sphere "opens" (scales + brightens) as the section enters
      gsap.fromTo(
        ".portal-wrap",
        { scale: 0.55, opacity: 0.3 },
        {
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 95%", end: "center 60%", scrub: true },
        }
      );
      gsap.fromTo(
        ".cta-reveal",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 70%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden px-[6vw] py-48 text-center">
      <div className="portal-wrap absolute inset-0 opacity-60">
        <PortalScene />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050507] via-transparent to-[#050507]" />

      <div className="relative z-10">
        <p className="cta-reveal mb-8 text-xs tracking-[0.5em] text-[#8a8a96]">/ 05 — NEXT STEP</p>
        <h2 className="cta-reveal font-display font-extrabold leading-[1.02] text-[clamp(2.4rem,6.5vw,5.5rem)]">
          Ready To Build
          <br />
          <span className="grad-text">Something Extraordinary?</span>
        </h2>
        <div className="cta-reveal mt-12">
          <Magnetic>
            <a
              href="mailto:hello@rankvertise.com"
              data-cursor="Let's Go"
              className="btn-primary !px-12 !py-5 text-lg"
            >
              Let's Create
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
