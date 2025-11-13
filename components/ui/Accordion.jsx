'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Accordion({ items, allowMultiple = false }) {
  const [openItems, setOpenItems] = useState(new Set());

  const toggleItem = (index) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      if (!allowMultiple) {
        newOpenItems.clear();
      }
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  return (
    <div className="space-y-2">
      {items.map((item, index) => {
        const isOpen = openItems.has(index);
        return (
          <div
            key={index}
            className="border border-gray-200 dark:border-slate-700 rounded-lg overflow-hidden bg-white dark:bg-slate-800"
          >
            <button
              onClick={() => toggleItem(index)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
              aria-expanded={isOpen}
              aria-controls={`accordion-content-${index}`}
            >
              <span className="font-semibold text-gray-900 dark:text-slate-100">{item.title}</span>
              <ChevronDown
                className={cn(
                  'w-5 h-5 text-gray-500 dark:text-slate-400 transition-transform',
                  isOpen && 'transform rotate-180'
                )}
              />
            </button>
            {isOpen && (
              <div
                id={`accordion-content-${index}`}
                className="p-4 pt-0 text-gray-600 dark:text-slate-300"
              >
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

