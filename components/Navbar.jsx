"use client";

import Magnetic from "./Magnetic";

const LINKS = ["About", "Services", "Work", "Process"];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-gradient-to-b from-black/60 to-transparent px-[6vw] py-5 backdrop-blur-md">
      <a href="#hero" data-cursor="Home" className="font-display text-xl font-extrabold tracking-tight">
        RANK<span className="grad-text">VERTISE</span>
      </a>
      <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.25em] text-[#8a8a96] md:flex">
        {LINKS.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            data-cursor="Explore"
            className="transition-colors hover:text-white"
          >
            {l}
          </a>
        ))}
        <Magnetic>
          <a href="#contact" data-cursor="Let's Talk" className="btn-ghost !px-5 !py-2.5 text-white">
            Start A Project
          </a>
        </Magnetic>
      </nav>
    </header>
  );
}
