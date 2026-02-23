import type { Metadata } from 'next';
import { JetBrains_Mono, Inter } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import './globals.css';
import '@/styles/prism-theme.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: '4IT101 Java Trainer',
  description:
    'Interaktivni cviceni pro zaklady Javy — kurz 4IT101 na VSE Praha',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-gray-950 text-gray-100`}
      >
        {children}
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              background: '#1e293b',
              color: '#e2e8f0',
              border: '1px solid #334155',
            },
          }}
        />
      </body>
    </html>
  );
}
