import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of service for using QHSConsultant website and healthcare consulting services in Nigeria.',
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <nav className="text-sm text-neutral-medium mb-8">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-neutral-dark">Terms of Service</span>
      </nav>
      <h1 className="font-display font-bold text-3xl text-neutral-dark">Terms of Service</h1>
      <p className="mt-2 text-neutral-medium">Last updated: February 2025</p>

      <div className="mt-10 prose prose-neutral max-w-none text-neutral-medium space-y-6">
        <p>
          Welcome to QHSConsultant. By accessing or using our website at {SITE.url} or our healthcare consulting services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our site or services.
        </p>

        <h2 className="font-display font-semibold text-xl text-neutral-dark mt-8">1. Services</h2>
        <p>
          QHSConsultant provides healthcare consultancy services in Nigeria, including but not limited to JCI/SQH accreditation consulting, hospital operations and management, strategic planning, clinical governance, orthopedic service line consulting, financial and revenue cycle management, and related advisory services. Specific scope, fees, and deliverables will be set out in separate engagement letters or agreements with clients.
        </p>

        <h2 className="font-display font-semibold text-xl text-neutral-dark mt-8">2. Use of the Website</h2>
        <p>You agree to use this website only for lawful purposes and in a way that does not infringe the rights of others or restrict their use of the site. You must not attempt to gain unauthorized access to any part of the site, our systems, or other users&apos; data. Content on the site is for general information only and does not constitute professional or medical advice.</p>

        <h2 className="font-display font-semibold text-xl text-neutral-dark mt-8">3. Intellectual Property</h2>
        <p>All content on this website, including text, graphics, logos, and images, is the property of QHSConsultant or its licensors and is protected by copyright and other intellectual property laws. You may not reproduce, distribute, or create derivative works without our prior written consent.</p>

        <h2 className="font-display font-semibold text-xl text-neutral-dark mt-8">4. Inquiries and Consultations</h2>
        <p>Submitting an inquiry or contact form does not create a client relationship or obligate QHSConsultant to provide services. We will use reasonable efforts to respond to inquiries. Appointments (including with Dr Onakoya) are subject to availability and our acceptance of the engagement.</p>

        <h2 className="font-display font-semibold text-xl text-neutral-dark mt-8">5. Disclaimer</h2>
        <p>Our website and any materials are provided &quot;as is.&quot; We do not warrant that the site will be uninterrupted or error-free. Healthcare and regulatory outcomes depend on many factors; we do not guarantee specific accreditation or operational results.</p>

        <h2 className="font-display font-semibold text-xl text-neutral-dark mt-8">6. Limitation of Liability</h2>
        <p>To the fullest extent permitted by law, QHSConsultant shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the website or reliance on its content. Liability for agreed consulting services will be governed by the terms of the specific engagement.</p>

        <h2 className="font-display font-semibold text-xl text-neutral-dark mt-8">7. Links to Third-Party Sites</h2>
        <p>Our site may contain links to third-party websites. We are not responsible for the content or practices of those sites. Use of third-party sites is at your own risk.</p>

        <h2 className="font-display font-semibold text-xl text-neutral-dark mt-8">8. Changes</h2>
        <p>We may modify these Terms of Service at any time. Changes will be effective when posted on this page with an updated &quot;Last updated&quot; date. Your continued use of the site after changes constitutes acceptance of the revised terms.</p>

        <h2 className="font-display font-semibold text-xl text-neutral-dark mt-8">9. Governing Law</h2>
        <p>These terms shall be governed by the laws of Nigeria. Any disputes shall be subject to the exclusive jurisdiction of the courts of Nigeria.</p>

        <h2 className="font-display font-semibold text-xl text-neutral-dark mt-8">10. Contact</h2>
        <p>
          For questions about these Terms of Service, contact us at {SITE.email}, or call +1 (252) 691 4076 to discuss our services.
        </p>
      </div>

      <div className="mt-12 pt-8 border-t border-neutral-light">
        <Link href="/" className="text-primary font-medium hover:underline">← Back to Home</Link>
      </div>
    </div>
  );
}
