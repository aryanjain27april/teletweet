'use client';
 
import { useState } from 'react';
import { CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { Input, Select } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { serviceOptions } from '@/lib/content';
import { site, waLink } from '@/lib/site';
 
type Status = 'idle' | 'submitting' | 'success' | 'error';
 
export function DemoForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
 
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
 
    // No backend configured yet — fall back to opening a prefilled WhatsApp chat.
    if (!site.formEndpoint) {
      window.open(
        waLink(
          `Demo request:\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nService: ${data.service}`,
        ),
        '_blank',
      );
      setStatus('success');
      return;
    }
 
    setStatus('submitting');
    setError('');
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }
 
  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-white p-10 text-center shadow-card">
        <CheckCircle2 className="h-12 w-12 text-whatsapp" />
        <h3 className="text-lg font-bold text-navy">Thank you!</h3>
        <p className="text-sm text-navy/60">
          Our team will reach out shortly. For anything urgent, call {site.phonePrimary}.
        </p>
        <Button variant="secondary" size="sm" onClick={() => setStatus('idle')}>
          Send another request
        </Button>
      </div>
    );
  }
 
  return (
    <div className="rounded-2xl bg-white p-6 shadow-card md:p-8">
      <h3 className="text-xl font-bold text-navy">Get your free demo</h3>
      <p className="mt-1 text-sm text-navy/60">
        Join 1,000+ businesses scaling with TeleTweet.
      </p>
 
      <form onSubmit={handleSubmit} className="mt-6 space-y-3">
        <div
          aria-hidden="true"
          className="absolute -left-[10000px] h-px w-px overflow-hidden"
        >
          <label htmlFor="company-website">Leave this field empty</label>
          <input
            id="company-website"
            name="companyWebsite"
            type="text"
            autoComplete="off"
            tabIndex={-1}
          />
        </div>
        <Input name="name" placeholder="Full name" required autoComplete="name" />
        <Input
          name="email"
          type="email"
          placeholder="Business email"
          required
          autoComplete="email"
        />
        <Input
          name="phone"
          type="tel"
          placeholder="Phone number"
          required
          autoComplete="tel"
        />
        <Select name="service" defaultValue="" required>
          <option value="" disabled>
            Select service interested in
          </option>
          {serviceOptions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </Select>
 
        {status === 'error' && (
          <p className="text-sm text-red-600" role="alert">
            {error} Please try again or WhatsApp us.
          </p>
        )}
 
        <Button type="submit" size="lg" className="w-full" disabled={status === 'submitting'}>
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Sending…
            </>
          ) : (
            'Start Now'
          )}
        </Button>
      </form>
 
      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-navy/50">
        <ShieldCheck className="h-3.5 w-3.5" /> No spam. No obligation. 100% secure.
      </p>
    </div>
  );
}
