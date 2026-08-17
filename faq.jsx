import React from 'react';
import { FAQS } from './mock';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import useReveal from './hooks/useReveal';

export default function Faq() {
  useReveal();
  return (
    <section id="faq" className="bg-[#F6F1EA] py-20 md:py-28">
      <div className="mx-auto max-w-[1000px] px-6">
        <div className="text-center reveal">
          <div className="font-hand text-[#EC341C] text-3xl">You had questions.</div>
          <h2 className="font-display text-5xl md:text-6xl leading-[0.95] mt-2">
            We had answers.
          </h2>
        </div>
        <div className="mt-10 reveal">
          <Accordion type="single" collapsible className="space-y-4">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="rounded-3xl border-2 border-[#12121A] bg-white px-5 shadow-[0_4px_0_0_#12121A]"
              >
                <AccordionTrigger className="font-display text-lg md:text-xl text-left hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[#12121A]/80 text-base leading-relaxed">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
