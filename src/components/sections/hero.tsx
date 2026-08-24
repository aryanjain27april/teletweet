import { CheckCircle2 } from 'lucide-react';
import { DemoForm } from './demo-form';
import { heroBadges } from '@/lib/content';
 
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy">
      {/* Ambient gradient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-primary/30 blur-[120px]" />
        <div className="absolute -right-16 bottom-0 h-96 w-96 rounded-full bg-primary-light/20 blur-[120px]" />
      </div>
 
      <div className="container-tight relative grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/90">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Trusted by 1,000+ businesses
          </span>
 
          <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-5xl lg:text-6xl">
            Reach your customers instantly with{' '}
            <span className="bg-gradient-to-r from-primary-light to-accent bg-clip-text text-transparent">
              WhatsApp, RCS, SMS &amp; Voice
            </span>
          </h1>
 
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            The official WhatsApp Business API, RCS, Bulk SMS, OTP, Voice and automation —
            one platform to engage, convert and retain customers at scale.
          </p>
 
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {heroBadges.map((b) => (
              <li key={b} className="flex items-center gap-2 text-sm text-white/80">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                {b}
              </li>
            ))}
          </ul>
        </div>
 
        <div id="demo" className="scroll-mt-24">
          <DemoForm />
        </div>
      </div>
    </section>
  );
}
