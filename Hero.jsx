import React, { useEffect, useRef, useState } from 'react';
import { HERO } from './mock';
import { ArrowRight, Smile, Sparkles } from 'lucide-react';

export default function Hero() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const ref = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      setMouse({
        x: (e.clientX - cx) / 40,
        y: (e.clientY - cy) / 60,
      });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-hidden bg-[#F6F1EA] pt-32 pb-16 md:pt-40 md:pb-24"
    >
      {/* Decorative dots */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.5]" style={{
        backgroundImage:
          'radial-gradient(#12121A 1px, transparent 1px)',
        backgroundSize: '22px 22px',
        maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 75%)',
        WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 75%)',
      }} />

      <div className="relative mx-auto max-w-[1200px] px-6">
        {/* Floating sticker */}
        <div
          className="absolute -right-2 md:right-8 top-4 md:top-2 rotate-[8deg] z-20"
          style={{ transform: `translate(${mouse.x}px, ${mouse.y}px) rotate(8deg)` }}
        >
          <div className="bg-[#B4ACF4] border-2 border-[#12121A] rounded-2xl px-4 py-3 shadow-[0_6px_0_0_#12121A] max-w-[220px]">
            <div className="font-mono-x text-[10px] uppercase tracking-widest text-[#38364D]">
              {HERO.eyebrow}
            </div>
            <div className="font-hand text-[#12121A] text-2xl leading-tight">
              {HERO.eyebrowNote}
            </div>
          </div>
        </div>

        {/* Title */}
        <h1 className="font-display text-[#12121A] text-[16vw] md:text-[11rem] leading-[0.9] md:leading-[0.9]">
          <span className="block">{HERO.titleTop}</span>
          <span className="block relative">
            {HERO.titleBottom}
            <span
              className="absolute -right-2 md:right-24 top-1 md:top-4 h-16 w-16 md:h-24 md:w-24 rounded-full bg-[#C5E9A4] border-2 border-[#12121A] flex items-center justify-center shadow-[0_6px_0_0_#12121A] animate-spin-slow"
              style={{ animationDuration: '20s' }}
            >
              <Smile className="text-[#12121A]" size={40} />
            </span>
          </span>
        </h1>

        {/* Subtitle */}
        <div className="mt-8 max-w-3xl">
          <p className="text-[#12121A] text-xl md:text-2xl leading-relaxed">
            {HERO.subtitle}
          </p>
        </div>

        {/* CTA */}
        <div className="mt-10 flex items-center gap-4 flex-wrap">
          <a
            href="#pricing"
            className="group inline-flex items-center gap-3 rounded-full bg-[#EC341C] text-[#F6F1EA] px-7 py-4 font-mono-x text-sm uppercase tracking-widest border-2 border-[#12121A] shadow-[0_6px_0_0_#12121A] hover:shadow-[0_2px_0_0_#12121A] hover:translate-y-[4px] transition-all"
          >
            {HERO.cta}
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#how"
            className="inline-flex items-center gap-2 font-mono-x text-sm uppercase tracking-widest text-[#12121A] underline underline-offset-4 decoration-2 hover:text-[#EC341C]"
          >
            <Sparkles size={16} /> How it works
          </a>
        </div>
      </div>
    </section>
  );
}
