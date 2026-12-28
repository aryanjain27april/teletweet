import { CheckCircle2 } from 'lucide-react';
import { DemoForm } from './demo-form';
import { heroBadges, heroServices } from '@/lib/content';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy">
      {/* Ambient gradient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-primary/30 blur-[120px]" />
        <div className="absolute -right-16 bottom-0 h-96 w-96 rounded-full bg-primary-light/20 blur-[120px]" />
      </div>

      <div className="container-tight relative flex flex-col items-center gap-6 py-16 text-center md:py-24">
        {/* Logo medallion */}
        <div className="relative">
          <div className="absolute inset-0 -z-10 rounded-full bg-accent/20 blur-2xl" />
          <img
            src="/teletweet-badge.webp"
            alt="TeleTweet Marketix"
            width={512}
            height={512}
            className="h-28 w-28 rounded-full object-cover shadow-card ring-2 ring-accent/40 md:h-32 md:w-32"
            loading="eager"
          />
        </div>

        {/* Brand + tagline */}
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            TeleTweet Marketix
          </h1>
          <p className="mt-2 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
            Bulk Messaging Services
          </p>
        </div>

        {/* Headline */}
        <p className="max-w-2xl text-xl font-semibold leading-tight text-white md:text-2xl">
          Reach your customers instantly with{' '}
          <span className="bg-gradient-to-r from-primary-light to-accent bg-clip-text text-transparent">
            WhatsApp, RCS, SMS &amp; Voice
          </span>
        </p>

        {/* Subcopy */}
        <p className="max-w-xl text-base leading-relaxed text-white/70">
          The official WhatsApp Business API, RCS, Bulk SMS, OTP, Voice and automation –
          one platform to engage, convert and retain customers at scale.
        </p>

        {/* Service chips (from the banner) */}
        <ul className="flex flex-wrap justify-center gap-2.5">
          {heroServices.map((s) => (
            <li
              key={s}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/90"
            >
              {s}
            </li>
          ))}
        </ul>

        {/* Trust badges */}
        <ul className="mt-2 flex flex-wrap justify-center gap-x-6 gap-y-3">
          {heroBadges.map((b) => (
            <li key={b} className="flex items-center gap-2 text-sm text-white/80">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              {b}
            </li>
          ))}
        </ul>

        {/* Demo form — bottom, centered, left-aligned inside */}
        <div id="demo" className="mt-6 w-full max-w-md scroll-mt-24 text-left">
          <DemoForm />
        </div>
      </div>
    </section>
  );
}
