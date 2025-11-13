'use client';

import { useState } from 'react';
import { Checklist } from '@/components/ui/Checklist';
import { RadioButton } from '@/components/ui/RadioButton';
import { formatCurrency } from '@/lib/utils';

export function FlightFilters({ filters, onFilterChange }) {
  const [priceRange, setPriceRange] = useState(filters.priceRange || [0, 5000]);
  const [departureTime, setDepartureTime] = useState(filters.departureTime || 'any');

  const airlines = [
    { value: 'all', label: 'All Airlines', count: 120 },
    { value: 'american', label: 'American Airlines', count: 25 },
    { value: 'delta', label: 'Delta Air Lines', count: 30 },
    { value: 'united', label: 'United Airlines', count: 28 },
    { value: 'southwest', label: 'Southwest Airlines', count: 20 },
    { value: 'jetblue', label: 'JetBlue Airways', count: 17 },
  ];

  const stops = [
    { value: 'any', label: 'Any', count: 120 },
    { value: 'direct', label: 'Direct', count: 45 },
    { value: '1', label: '1 Stop', count: 60 },
    { value: '2+', label: '2+ Stops', count: 15 },
  ];

  const cabinClass = [
    { value: 'economy', label: 'Economy', price: 'Included' },
    { value: 'premium', label: 'Premium Economy', price: '+$150' },
    { value: 'business', label: 'Business', price: '+$500' },
    { value: 'first', label: 'First Class', price: '+$1,200' },
  ];

  const departureTimeOptions = [
    { value: 'any', label: 'Any Time' },
    { value: 'morning', label: 'Morning (6AM - 12PM)' },
    { value: 'afternoon', label: 'Afternoon (12PM - 6PM)' },
    { value: 'evening', label: 'Evening (6PM - 12AM)' },
    { value: 'night', label: 'Night (12AM - 6AM)' },
  ];

  const handlePriceChange = (e, index) => {
    const newRange = [...priceRange];
    newRange[index] = parseInt(e.target.value);
    setPriceRange(newRange);
    onFilterChange?.({ ...filters, priceRange: newRange });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-4">Price Range</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm text-gray-600 dark:text-slate-300 mb-2">
            <span>{formatCurrency(priceRange[0])}</span>
            <span>{formatCurrency(priceRange[1])}</span>
          </div>
          <div className="flex gap-2">
            <input
              type="range"
              min="0"
              max="5000"
              value={priceRange[0]}
              onChange={(e) => handlePriceChange(e, 0)}
              className="flex-1"
            />
            <input
              type="range"
              min="0"
              max="5000"
              value={priceRange[1]}
              onChange={(e) => handlePriceChange(e, 1)}
              className="flex-1"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-4">Airlines</h3>
        <Checklist
          items={airlines}
          checkedItems={filters.airlines || []}
          onToggle={(value) => {
            const newAirlines = filters.airlines?.includes(value)
              ? filters.airlines.filter((a) => a !== value)
              : [...(filters.airlines || []), value];
            onFilterChange?.({ ...filters, airlines: newAirlines });
          }}
        />
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 mb-4">Stops</h3>
        <Checklist
          items={stops}
          checkedItems={filters.stops || []}
          onToggle={(value) => {
            const newStops = filters.stops?.includes(value)
              ? filters.stops.filter((s) => s !== value)
              : [...(filters.stops || []), value];
            onFilterChange?.({ ...filters, stops: newStops });
          }}
        />
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 mb-4">Departure Time</h3>
        <RadioButton
          options={departureTimeOptions}
          value={departureTime}
          onChange={(value) => {
            setDepartureTime(value);
            onFilterChange?.({ ...filters, departureTime: value });
          }}
          name="departureTime"
        />
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 mb-4">Cabin Class</h3>
        <RadioButton
          options={cabinClass}
          value={filters.cabinClass || 'economy'}
          onChange={(value) => {
            onFilterChange?.({ ...filters, cabinClass: value });
          }}
          name="cabinClass"
        />
      </div>
    </div>
  );
}

