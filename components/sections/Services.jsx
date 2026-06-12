"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ServiceObject = dynamic(() => import("../three/ServiceObject"), { ssr: false });

const SERVICES = [
  { name: "SEO", desc: "Search dominance engineered through technical precision and authority building.", color: "#4f7cff" },
  { name: "Social Media Marketing", desc: "Scroll-stopping narratives that build communities, not just audiences.", color: "#8b5cf6" },
  { name: "Performance Marketing", desc: "Data-obsessed campaigns scaled for compounding return on every spend.", color: "#22d3ee" },
  { name: "Branding", desc: "Identities designed to be felt before they are explained.", color: "#f472b6" },
  { name: "Web Development", desc: "Immersive, blazing-fast digital experiences built to convert.", color: "#a3e635" },
  { name: "Content Strategy", desc: "Stories architected to rank, resonate, and endure.", color: "#fb923c" },
];

export default function Services() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".service-row",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 70%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={ref}
      className="relative px-[6vw] py-40"
      style={{
        // Ambient background tint shifts with the hovered service
        background: `radial-gradient(900px circle at 78% 40%, ${SERVICES[active].color}1f, transparent 55%)`,
        transition: "background 0.8s ease",
      }}
    >
      <p className="mb-4 text-xs tracking-[0.5em] text-[#8a8a96]">/ 02 — WHAT WE DO</p>
      <h2 className="font-display mb-20 text-4xl font-extrabold md:text-6xl">
        Capabilities, <span className="text-stroke">weaponized.</span>
      </h2>

      <div className="grid items-start gap-16 lg:grid-cols-2">
        <ul>
          {SERVICES.map((s, i) => (
            <li
              key={s.name}
              data-cursor="Discover"
              onMouseEnter={() => setActive(i)}
              className={`service-row flex items-baseline gap-6 border-b border-white/10 py-7 transition-all duration-500 ${
                active === i ? "pl-4" : ""
              }`}
            >
              <span className="font-mono text-xs text-[#8a8a96]">0{i + 1}</span>
              <div>
                <h3
                  className="font-display text-2xl font-bold transition-colors duration-500 md:text-4xl"
                  style={{ color: active === i ? s.color : "#f5f5f7" }}
                >
                  {s.name}
                </h3>
                <p
                  className={`max-w-md overflow-hidden text-sm text-[#8a8a96] transition-all duration-500 ${
                    active === i ? "mt-2 max-h-20 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  {s.desc}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* Floating 3D object that morphs per hovered service (desktop only) */}
        <div className="sticky top-24 hidden h-[560px] lg:block">
          <ServiceObject activeIndex={active} color={SERVICES[active].color} />
        </div>
      </div>
    </section>
  );
}
