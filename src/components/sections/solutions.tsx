import { Check, ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/ui/section-header';
import { Reveal } from '@/components/ui/reveal';
import { solutions } from '@/lib/content';
import { waLink } from '@/lib/site';
 
export function Solutions() {
  return (
    <section id="solutions" className="section bg-navy">
      <div className="container-tight">
        <SectionHeader
          light
          eyebrow="Our Solutions"
          title={
            <>
              All-in-one <span className="text-primary-light">communication</span>
            </>
          }
          subtitle="Everything you need to communicate, notify, market and automate — from a single cloud platform."
        />
 
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 0.05}>
              <div className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:border-primary/40 hover:bg-white/[0.06]">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/20 text-primary-light">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{s.body}</p>
                <ul className="mt-4 space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-white/75">
                      <Check className="h-4 w-4 shrink-0 text-primary-light" />
                      {p}
                    </li>
                  ))}
                </ul>
                <a
                  href={waLink(`Hi, I'm interested in ${s.name}. Please share details.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-light transition-colors hover:text-white"
                >
                  {s.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
