import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';
import localFont from 'next/font/local';

const leagueSpartan = localFont({
  src: '../assets/fonts/LeagueSpartan-VariableFont_wght.ttf',
  variable: '--font-league-spartan',
  display: 'swap',
});

const barlow = localFont({
  src: '../assets/fonts/Barlow-Regular.ttf',
  variable: '--font-barlow-font',
  display: 'swap',
});

const sora = localFont({
  src: '../assets/fonts/Sora-VariableFont_wght.ttf',
  variable: '--font-sora-font',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aura Digital Services',
  description: 'Aura Project',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${leagueSpartan.variable} ${barlow.variable} ${sora.variable} antialiased`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
