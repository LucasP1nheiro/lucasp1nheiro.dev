import type { Metadata, Viewport } from 'next';
import { Inter, Instrument_Serif as InstrumentSerif } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Header } from '@/components/header';

const inter = Inter({ subsets: ['latin'] });

const instrumentSerif = InstrumentSerif({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: {
    default: 'Lucas Pinheiro',
    template: '%s · Lucas Pinheiro',
  },
  description: 'Writing, bookmarks and projects by Lucas Pinheiro.',
};

// Keep the browser chrome in sync with the page canvas in both themes.
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'hsl(48 33% 97%)' },
    { media: '(prefers-color-scheme: dark)', color: 'hsl(60 3% 14.5%)' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.className} ${instrumentSerif.variable}`}
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="w-full py-6 md:py-12">
            <Header />
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
