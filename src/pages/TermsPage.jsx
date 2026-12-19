import React from 'react';
import { useSEO } from '../hooks/useSEO';

export function TermsPage() {
  useSEO({
    title: 'Terms and Conditions',
    description: 'Terms and conditions for using KaamKit online utilities.',
  });

  return (
    <div className="container-page py-12 sm:py-16">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="border-b border-line pb-5">
          <h1 className="text-3xl font-bold tracking-tight text-ink">Terms and Conditions</h1>
          <p className="mt-2 text-sm text-muted">Last updated: December 2026</p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-body">
          <section className="space-y-2">
            <h2 className="text-base font-semibold text-ink">1. Acceptance of terms</h2>
            <p>
              By accessing and using KaamKit, you agree to use the website and its utilities in accordance with these terms and applicable laws.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-ink">2. Use of tools</h2>
            <p>
              KaamKit provides free browser-based tools for personal, educational, and professional tasks. You remain solely responsible for any files, documents, images, or content you process using these utilities, including ensuring you have the legal right to use them.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-ink">3. Accuracy of calculations and outputs</h2>
            <p>
              We work carefully to keep all calculators, converters, and file utilities accurate. However, financial, tax (GST/EMI), academic (CGPA), and date calculations are provided for informational purposes only. Please double-check critical figures against official documentation or professional advice before making important decisions.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-ink">4. Availability and warranties</h2>
            <p>
              KaamKit is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind. Always keep backup copies of important original documents before modifying, compressing, or converting them.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-ink">5. Updates</h2>
            <p>
              We may add, modify, or remove tools and update these terms periodically to reflect improvements to the platform.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
