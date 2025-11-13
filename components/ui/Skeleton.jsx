'use client';

import { cn } from '@/lib/utils';

export function Skeleton({ className, ...props }) {
  return (
    <div
      className={cn('animate-pulse rounded-md bg-gray-200 dark:bg-slate-700', className)}
      {...props}
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="border border-gray-200 dark:border-slate-700 rounded-lg p-4 space-y-4 bg-white dark:bg-slate-800">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-20 w-full" />
      <div className="flex gap-2">
        <Skeleton className="h-8 w-20" />
        <Skeleton className="h-8 w-20" />
      </div>
    </div>
  );
}

