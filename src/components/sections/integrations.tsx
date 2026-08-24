import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/ui/section-header';
import { Reveal } from '@/components/ui/reveal';
import { integrations } from '@/lib/content';
 
export function Integrations() {
  return (
    <section className="section bg-white">
      <div className="container-tight">
        <SectionHeader
          eyebrow="Developer Friendly"
          title="Seamless integrations"
          subtitle="Connect TeleTweet with your favorite tools in seconds."
        />
 
        <Reveal className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {integrations.map((name) => (
            <span
              key={name}
              className="rounded-full border border-navy/10 bg-white px-6 py-3 text-sm font-medium text-navy/80 shadow-soft transition-colors hover:border-primary/40 hover:text-primary"
            >
              {name}
            </span>
          ))}
        </Reveal>
 
        <Reveal className="mt-10 text-center">
          <a
            href="#demo"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
          >
            View API documentation
            <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
