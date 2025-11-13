'use client';

import { Clock, MapPin, Plane } from 'lucide-react';
import { formatCurrency, formatTime, formatDuration } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

export function FlightResultCard({ flight, onSelect }) {
  return (
    <div className="border border-gray-200 dark:border-slate-700 rounded-lg p-6 hover:shadow-lg transition-shadow bg-white dark:bg-slate-800">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-2">
            <div className="flex items-center gap-2">
              <Plane className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              <span className="font-semibold text-gray-900 dark:text-slate-100">{flight.airline}</span>
            </div>
            {flight.aircraft && (
              <span className="text-sm text-gray-500 dark:text-slate-400">{flight.aircraft}</span>
            )}
          </div>
          
          <div className="flex items-center gap-6 mt-4">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-gray-900 dark:text-slate-100">
                {formatTime(flight.departureTime)}
              </span>
              <span className="text-sm text-gray-600 dark:text-slate-300">{flight.origin.code}</span>
              <span className="text-xs text-gray-500 dark:text-slate-400">{flight.origin.city}</span>
            </div>
            
            <div className="flex-1 flex flex-col items-center">
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-slate-400 mb-1">
                <Clock className="w-4 h-4" />
                <span>{formatDuration(flight.duration)}</span>
              </div>
              <div className="w-full h-px bg-gray-300 dark:bg-slate-600 relative">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary-600 dark:bg-primary-400"></div>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary-600 dark:bg-primary-400"></div>
              </div>
              <div className="text-xs text-gray-500 dark:text-slate-400 mt-1">
                {flight.stops === 0 ? 'Direct' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}
              </div>
            </div>
            
            <div className="flex flex-col items-end">
              <span className="text-2xl font-bold text-gray-900 dark:text-slate-100">
                {formatTime(flight.arrivalTime)}
              </span>
              <span className="text-sm text-gray-600 dark:text-slate-300">{flight.destination.code}</span>
              <span className="text-xs text-gray-500 dark:text-slate-400">{flight.destination.city}</span>
            </div>
          </div>
        </div>
        
        <div className="ml-6 flex flex-col items-end gap-3">
          <div className="text-right">
            <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">
              {formatCurrency(flight.price)}
            </div>
            <div className="text-sm text-gray-500 dark:text-slate-400">per person</div>
          </div>
          <Button onClick={() => onSelect?.(flight)} variant="primary">
            Select
          </Button>
        </div>
      </div>
      
      {flight.baggage && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-slate-700 text-sm text-gray-600 dark:text-slate-300">
          <span className="font-medium">Baggage:</span> {flight.baggage}
        </div>
      )}
    </div>
  );
}

