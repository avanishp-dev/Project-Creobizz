import React from 'react';
import { MARQUEE } from './mock';
import { Asterisk } from 'lucide-react';

export default function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <section className="bg-[#B4ACF4] border-y-2 border-[#12121A] py-4 overflow-hidden">
      <div className="animate-marquee flex whitespace-nowrap">
        {items.map((t, i) => (
          <div key={i} className="flex items-center gap-6 px-6">
            <Asterisk size={22} className="text-[#EC341C]" />
            <span className="font-display text-[#12121A] text-2xl md:text-3xl uppercase">
              {t}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
