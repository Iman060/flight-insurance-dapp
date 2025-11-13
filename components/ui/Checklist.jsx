'use client';

import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Checklist({ items, checkedItems = [], onToggle, className }) {
  return (
    <div className={cn('space-y-2', className)}>
      {items.map((item, index) => {
        const isChecked = checkedItems.includes(item.value);
        return (
          <label
            key={index}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 cursor-pointer transition-colors"
          >
            <input
              type="checkbox"
              checked={isChecked}
              onChange={() => onToggle?.(item.value)}
              className="sr-only"
            />
            <div
              className={cn(
                'w-5 h-5 rounded border-2 flex items-center justify-center transition-all',
                isChecked
                  ? 'bg-primary-600 dark:bg-primary-500 border-primary-600 dark:border-primary-500'
                  : 'border-gray-300 dark:border-slate-600'
              )}
            >
              {isChecked && <Check className="w-3 h-3 text-white" />}
            </div>
            <span className="text-gray-700 dark:text-slate-300 flex-1">{item.label}</span>
            {item.count !== undefined && (
              <span className="text-sm text-gray-500 dark:text-slate-400">({item.count})</span>
            )}
          </label>
        );
      })}
    </div>
  );
}

