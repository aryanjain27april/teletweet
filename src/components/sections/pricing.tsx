import { Check } from 'lucide-react';
import { SectionHeader } from '@/components/ui/section-header';
import { Reveal } from '@/components/ui/reveal';
import { Button } from '@/components/ui/button';
import { pricingTiers } from '@/lib/content';
import { cn } from '@/lib/utils';
import { waLink } from '@/lib/site';
 
export function Pricing() {
  return (
    <section id="pricing" className="section bg-gray-50">
      <div className="container-tight">
        <SectionHeader
          eyebrow="Simple, Transparent Pricing"
          title="Pay only for what you send"
          subtitle="No expiry on credits. Zero setup or rental charges.* A model built for scale."
        />
 
        <div className="mt-14 grid items-stretch gap-6 md:grid-cols-3">
          {pricingTiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.06} className="h-full">
              <div
                className={cn(
                  'flex h-full flex-col rounded-2xl border p-8 transition-all',
                  tier.highlight
                    ? 'border-primary bg-navy text-white shadow-card md:-translate-y-2'
                    : 'border-navy/10 bg-white shadow-soft',
                )}
              >
                {tier.highlight && (
                  <span className="mb-4 inline-flex w-fit rounded-full bg-accent px-3 py-1 text-xs font-semibold text-navy">
                    {tier.tagline}
                  </span>
                )}
                <h3
                  className={cn(
                    'text-lg font-bold',
                    tier.highlight ? 'text-white' : 'text-navy',
                  )}
                >
                  {tier.name}
                </h3>
                {!tier.highlight && (
                  <p className="mt-1 text-sm text-navy/50">{tier.tagline}</p>
                )}
 
                <ul className="mt-6 flex-1 space-y-3">
                  {tier.features.map((f) => (
                    <li
                      key={f}
                      className={cn(
                        'flex items-start gap-2.5 text-sm',
                        tier.highlight ? 'text-white/80' : 'text-navy/70',
                      )}
                    >
                      <Check
                        className={cn(
                          'mt-0.5 h-4 w-4 shrink-0',
                          tier.highlight ? 'text-accent' : 'text-primary',
                        )}
                      />
                      {f}
                    </li>
                  ))}
                </ul>
 
                <a
                  href={
                    tier.cta === 'Get Custom Quote'
                      ? waLink('Hi, I would like a custom enterprise quote.')
                      : '#demo'
                  }
                  target={tier.cta === 'Get Custom Quote' ? '_blank' : undefined}
                  rel={tier.cta === 'Get Custom Quote' ? 'noopener noreferrer' : undefined}
                  className="mt-8"
                >
                  <Button
                    variant={tier.highlight ? 'accent' : 'primary'}
                    className="w-full"
                  >
                    {tier.cta}
                  </Button>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
 
        <p className="mt-8 text-center text-xs text-navy/50">
          * Setup and rental charges apply for WhatsApp Business API services.
        </p>
      </div>
    </section>
  );
}
