import React from 'react';
import { CONTENT_CARDS } from './mock';
import useReveal from './hooks/useReveal';

export default function ContentGrid() {
  useReveal();
  return (
    <section className="bg-[#F6F1EA] pb-6">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {CONTENT_CARDS.map((c, i) => (
            <div
              key={c.id}
              className="reveal group relative rounded-3xl overflow-hidden border-2 border-[#12121A] shadow-[0_6px_0_0_#12121A] hover:shadow-[0_10px_0_0_#12121A] hover:-translate-y-1 transition-all duration-300"
              style={{
                background: c.color,
                transitionDelay: `${i * 80}ms`,
              }}
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={c.img}
                  alt={c.caption}
                  className="h-full w-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute top-3 left-3">
                <span className="inline-flex items-center rounded-full bg-[#F6F1EA] border-2 border-[#12121A] px-3 py-1 font-mono-x text-[10px] uppercase tracking-widest">
                  {c.tag}
                </span>
              </div>
              <div className="p-3 bg-[#12121A] text-[#F6F1EA]">
                <div className="font-hand text-lg leading-tight">{c.caption}</div>
                <div className="font-mono-x text-[10px] uppercase tracking-widest text-[#F6F1EA]/60 mt-1">
                  (caption reveal)
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
