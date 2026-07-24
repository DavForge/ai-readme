import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '🤖 AI README Generator — DevForge #07',
  description: 'Generate professional, standardized GitHub README.md files using AI (Google Gemini).',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
