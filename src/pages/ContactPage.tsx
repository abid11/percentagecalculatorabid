import { useMemo, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from '../lib/site';
import { useSeo } from '../hooks/useSeo';

interface ContactPageProps {
  onNavigate: (to: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState('General Question');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [mailtoReady, setMailtoReady] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: `Contact — ${SITE_NAME}`,
      url: `${SITE_URL}/contact`,
      description: 'Send feedback, corrections, or questions to the Percentage Calculator team via email.',
    }),
    []
  );

  useSeo({
    title: `Contact — ${SITE_NAME}`,
    description:
      'Contact Percentage Calculator with feedback, formula questions, or guide suggestions using our simple email form.',
    path: '/contact',
    ogType: 'website',
    jsonLd,
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and a short message before creating your email.');
      setMailtoReady(null);
      return;
    }
    setError(null);
    const subject = encodeURIComponent(`[Percentage Calculator] ${topic} — from ${name.trim()}`);
    const bodyLines = [
      `Name: ${name.trim()}`,
      senderEmail.trim() ? `Reply email: ${senderEmail.trim()}` : null,
      `Topic: ${topic}`,
      '',
      message.trim(),
    ].filter(Boolean);
    const body = encodeURIComponent(bodyLines.join('\n'));
    const href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setMailtoReady(href);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const area = document.createElement('textarea');
      area.value = CONTACT_EMAIL;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-8 sm:px-6 sm:py-12">
      <div className="space-y-3">
        <nav aria-label="Breadcrumb" className="text-xs text-[#64748B]">
          <a href="/" onClick={(e) => handleNav(e, '/')} className="hover:text-[#0F4C81] hover:underline">
            Home
          </a>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-[#334155]">Contact</span>
        </nav>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
          Contact Us
        </h1>
        <p className="text-base leading-relaxed text-[#475569]">
          Because this site runs entirely client-side with no backend server, the form below prepares a ready-to-send email in your default mail app.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8 md:col-span-8"
        >
          {error && (
            <div role="alert" className="rounded-lg border border-[#F59E0B]/40 bg-[#FFFBEB] px-4 py-3 text-sm text-[#92400E]">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-[#0F172A]">
                Your name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="mt-1.5 block min-h-[46px] w-full rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] px-3.5 text-sm text-[#0F172A] focus:border-[#0F4C81] focus:outline-2 focus:outline-[#0F4C81]/20"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-[#0F172A]">
                Your email (optional)
              </label>
              <input
                id="contact-email"
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 block min-h-[46px] w-full rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] px-3.5 text-sm text-[#0F172A] focus:border-[#0F4C81] focus:outline-2 focus:outline-[#0F4C81]/20"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-topic" className="block text-sm font-medium text-[#0F172A]">
              Topic
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="mt-1.5 block min-h-[46px] w-full rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] px-3.5 text-sm text-[#0F172A] focus:border-[#0F4C81] focus:outline-2 focus:outline-[#0F4C81]/20"
            >
              <option>General Question</option>
              <option>Report a Bug or Calculation Issue</option>
              <option>Suggest a Guide or Formula</option>
              <option>Privacy or Compliance Inquiry</option>
            </select>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-[#0F172A]">
              Message
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your question, feedback, or example here…"
              className="mt-1.5 block w-full rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] p-3.5 text-sm text-[#0F172A] focus:border-[#0F4C81] focus:outline-2 focus:outline-[#0F4C81]/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0F4C81] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0B3A63] cursor-pointer"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Prepare email
            </button>

            {mailtoReady && (
              <a
                href={mailtoReady}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#0F4C81] bg-[#EBF3FA] px-5 py-2.5 text-sm font-medium text-[#0F4C81] hover:bg-[#DCEAF7]"
              >
                Open mail app to send
              </a>
            )}
          </div>

          {mailtoReady && (
            <p className="text-xs leading-relaxed text-[#475569]">
              Your email draft is ready. Click &ldquo;Open mail app to send&rdquo; above—nothing is submitted until you press Send in your email client.
            </p>
          )}
        </form>

        <aside className="space-y-4 md:col-span-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 space-y-3">
            <h2 className="font-display text-base font-semibold text-[#0F172A]">Direct Email</h2>
            <p className="font-mono text-xs break-all text-[#334155]">{CONTACT_EMAIL}</p>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] px-3 py-2 text-sm font-medium text-[#0F172A] hover:bg-[#F1F4F8] cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                  Email copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy email address
                </>
              )}
            </button>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 space-y-2 text-sm text-[#475569]">
            <h2 className="font-display text-base font-semibold text-[#0F172A]">Helpful Links</h2>
            <p>
              Looking for how a formula works? Browse our{' '}
              <a
                href="/blog"
                onClick={(e) => handleNav(e, '/blog')}
                className="font-medium text-[#0F4C81] underline underline-offset-2"
              >
                10 step-by-step guides
              </a>{' '}
              or review the{' '}
              <a
                href="/privacy"
                onClick={(e) => handleNav(e, '/privacy')}
                className="font-medium text-[#0F4C81] underline underline-offset-2"
              >
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
