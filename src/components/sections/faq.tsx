'use client';
 
import { useState } from 'react';
import { SectionHeader } from '@/components/ui/section-header';
import { AccordionItem } from '@/components/ui/accordion';
import { faqs } from '@/lib/content';
import { site } from '@/lib/site';
 
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
 
  return (
    <section id="faq" className="section bg-white">
      <div className="container-tight">
        <SectionHeader
          eyebrow="Support Center"
          title="Frequently asked questions"
          subtitle="Everything you need to know about our services."
        />
 
        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={f.q}
              question={f.q}
              answer={f.a}
              isOpen={open === i}
              onToggle={() => setOpen(open === i ? null : i)}
            />
          ))}
        </div>
 
        <p className="mt-8 text-center text-sm text-navy/60">
          Still have questions?{' '}
          <a href={`mailto:${site.email}`} className="font-semibold text-primary hover:underline">
            Contact our support team
          </a>
        </p>
      </div>
    </section>
  );
}
