import type { Metadata } from 'next';
import { JetBrains_Mono, Public_Sans } from 'next/font/google';
import { ToastProvider } from '@/components/ui';
import { MainLayout } from '@/layouts/MainLayout';
import { ThemeProvider } from '@/providers/ThemeProvider';
import '@/styles/main.scss';

const publicSans = Public_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-public-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'NovaAdmin — Vuexy Bootstrap Design System',
  description: 'Next.js starter with all Nova/Vuexy UI components and Bootstrap 5 styles',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      data-bs-theme="light"
      data-theme="light"
      suppressHydrationWarning
      className={`${publicSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <ThemeProvider>
          <ToastProvider>
            <MainLayout>{children}</MainLayout>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
