export default function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-[6vw] py-10 text-xs tracking-[0.15em] text-[#8a8a96]">
      <span>© 2026 RANKVERTISE — ALL RIGHTS RESERVED</span>
      <div className="flex gap-6">
        {["Instagram", "LinkedIn", "X", "Dribbble"].map((s) => (
          <a key={s} href="#" data-cursor="Follow" className="transition-colors hover:text-white">
            {s}
          </a>
        ))}
      </div>
    </footer>
  );
}
