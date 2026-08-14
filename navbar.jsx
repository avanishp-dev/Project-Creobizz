import React, { useEffect, useState } from 'react';
import { NAV_LINKS } from './mock';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-[80] transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div
          className={`flex items-center justify-between rounded-full border-2 border-[#12121A] px-4 md:px-6 py-2.5 bg-[#F6F1EA] transition-shadow ${
            scrolled ? 'shadow-[0_8px_0_0_#12121A]' : 'shadow-[0_4px_0_0_#12121A]'
          }`}
        >
          <a href="#top" className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#EC341C] text-[#F6F1EA] font-display text-sm">CC</span>
            <span className="font-display text-[#12121A] text-lg md:text-xl tracking-tight hidden sm:block">
              CreatorConnect
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7 font-mono-x text-[12px] text-[#12121A]">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="relative uppercase tracking-widest hover:text-[#EC341C] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-[#EC341C] hover:after:w-full after:transition-all after:duration-300"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#pricing"
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#C5E9A4] px-4 py-2 font-mono-x text-[12px] uppercase tracking-widest text-[#12121A] border-2 border-[#12121A] shadow-[0_3px_0_0_#12121A] hover:shadow-[0_1px_0_0_#12121A] hover:translate-y-[2px] transition-all"
            >
              Start a collab
            </a>
            <button
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#12121A] bg-white"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden mt-3 rounded-3xl border-2 border-[#12121A] bg-[#F6F1EA] p-4 shadow-[0_6px_0_0_#12121A]">
            <div className="flex flex-col gap-3 font-mono-x text-sm">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="uppercase tracking-widest hover:text-[#EC341C]"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
