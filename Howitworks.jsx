import React from 'react';
import { HOW_STEPS } from './mock';
import { ArrowRight } from 'lucide-react';
import useReveal from './hooks/useReveal';

export default function HowItWorks() {
  useReveal();
  return (
    <section id="how-2" className="bg-[#F6F1EA] py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid md:grid-cols-12 gap-10 md:gap-14 items-end">
          <div className="md:col-span-5 reveal">
            <div className="font-hand text-[#EC341C] text-3xl md:text-4xl">
              You just booked a collab!
            </div>
            <h2 className="mt-2 font-display text-[#12121A] text-5xl md:text-7xl leading-[0.95]">
              I'm intrigued.
              <br />
              How does
              <br />
              this work?
            </h2>
            <a
              href="#pricing"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#12121A] text-[#F6F1EA] px-6 py-3 font-mono-x text-sm uppercase tracking-widest border-2 border-[#12121A] shadow-[0_6px_0_0_#EC341C] hover:shadow-[0_2px_0_0_#EC341C] hover:translate-y-[4px] transition-all"
            >
              Check out bundles <ArrowRight size={16} />
            </a>
          </div>

          <div className="md:col-span-7 space-y-5">
            {HOW_STEPS.map((s, i) => (
              <div
                key={s.n}
                className="reveal flex items-start gap-5 rounded-3xl border-2 border-[#12121A] bg-white p-5 md:p-6 shadow-[0_6px_0_0_#12121A] hover:shadow-[0_10px_0_0_#12121A] hover:-translate-y-1 transition-all"
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <div
                  className="h-14 w-14 shrink-0 rounded-full border-2 border-[#12121A] flex items-center justify-center font-display text-2xl text-[#12121A]"
                  style={{ background: s.color }}
                >
                  {s.n}
                </div>
                <div>
                  <div className="font-display text-2xl text-[#12121A]">{s.title}</div>
                  <div className="mt-1 text-[#12121A]/80">{s.body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
