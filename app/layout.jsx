import { Inter } from 'next/font/google';
import './globals.css';
import { Web3Provider } from '@/components/web3/Web3Provider';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { ToastContainer } from '@/components/ui/Toast';
import { Navbar } from '@/components/layout/Navbar';
import Script from 'next/script';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata = {
  title: 'Flyy - Flight Search & Insurance',
  description: 'Search flights and protect your trips with parametric flight delay insurance',
  keywords: 'flights, travel, insurance, flight delay, parametric insurance',
  authors: [{ name: 'Flyy' }],
  openGraph: {
    title: 'Flyy - Flight Search & Insurance',
    description: 'Search flights and protect your trips with parametric flight delay insurance',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Flyy - Flight Search & Insurance',
    description: 'Search flights and protect your trips with parametric flight delay insurance',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const theme = localStorage.getItem('theme') || 'light';
                document.documentElement.classList.toggle('dark', theme === 'dark');
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100 transition-colors">
        <ThemeProvider>
          <Web3Provider>
            <Navbar />
            <main className="min-h-screen bg-gray-50 dark:bg-slate-900">
              {children}
            </main>
            <ToastContainer />
          </Web3Provider>
        </ThemeProvider>
      </body>
    </html>
  );
}

