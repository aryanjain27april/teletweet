import { SectionHeader } from '@/components/ui/section-header';
import { Card } from '@/components/ui/card';
import { Reveal } from '@/components/ui/reveal';
import { whyUs } from '@/lib/content';
 
export function WhyUs() {
  return (
    <section id="why-us" className="section bg-white">
      <div className="container-tight">
        <SectionHeader
          eyebrow="Why Choose Us"
          title={
            <>
              Why 1,000+ businesses scale with <span className="text-primary">TeleTweet</span>
            </>
          }
          subtitle="One of India's leading aggregators for Bulk SMS, WhatsApp Business API, Voice and Email since 2014 — the infrastructure, speed and reliability you need to grow effortlessly."
        />
 
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.05}>
              <Card className="h-full hover:-translate-y-1 hover:border-primary/30 hover:shadow-card">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-navy">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/60">{f.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
