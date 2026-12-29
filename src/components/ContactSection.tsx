import React, { useEffect, useState } from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  ExternalLink,
  Copy,
  Check,
  Building2,
} from 'lucide-react';
import { BUSINESS_INFO, QUOTE_OPTIONS } from '../data/business';

interface ContactSectionProps {
  presetRequirement: string;
  presetMessage: string;
  presetKey: number;
}

interface QuoteDraft {
  name: string;
  phone: string;
  requirement: string;
  message: string;
  whatsappHref: string;
  plainText: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  presetRequirement,
  presetMessage,
  presetKey,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [requirement, setRequirement] = useState(QUOTE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [draft, setDraft] = useState<QuoteDraft | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (presetKey === 0) return;
    if (presetRequirement && QUOTE_OPTIONS.includes(presetRequirement)) {
      setRequirement(presetRequirement);
    }
    if (presetMessage) {
      setMessage(presetMessage);
    }
    setDraft(null);
    setError(null);
  }, [presetRequirement, presetMessage, presetKey]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const digitsOnly = cleanPhone.replace(/\D/g, '');

    if (!cleanName) {
      setError('Please enter your name so our team can address your quote.');
      return;
    }
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setError(null);
    const details = message.trim()
      ? `Details: ${message.trim()}`
      : 'Please share a quotation and available schedule.';
    const plainText = `Hello VKP Enterprise, I am ${cleanName} (${cleanPhone}). Requirement: ${requirement}. ${details}`;
    const whatsappHref = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      plainText
    )}`;

    setDraft({
      name: cleanName,
      phone: cleanPhone,
      requirement,
      message: message.trim(),
      whatsappHref,
      plainText,
    });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft.plainText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-slate-50 py-20 sm:py-24 dark:bg-[#07111f]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Focused Consultation Banner */}
        <div className="reveal relative overflow-hidden rounded-2xl bg-slate-900 px-6 py-12 text-center text-white sm:px-12 sm:py-14 dark:border dark:border-slate-800 dark:bg-gradient-to-br dark:from-[#0b1f3a] dark:to-[#102d54]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-amber-400/20 blur-3xl"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl [text-wrap:balance]">
              Ready to save with solar &amp; pure water?
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Speak directly with our local Kanakapura team for a free consultation, clear quote, and
              dependable installation.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold text-slate-950 whitespace-nowrap transition-all hover:-translate-y-0.5 hover:bg-amber-300"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-slate-600 bg-slate-800/80 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-slate-700"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* Contact Grid */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Business Information */}
          <div className="reveal flex flex-col justify-between gap-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wide text-blue-700 dark:text-sky-400">
                Contact Us
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                Visit or reach our shop
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Product enquiries, free quotations, installation bookings, and AMC service support
                in Kanakapura.
              </p>
            </div>

            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200/90 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex gap-4 p-5">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-700 dark:text-sky-400" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Business
                  </div>
                  <div className="mt-0.5 font-display text-base font-bold text-slate-950 dark:text-white">
                    {BUSINESS_INFO.brandName} ({BUSINESS_INFO.subBrand})
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Home Products &amp; Services · Since {BUSINESS_INFO.since}
                  </div>
                </div>
              </div>

              <div className="flex gap-4 p-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-700 dark:text-sky-400" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Address
                  </div>
                  <p className="mt-0.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                    {BUSINESS_INFO.address}
                  </p>
                  <a
                    href={BUSINESS_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline dark:text-sky-400"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex gap-4 p-5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-blue-700 dark:text-sky-400" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Phone &amp; WhatsApp
                  </div>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-0.5 inline-block font-mono text-base font-semibold text-slate-950 tabular-nums hover:text-blue-700 dark:text-white dark:hover:text-sky-400"
                  >
                    +91 {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Quote Form */}
          <div className="reveal rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_40px_-28px_rgba(11,31,58,0.22)] sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
              Request a Free Quote
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Prepare your enquiry message below and send it directly to us on WhatsApp.
            </p>

            {draft ? (
              <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900/70 dark:bg-emerald-950/40">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-900 dark:text-emerald-300">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Your quote message is ready
                </div>
                <p className="mt-2 rounded-lg border border-emerald-200/80 bg-white p-3.5 text-sm leading-relaxed text-slate-800 dark:border-emerald-900/50 dark:bg-slate-950 dark:text-slate-200">
                  {draft.plainText}
                </p>

                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={draft.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white whitespace-nowrap transition-colors hover:bg-emerald-500"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 whitespace-nowrap transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        Copy text
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setDraft(null)}
                  className="mt-4 text-xs font-semibold text-slate-600 underline-offset-4 hover:underline dark:text-slate-400"
                >
                  Edit enquiry details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      autoComplete="name"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      autoComplete="tel"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 font-mono text-sm text-slate-950 tabular-nums placeholder:font-sans placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-requirement"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Requirement
                  </label>
                  <select
                    id="quote-requirement"
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-sky-400"
                  >
                    {QUOTE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-message"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Message (optional)
                  </label>
                  <textarea
                    id="quote-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your home size, location in Kanakapura, or issue details"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-semibold text-red-600 dark:text-red-400">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                >
                  Prepare WhatsApp Quote
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
