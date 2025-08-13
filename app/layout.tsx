import './globals.css';
import { Inter } from 'next/font/google';
import ClientLayout from './client-layout';
import { Metadata } from 'next';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AI Recruit - AI-Powered Recruitment Automation',
  description: 'Transform your hiring process with our comprehensive AI-powered recruitment platform. From resume parsing to AI-driven interviews.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}