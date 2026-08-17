import React from 'react';
import { FOOTER } from './mock';
import { Instagram, Twitter, Youtube, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#12121A] text-[#F6F1EA] pt-16 pb-8">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="font-display text-3xl md:text-4xl text-[#EC341C]">{FOOTER.brand}</div>
            <p className="mt-3 text-[#F6F1EA]/70 max-w-sm">
              {FOOTER.tagline}
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Twitter, Youtube, Mail].map((I, i) => (
                <button
                  key={i}
                  className="h-10 w-10 rounded-full border-2 border-[#F6F1EA]/30 flex items-center justify-center hover:bg-[#EC341C] hover:border-[#EC341C] transition-colors"
                >
                  <I size={16} />
                </button>
              ))}
            </div>
          </div>
          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-6">
            {FOOTER.columns.map((c) => (
              <div key={c.title}>
                <div className="font-mono-x text-[11px] uppercase tracking-widest text-[#F6F1EA]/60">
                  {c.title}
                </div>
                <ul className="mt-3 space-y-2">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-[#F6F1EA]/90 hover:text-[#EC341C] transition-colors"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#F6F1EA]/10 flex flex-wrap items-center justify-between gap-3 font-mono-x text-xs text-[#F6F1EA]/50">
          <div>{FOOTER.copyright}</div>
          <div>Built for brands · loved by creators</div>
        </div>

        {/* Giant word */}
        <div className="mt-10 select-none">
          <div className="font-display text-[18vw] leading-none text-[#F6F1EA]/5">
            CreatorConnect
          </div>
        </div>
      </div>
    </footer>
  );
}
