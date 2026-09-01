'use client';

import * as React from 'react';
import { Send } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { services } from '@/content/services';
import { site } from '@/lib/site';

/**
 * No backend in this pass, so the form composes a pre-filled mail draft
 * instead of pretending to submit. It works today from any device and can be
 * swapped for a real endpoint (Vercel route handler + Resend) without
 * touching the markup — see README.
 */
const fieldClass =
  'w-full border border-hairline bg-surface px-4 py-3 text-ink transition-colors placeholder:text-slate hover:border-ink/25 focus:border-ink focus:outline-none';

export function ContactForm() {
  const [sent, setSent] = React.useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    const service = String(data.get('service') ?? '');
    const name = String(data.get('name') ?? '');
    const phone = String(data.get('phone') ?? '');
    const place = String(data.get('place') ?? '');
    const message = String(data.get('message') ?? '');

    const subject = `Poptávka: ${service}`;
    const bodyLines = [
      `Jméno: ${name}`,
      `Telefon: ${phone}`,
      `Obec: ${place}`,
      `Služba: ${service}`,
      '',
      message,
    ];

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium">
            Jméno <span className="text-brick">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={fieldClass}
            placeholder="Jan Novák"
          />
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-medium">
            Telefon <span className="text-brick">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className={fieldClass}
            placeholder="+420 …"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="place" className="mb-2 block text-sm font-medium">
            Obec
          </label>
          <input
            id="place"
            name="place"
            type="text"
            autoComplete="address-level2"
            className={fieldClass}
            placeholder="Znojmo"
          />
        </div>

        <div>
          <label htmlFor="service" className="mb-2 block text-sm font-medium">
            Co potřebujete
          </label>
          <select id="service" name="service" className={fieldClass} defaultValue="">
            <option value="" disabled>
              Vyberte službu
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.cardTitle}>
                {s.cardTitle}
              </option>
            ))}
            <option value="Jiné">Něco jiného</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium">
          Popis zakázky <span className="text-brick">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={`${fieldClass} resize-y`}
          placeholder="Novostavba 4+kk, hrubá stavba hotová, potřebujeme kompletní elektroinstalaci včetně revize. Termín ideálně na jaře."
        />
        <p className="mt-2 text-sm text-slate">
          Čím konkrétnější popis, tím přesnější nabídku vám dokážeme dát.
        </p>
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center">
        <Button type="submit" size="lg">
          <Send aria-hidden="true" />
          Odeslat poptávku
        </Button>
        <p aria-live="polite" className="text-sm text-slate">
          {sent
            ? 'Otevřeli jsme vám rozepsaný e-mail — zbývá ho odeslat.'
            : 'Formulář otevře rozepsaný e-mail ve vašem poštovním programu.'}
        </p>
      </div>
    </form>
  );
}
