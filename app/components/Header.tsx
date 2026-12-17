export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#251818]/10 bg-[#FFF8F7]/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#" className="flex flex-col">
          <span className="font-display text-xl font-bold text-[#251818]">
            J Kale Cañeza
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#455F87]">
            Artist · Animator · Musician
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#works" className="text-sm text-[#251818] transition-colors hover:text-[#86041D]">
            Works
          </a>
          <a href="#about" className="text-sm text-[#251818] transition-colors hover:text-[#86041D]">
            About
          </a>
          <a href="#contact" className="text-sm text-[#251818] transition-colors hover:text-[#86041D]">
            Contact
          </a>
          <a
            href="#contact"
            className="rounded-full bg-[#86041D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A82431]"
          >
            Get in touch
          </a>
        </div>

        <a
          href="#contact"
          className="rounded-full bg-[#86041D] px-4 py-2 text-sm font-semibold text-white md:hidden"
        >
          Contact
        </a>
      </nav>
    </header>
  );
}
