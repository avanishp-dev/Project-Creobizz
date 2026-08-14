import React, { useState } from 'react';
import { PRICING } from './mock';
import { Check, ShoppingCart, ArrowRight } from 'lucide-react';
import useReveal from './hooks/useReveal';
import { toast } from './hooks/use-toast';

export default function Pricing() {
  useReveal();
  const [selected, setSelected] = useState(null);

  const onGrab = (p) => {
    setSelected(p.id);
    toast({
      title: `${p.name} added!`,
      description: `Great pick. Fill the brief and we'll match you with creators in 24h.`,
    });
  };

  return (
    <section id="pricing" className="bg-[#EC341C] text-[#F6F1EA] py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex items-end justify-center text-center flex-col gap-4 relative">
          <div className="relative">
            <div className="absolute -left-24 -top-6 hidden md:flex items-center gap-2 font-hand text-3xl rotate-[-8deg]">
              From to-do
              <br /> to ta-da!
              <ShoppingCart className="ml-2" />
            </div>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95]">
              Get started! Pick your
              <br /> collab bundle
            </h2>
          </div>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {PRICING.map((p, i) => (
            <div
              key={p.id}
              className={`reveal relative rounded-3xl border-2 border-[#12121A] p-6 md:p-8 transition-all ${
                selected === p.id
                  ? 'bg-[#C5E9A4] text-[#12121A] shadow-[0_10px_0_0_#12121A]'
                  : 'bg-[#F6F1EA] text-[#12121A] shadow-[0_8px_0_0_#12121A] hover:-translate-y-1 hover:shadow-[0_12px_0_0_#12121A]'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {p.highlight && (
                <div className="absolute -top-4 -right-4 rotate-[8deg] font-hand text-lg bg-[#B4ACF4] text-[#12121A] border-2 border-[#12121A] rounded-2xl px-3 py-2 shadow-[0_4px_0_0_#12121A]">
                  Just for<br /> the gram of it
                </div>
              )}
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full border-2 border-[#12121A] bg-[#B4ACF4] flex items-center justify-center font-display text-xl">
                  {p.badge}
                </div>
                <div className="font-mono-x text-xs uppercase tracking-widest">SIZE</div>
              </div>
              <div className="mt-4 font-display text-3xl md:text-4xl">{p.name}</div>
              <p className="mt-2 text-[#12121A]/80">{p.tagline}</p>
              <div className="mt-6 flex items-baseline gap-2">
                <div className="font-display text-6xl md:text-7xl">{p.price}</div>
                <div className="font-mono-x text-sm">{p.currency}</div>
              </div>
              <ul className="mt-6 space-y-2">
                {p.features.map((f, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check size={16} className="mt-1 text-[#EC341C]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => onGrab(p)}
                className="mt-8 w-full inline-flex items-center justify-center gap-3 rounded-full bg-[#12121A] text-[#F6F1EA] px-6 py-3 font-mono-x text-sm uppercase tracking-widest border-2 border-[#12121A] shadow-[0_6px_0_0_#EC341C] hover:shadow-[0_2px_0_0_#EC341C] hover:translate-y-[4px] transition-all"
              >
                {p.cta} <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
