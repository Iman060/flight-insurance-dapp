'use client';

import Link from 'next/link';
import { Plane } from 'lucide-react';
import { WalletConnect } from '@/components/web3/WalletConnect';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-40 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <Plane className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            <span className="text-xl font-bold text-gray-900 dark:text-slate-100">Flyy</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-gray-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium"
            >
              Search Flights
            </Link>
            <Link
              href="/insurance"
              className="text-gray-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium"
            >
              Insurance
            </Link>
          </div>
          
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <WalletConnect />
          </div>
        </div>
      </div>
    </nav>
  );
}

