"use client";

import { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";

const ITEMS = [
  { quote: "Rankvertise didn't just grow our traffic. They rebuilt how the market sees us.", name: "Sarah Chen", role: "CMO, Nova Fintech" },
  { quote: "The most forward-thinking team we've worked with. Every detail felt intentional.", name: "Marcus Webb", role: "Founder, Atlas Wear" },
  { quote: "4.2x ROAS in one quarter. The numbers speak louder than we ever could.", name: "Priya Nair", role: "VP Growth, Pulse Health" },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  // Mouse-driven 3D perspective tilt for the floating glass panel
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const item = ITEMS[index];

  return (
    <section id="testimonials" className="relative px-[6vw] py-40">
      <p className="mb-4 text-center text-xs tracking-[0.5em] text-[#8a8a96]">/ VOICES</p>
      <h2 className="font-display mb-20 text-center text-4xl font-extrabold md:text-6xl">
        Trusted by the ambitious.
      </h2>

      <div
        onMouseMove={onMove}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        style={{ perspective: 1200 }}
        className="relative mx-auto h-[360px] max-w-3xl"
      >
        <AnimatePresence mode="wait">
          <motion.figure
            key={index}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -60, scale: 0.96 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="glass absolute inset-0 flex flex-col justify-between rounded-3xl p-10 shadow-[0_30px_80px_rgba(0,0,0,.5)] md:p-14"
          >
            <blockquote className="font-display text-xl font-medium leading-snug md:text-3xl">
              "{item.quote}"
            </blockquote>
            <figcaption className="mt-8">
              <span className="block font-semibold">{item.name}</span>
              <span className="text-sm text-[#8a8a96]">{item.role}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-12 flex justify-center gap-4">
        <button
          data-cursor="Prev"
          onClick={() => setIndex((index - 1 + ITEMS.length) % ITEMS.length)}
          className="btn-ghost !px-6 !py-3"
          aria-label="Previous testimonial"
        >
          ←
        </button>
        <button
          data-cursor="Next"
          onClick={() => setIndex((index + 1) % ITEMS.length)}
          className="btn-ghost !px-6 !py-3"
          aria-label="Next testimonial"
        >
          →
        </button>
      </div>
    </section>
  );
}
