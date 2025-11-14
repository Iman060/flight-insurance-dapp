'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

export function Tabs({ items, defaultTab, className }) {
  const [activeTab, setActiveTab] = useState(defaultTab || items[0]?.value);

  return (
    <div className={className}>
      <div className="border-b border-gray-200 dark:border-slate-700">
        <nav className="flex space-x-8" aria-label="Tabs">
          {items.map((item) => (
            <button
              key={item.value}
              onClick={() => setActiveTab(item.value)}
              className={cn(
                'py-4 px-1 border-b-2 font-medium text-sm transition-colors',
                activeTab === item.value
                  ? 'border-primary-600 dark:border-primary-400 text-primary-600 dark:text-primary-400'
                  : 'border-transparent text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white hover:border-gray-300 dark:hover:border-slate-600'
              )}
              aria-selected={activeTab === item.value}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-4">
        {items.find((item) => item.value === activeTab)?.content}
      </div>
    </div>
  );
}

