import React from 'react';
import { TESTIMONIALS } from './mock';
import useReveal from './hooks/useReveal';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  useReveal();
  return (
    <section className="bg-[#C5E9A4] py-20 md:py-28 border-y-2 border-[#12121A] overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <h2 className="font-display text-[#12121A] text-5xl md:text-7xl leading-[0.95]">
            Praises? We've
            <br />
            collected a few.
          </h2>
          <div className="font-hand text-3xl md:text-4xl text-[#12121A] rotate-[-3deg]">
            Thank you! Have a great day →
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.id}
              className="reveal rounded-3xl border-2 border-[#12121A] bg-[#F6F1EA] p-5 shadow-[0_6px_0_0_#12121A] hover:-translate-y-1 hover:shadow-[0_10px_0_0_#12121A] transition-all"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <Quote className="text-[#EC341C]" />
              <p className="mt-3 text-[#12121A] leading-relaxed">
                {t.quote}
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="h-11 w-11 rounded-full overflow-hidden border-2 border-[#12121A]" style={{ background: t.color }}>
                  <img src={t.avatar} alt={t.name} className="h-full w-full object-cover" />
                </div>
                <div>
                  <div className="font-display text-sm text-[#12121A]">{t.name}</div>
                  <div className="font-mono-x text-[10px] uppercase tracking-widest text-[#12121A]/60">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
