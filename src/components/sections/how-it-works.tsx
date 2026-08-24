import { SectionHeader } from '@/components/ui/section-header';
import { Reveal } from '@/components/ui/reveal';
import { steps } from '@/lib/content';
 
export function HowItWorks() {
  return (
    <section id="how-it-works" className="section bg-white">
      <div className="container-tight">
        <SectionHeader
          eyebrow="Easy Onboarding"
          title="How it works"
          subtitle="A simple 4-step process to get started."
        />
 
        <div className="relative mt-14 grid gap-8 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent md:block" />
          {steps.map((s, i) => (
            <Reveal key={s.num} delay={i * 0.08} className="relative text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-primary/20 bg-white text-sm font-bold text-primary shadow-soft">
                {s.num}
              </div>
              <h3 className="mt-5 text-base font-semibold text-navy">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/60">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
