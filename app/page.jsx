'use client';

import dynamic from 'next/dynamic';
import { FlightSearchForm } from '@/components/flights/FlightSearchForm';
import { Carousel } from '@/components/ui/Carousel';
import { BentoGrid } from '@/components/ui/BentoGrid';
import { Shield, Zap, Globe, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

const Globe3D = dynamic(() => import('@/components/3d/Globe').then((mod) => ({ default: mod.Globe })), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-gray-200 animate-pulse rounded-lg" />,
});

export default function Home() {
  const promoSlides = [
    <div key="1" className="relative h-64 bg-gradient-to-r from-primary-600 to-primary-800 rounded-lg p-8 text-white">
      <h3 className="text-2xl font-bold mb-2">Save up to 30% on flights</h3>
      <p className="text-primary-100">Book now and get the best deals on your next trip</p>
    </div>,
    <div key="2" className="relative h-64 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg p-8 text-white">
      <h3 className="text-2xl font-bold mb-2">Protect your journey</h3>
      <p className="text-purple-100">Get parametric insurance for flight delays</p>
    </div>,
    <div key="3" className="relative h-64 bg-gradient-to-r from-green-600 to-green-800 rounded-lg p-8 text-white">
      <h3 className="text-2xl font-bold mb-2">Travel with confidence</h3>
      <p className="text-green-100">Instant payouts for delayed flights</p>
    </div>,
  ];

  const features = [
    {
      title: 'Parametric Insurance',
      description: 'Get instant payouts when your flight is delayed. No claims process needed.',
      icon: <Shield className="w-8 h-8" />,
    },
    {
      title: 'Fast & Easy',
      description: 'Search millions of flights in seconds. Book and insure in one place.',
      icon: <Zap className="w-8 h-8" />,
    },
    {
      title: 'Global Coverage',
      description: 'Protect flights to destinations worldwide with our smart contracts.',
      icon: <Globe className="w-8 h-8" />,
    },
    {
      title: 'Transparent Pricing',
      description: 'See exactly what you pay and what you get. No hidden fees.',
      icon: <TrendingUp className="w-8 h-8" />,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary-50 dark:from-slate-800 to-white dark:to-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-gray-900 dark:text-slate-100 mb-6">
                Find Your Perfect Flight
              </h1>
              <p className="text-xl text-gray-600 dark:text-slate-300 mb-8">
                Search, compare, and book flights with confidence. Protect your journey with
                parametric insurance powered by blockchain.
              </p>
              <FlightSearchForm />
            </div>
            <div className="hidden lg:block h-96">
              <Globe3D className="w-full h-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Promo Carousel */}
      <section className="py-12 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Carousel items={promoSlides} autoPlay interval={5000} />
        </div>
      </section>

      {/* Features Bento Grid */}
      <section className="py-20 bg-gray-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-4">Why Choose Flyy?</h2>
            <p className="text-lg text-gray-600 dark:text-slate-300">
              Everything you need for a worry-free travel experience
            </p>
          </div>
          <BentoGrid items={features} />
        </div>
      </section>

      {/* Insurance CTA */}
      <section className="py-20 bg-primary-600 dark:bg-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Protect Your Flight</h2>
          <p className="text-xl text-primary-100 dark:text-primary-200 mb-8 max-w-2xl mx-auto">
            Get parametric insurance that pays out automatically when your flight is delayed.
            No paperwork, no waiting.
          </p>
          <Link href="/insurance">
            <Button variant="secondary" size="lg">
              Learn More About Insurance
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

