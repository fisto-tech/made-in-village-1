import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Help & Support',
  description: 'Find answers to frequently asked questions and get support for your Made in Village Organics orders.',
  keywords: ['help', 'support', 'FAQ', 'made in village organics help', 'order support'],
  alternates: {
    canonical: '/help',
  },
};

export default function HelpLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
