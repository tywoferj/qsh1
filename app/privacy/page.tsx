import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for QHSConsultant. How we collect, use, and protect your information when you use our healthcare consulting website and services.',
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <nav className="text-sm text-neutral-medium mb-8">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-neutral-dark">Privacy Policy</span>
      </nav>
      <h1 className="font-display font-bold text-3xl text-neutral-dark">Privacy Policy</h1>
      <p className="mt-2 text-neutral-medium">Last updated: February 2025</p>

      <div className="mt-10 prose prose-neutral max-w-none text-neutral-medium space-y-6">
        <p>
          QHSConsultant (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website {SITE.url} or use our healthcare consulting services in Nigeria.
        </p>

        <h2 className="font-display font-semibold text-xl text-neutral-dark mt-8">1. Information We Collect</h2>
        <p>We may collect information that you provide directly, including:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Name, organization or hospital name, email address, and phone number when you submit a contact or inquiry form</li>
          <li>Service interests and message content when you request a consultation</li>
          <li>Any other information you choose to provide when communicating with us</li>
        </ul>
        <p>We may also automatically collect certain technical information when you visit our site, such as IP address, browser type, device type, and pages visited, to improve our website and services.</p>

        <h2 className="font-display font-semibold text-xl text-neutral-dark mt-8">2. How We Use Your Information</h2>
        <p>We use the information we collect to:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Respond to your inquiries and provide healthcare consulting services</li>
          <li>Schedule consultations and appointments (including with Dr Onakoya where applicable)</li>
          <li>Send relevant updates about our services and industry insights, where you have agreed</li>
          <li>Improve our website, content, and user experience</li>
          <li>Comply with legal obligations and protect our rights</li>
        </ul>

        <h2 className="font-display font-semibold text-xl text-neutral-dark mt-8">3. Sharing of Information</h2>
        <p>We do not sell your personal information. We may share your information only with trusted service providers who assist us in operating our website and delivering services (e.g., email or hosting providers), and only to the extent necessary. We may also disclose information where required by law or to protect our rights and safety.</p>

        <h2 className="font-display font-semibold text-xl text-neutral-dark mt-8">4. Data Security</h2>
        <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. No method of transmission over the Internet is 100% secure; we strive to use commercially acceptable means to protect your data.</p>

        <h2 className="font-display font-semibold text-xl text-neutral-dark mt-8">5. Your Rights</h2>
        <p>You may request access to, correction of, or deletion of your personal information by contacting us at {SITE.email}. We will respond in accordance with applicable law.</p>

        <h2 className="font-display font-semibold text-xl text-neutral-dark mt-8">6. Cookies and Tracking</h2>
        <p>Our website may use cookies and similar technologies to enhance your experience and analyze usage. You can adjust your browser settings to refuse cookies; some features may not function fully if you do so.</p>

        <h2 className="font-display font-semibold text-xl text-neutral-dark mt-8">7. Changes to This Policy</h2>
        <p>We may update this Privacy Policy from time to time. The updated version will be posted on this page with a revised &quot;Last updated&quot; date. We encourage you to review this policy periodically.</p>

        <h2 className="font-display font-semibold text-xl text-neutral-dark mt-8">8. Contact Us</h2>
        <p>
          For questions about this Privacy Policy or our data practices, contact us at {SITE.email} or call +1 (252) 691 4076 to discuss our services.
        </p>
      </div>

      <div className="mt-12 pt-8 border-t border-neutral-light">
        <Link href="/" className="text-primary font-medium hover:underline">← Back to Home</Link>
      </div>
    </div>
  );
}
