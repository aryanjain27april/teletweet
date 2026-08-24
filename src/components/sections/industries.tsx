import { SectionHeader } from '@/components/ui/section-header';
import { Reveal } from '@/components/ui/reveal';
import { industries } from '@/lib/content';
 
export function Industries() {
  return (
    <section id="industries" className="section bg-gradient-to-b from-navy to-navy-deep">
      <div className="container-tight">
        <SectionHeader
          light
          eyebrow="Industries We Power"
          title="Tailored for every sector"
          subtitle="From retail to healthcare, the platform adapts to your communication needs with industry-specific compliance."
        />
 
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind, i) => (
            <Reveal key={ind.name} delay={(i % 4) * 0.05}>
              <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:border-primary/40 hover:bg-white/[0.06]">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/20 text-primary-light transition-transform group-hover:scale-110">
                  <ind.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-white">{ind.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{ind.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
