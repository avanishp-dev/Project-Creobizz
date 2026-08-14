import React from 'react';
import { SPLIT_BOARDS } from './mock';
import { ArrowRight, Check } from 'lucide-react';
import useReveal from './hooks/useReveal';

export default function SplitBoards() {
  useReveal();
  const s = SPLIT_BOARDS;
  return (
    <section id="how" className="bg-[#EC341C] text-[#F6F1EA] py-20 md:py-28 relative overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6 grid lg:grid-cols-2 gap-12 items-start">
        <div className="reveal">
          <div className="font-hand text-4xl md:text-5xl text-[#F6F1EA]/90">
            {s.countdown}
          </div>
          <h2 className="mt-2 font-display text-[10vw] md:text-[5.5rem] leading-[0.95]">
            {s.heading}
          </h2>
          <p className="mt-6 text-lg md:text-xl leading-relaxed max-w-xl text-[#F6F1EA]/90">
            {s.body}
          </p>
          <a
            href="#pricing"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#C5E9A4] text-[#12121A] px-6 py-3 font-mono-x text-sm uppercase tracking-widest border-2 border-[#12121A] shadow-[0_6px_0_0_#12121A] hover:shadow-[0_2px_0_0_#12121A] hover:translate-y-[4px] transition-all"
          >
            {s.cta} <ArrowRight size={16} />
          </a>
        </div>

        <div className="relative min-h-[520px]">
          {/* Brands board */}
          <div className="reveal absolute left-0 top-0 w-[86%] md:w-[78%] rotate-[-6deg] bg-[#F6F1EA] text-[#12121A] rounded-3xl border-2 border-[#12121A] p-5 md:p-6 shadow-[0_10px_0_0_#12121A]">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-3 w-3 rounded-full bg-[#C5E9A4] border-2 border-[#12121A]" />
              <div className="font-display text-lg">{s.brandsTitle}</div>
            </div>
            <ul className="space-y-2">
              {s.brandsItems.map((it, i) => (
                <li key={i} className="flex items-start gap-2 text-sm md:text-base">
                  <Check size={16} className="mt-1 shrink-0 text-[#EC341C]" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Creators board */}
          <div className="reveal absolute right-0 bottom-0 w-[86%] md:w-[78%] rotate-[6deg] bg-[#12121A] text-[#F6F1EA] rounded-3xl border-2 border-[#F6F1EA] p-5 md:p-6 shadow-[0_10px_0_0_#4F3C24] mt-8" style={{ transitionDelay: '150ms' }}>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-3 w-3 rounded-full bg-[#B4ACF4] border-2 border-[#F6F1EA]" />
              <div className="font-display text-lg">{s.creatorsTitle}</div>
            </div>
            <ul className="space-y-2">
              {s.creatorsItems.map((it, i) => (
                <li key={i} className="flex items-start gap-2 text-sm md:text-base">
                  <Check size={16} className="mt-1 shrink-0 text-[#C5E9A4]" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
