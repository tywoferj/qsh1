import type { Metadata } from 'next';
import { Inter, Poppins, Montserrat } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  weight: ['600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

const montserrat = Montserrat({
  weight: ['700'],
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'QHSConsultant | Healthcare Consultancy Nigeria | JCI & Hospital Management',
    template: '%s | QHSConsultant',
  },
  description:
    'Leading Nigerian healthcare consultancy with 30+ years experience. JCI/SQH accreditation, hospital management, orthopedic expertise. Transform your facility.',
  keywords: [
    'healthcare consultancy Nigeria',
    'hospital management consultant Lagos',
    'JCI accreditation consultant Nigeria',
    'healthcare quality management',
    'hospital operations consultant',
  ],
  authors: [{ name: 'QHSConsultant', url: 'https://www.qhsconsultant.com' }],
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: 'https://www.qhsconsultant.com',
    siteName: 'QHSConsultant',
  },
  robots: { index: true, follow: true },
  metadataBase: new URL('https://www.qhsconsultant.com'),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} ${montserrat.variable}`}
    >
      <body className="font-sans min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
