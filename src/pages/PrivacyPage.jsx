import React from 'react';
import { useSEO } from '../hooks/useSEO';

export function PrivacyPage() {
  useSEO({
    title: 'Privacy Policy',
    description: 'How KaamKit handles your files, inputs and browser storage.',
  });

  return (
    <div className="container-page py-12 sm:py-16">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="border-b border-line pb-5">
          <h1 className="text-3xl font-bold tracking-tight text-ink">Privacy Policy</h1>
          <p className="mt-2 text-sm text-muted">Last updated: December 2026</p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-body">
          <section className="space-y-2">
            <h2 className="text-base font-semibold text-ink">1. Local browser processing</h2>
            <p>
              All tools on KaamKit—including PDF manipulation, image conversion, text analysis, calculators, and developer formatters—run locally inside your web browser. Files, text, and numbers you enter are not uploaded to KaamKit servers for processing.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-ink">2. No account or personal data collection</h2>
            <p>
              KaamKit does not require registration, login, or personal information to use any tool. We do not collect names, email addresses, or uploaded documents through tool workspaces.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-ink">3. Local storage preferences</h2>
            <p>
              To support convenience features like <strong>Favourite Tools</strong> and <strong>Recently Used Tools</strong>, KaamKit stores small lists of tool IDs in your browser&apos;s <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-ink">localStorage</code>. This data stays strictly on your device and can be cleared anytime through your browser settings or the &ldquo;Clear history&rdquo; control on the homepage.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-ink">4. External resources</h2>
            <p>
              KaamKit loads web fonts from Google Fonts for typography. Standard HTTP request information (such as IP address and browser user agent) may be handled by your hosting provider or Google Fonts according to their own privacy policies.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-ink">5. Changes to this policy</h2>
            <p>
              If we introduce new features that affect how data is handled, this policy will be updated accordingly with a revised effective date.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
