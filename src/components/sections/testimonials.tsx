import { Star } from 'lucide-react';
import { SectionHeader } from '@/components/ui/section-header';
import { testimonials, type Testimonial } from '@/lib/content';
 
function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="flex w-80 shrink-0 flex-col rounded-2xl border border-navy/10 bg-white p-6 shadow-soft">
      <div className="flex gap-0.5 text-accent">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-navy/70">
        “{t.quote}”
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
          {t.initials}
        </span>
        <span>
          <span className="block text-sm font-semibold text-navy">{t.name}</span>
          <span className="block text-xs text-navy/50">{t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
 
export function Testimonials() {
  return (
    <section className="section overflow-hidden bg-gray-50">
      <div className="container-tight">
        <SectionHeader
          eyebrow="Client Success Stories"
          title="Trusted by Indian leaders"
          subtitle="Join 1,000+ businesses across India who rely on TeleTweet for critical communication."
        />
      </div>
 
      <div className="group relative mt-14 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex shrink-0 animate-marquee gap-5 pr-5 group-hover:[animation-play-state:paused]">
          {[...testimonials, ...testimonials].map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
