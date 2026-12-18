import type { Metadata, Viewport } from 'next';
import { Barlow_Condensed, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0A0A0C',
};

export const metadata: Metadata = {
  title: 'Kayk Lima | Personal Trainer em Caruaru & Consultoria Online — Time KL',
  description:
    'Portfólio oficial de Kayk Lima (@kayklima.personal). Personal trainer em Caruaru-PE com +8 anos de experiência em força, correção postural, hipertrofia, recomposição corporal e reabilitação pós-lesão.',
  openGraph: {
    title: 'Kayk Lima | Personal Trainer em Caruaru & Consultoria Online — Time KL',
    description:
      'Força e postura, mesmo após lesão. Treinamento personalizado baseado em ciência, avaliação física completa e resultados reais no Time KL.',
    type: 'website',
    locale: 'pt_BR',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${barlowCondensed.variable} ${plusJakartaSans.variable}`}
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
