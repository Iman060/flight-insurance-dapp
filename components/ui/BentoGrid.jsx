'use client';

import { cn } from '@/lib/utils';

export function BentoGrid({ items, className }) {
  return (
    <div className={cn('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4', className)}>
      {items.map((item, index) => (
        <div
          key={index}
          className={cn(
            'p-6 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:shadow-lg transition-shadow',
            item.span && `md:col-span-${item.span}`,
            item.className
          )}
        >
          {item.icon && (
            <div className="mb-4 text-primary-600 dark:text-primary-400">{item.icon}</div>
          )}
          {item.title && (
            <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
              {item.title}
            </h3>
          )}
          {item.description && (
            <p className="text-gray-600 dark:text-slate-300">{item.description}</p>
          )}
          {item.content && <div className="mt-4">{item.content}</div>}
        </div>
      ))}
    </div>
  );
}

