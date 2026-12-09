import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shopping Cart',
  description: 'Review the items in your Made in Village Organics shopping cart and proceed to checkout.',
  keywords: ['shopping cart', 'checkout', 'made in village organics cart', 'organic products cart'],
  alternates: {
    canonical: '/cart',
  },
};

export default function CartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
