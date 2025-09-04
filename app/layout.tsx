import './globals.css';
import type { Metadata } from 'next';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'HealthNavi - Find Affordable Healthcare & Aid with AI Guidance',
  description: 'AI-powered assistant that helps low-income individuals and families find affordable healthcare providers, understand their insurance, and access essential aid programs.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
