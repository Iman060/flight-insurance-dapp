'use client';

import { cn } from '@/lib/utils';

export function RadioButton({ options, value, onChange, name, className }) {
  return (
    <div className={cn('space-y-2', className)}>
      {options.map((option) => (
        <label
          key={option.value}
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 cursor-pointer transition-colors"
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={(e) => onChange?.(e.target.value)}
            className="w-4 h-4 text-primary-600 dark:text-primary-400 focus:ring-primary-500"
          />
          <span className="text-gray-700 dark:text-slate-300 flex-1">{option.label}</span>
          {option.price && (
            <span className="text-sm font-medium text-gray-900 dark:text-slate-100">
              {option.price}
            </span>
          )}
        </label>
      ))}
    </div>
  );
}

