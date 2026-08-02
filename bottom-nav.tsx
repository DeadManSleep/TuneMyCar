import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TuneMyCar — Dein Auto. Dein Style.',
  description:
    'Verwalte, tune und teile dein Fahrzeug. TuneMyCar ist die Premium-Garage für dein Auto.',
  applicationName: 'TuneMyCar',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'TuneMyCar',
  },
  openGraph: {
    title: 'TuneMyCar — Dein Auto. Dein Style.',
    description: 'Verwalte, tune und teile dein Fahrzeug.',
    type: 'website',
  },
};

export const viewport = {
  themeColor: '#0F1115',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className="dark">
      <body className={`${inter.variable} font-sans`}>{children}</body>
    </html>
  );
}
