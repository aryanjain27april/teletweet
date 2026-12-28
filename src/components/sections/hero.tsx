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

      <div className="container-tight relative flex flex-col items-center gap-10 py-16 text-center md:py-20">
        {/* 1. Header banner */}
        <img
          src="/header-banner.webp"
          alt="TeleTweet MarketiX – Bulk Messaging Services: Bulk SMS, WhatsApp Business API, RCS, SMS API, Premium WhatsApp, Voice Calls and Email"
          width={1600}
          height={480}
          className="h-auto w-full max-w-5xl rounded-2xl shadow-card"
          loading="eager"
        />

        {/* 2. Heading + tagline + copy + badges */}
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            Teletweet Marketix
          </h1>
          <p className="mt-4 text-xl font-semibold leading-tight text-white md:text-2xl">
            Reach your customers instantly with{' '}
            <span className="bg-gradient-to-r from-primary-light to-accent bg-clip-text text-transparent">
              WhatsApp, RCS, SMS &amp; Voice
            </span>
          </p>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            The official WhatsApp Business API, RCS, Bulk SMS, OTP, Voice and automation –
            one platform to engage, convert and retain customers at scale.
          </p>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3">
            {heroBadges.map((b) => (
              <li key={b} className="flex items-center gap-2 text-sm text-white/80">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                {b}
              </li>
            ))}
          </ul>
        </div>

        {/* 3. Demo form — moved to the bottom, centered */}
        <div id="demo" className="w-full max-w-md scroll-mt-24 text-left">
          <DemoForm />
        </div>
      </div>
    </section>
  );
}
