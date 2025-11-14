'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { FlightResultCard } from '@/components/flights/FlightResultCard';
import { FlightFilters } from '@/components/flights/FlightFilters';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { Pagination } from '@/components/ui/Pagination';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { flightService } from '@/services/api';
import { mockFlights } from '@/data/mockFlights';

function SearchResults() {
  const searchParams = useSearchParams();
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    priceRange: [0, 5000],
    airlines: [],
    stops: [],
    departureTime: 'any',
    cabinClass: 'economy',
  });
  const [sortBy, setSortBy] = useState('cheapest');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const loadFlights = async () => {
      setLoading(true);
      try {
        // TODO: Replace with actual API call
        // const results = await flightService.searchFlights({
        //   origin: searchParams.get('origin'),
        //   destination: searchParams.get('destination'),
        //   departureDate: searchParams.get('departureDate'),
        // });
        
        // Using mock data for now
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setFlights(mockFlights);
      } catch (error) {
        console.error('Error loading flights:', error);
      } finally {
        setLoading(false);
      }
    };

    loadFlights();
  }, [searchParams]);

  const filteredFlights = (flights || []).filter((flight) => {
    if (!flight) return false;
    
    if (filters.priceRange && Array.isArray(filters.priceRange) && filters.priceRange.length === 2) {
      if (typeof flight.price !== 'number' || flight.price < filters.priceRange[0] || flight.price > filters.priceRange[1]) {
        return false;
      }
    }
    if (Array.isArray(filters.airlines) && filters.airlines.length > 0) {
      const airlineName = flight.airline ? flight.airline.toLowerCase().replace(/\s+/g, '') : '';
      if (!filters.airlines.includes(airlineName)) {
        return false;
      }
    }
    if (Array.isArray(filters.stops) && filters.stops.length > 0) {
      const stopCount = flight.stops === 0 ? 'direct' : flight.stops?.toString() || '';
      if (!filters.stops.includes(stopCount) && !filters.stops.includes('any')) {
        return false;
      }
    }
    return true;
  });

  const sortedFlights = [...filteredFlights].sort((a, b) => {
    if (sortBy === 'cheapest') {
      const priceA = typeof a?.price === 'number' ? a.price : Infinity;
      const priceB = typeof b?.price === 'number' ? b.price : Infinity;
      return priceA - priceB;
    }
    if (sortBy === 'fastest') {
      const durationA = typeof a?.duration === 'number' ? a.duration : Infinity;
      const durationB = typeof b?.duration === 'number' ? b.duration : Infinity;
      return durationA - durationB;
    }
    return 0;
  });

  const paginatedFlights = sortedFlights.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="min-h-screen py-8 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Search', href: '/search' },
            { label: 'Results' },
          ]}
          className="mb-6"
        />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:sticky lg:top-20 h-fit">
            <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-black dark:text-white mb-6">Filters</h2>
              <FlightFilters filters={filters} onFilterChange={setFilters} />
            </div>
          </aside>

          {/* Results */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold text-black dark:text-white">
                {filteredFlights.length} flights found
              </h1>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-slate-700 text-black dark:text-white"
              >
                <option value="cheapest">Cheapest</option>
                <option value="fastest">Fastest</option>
                <option value="recommended">Recommended</option>
              </select>
            </div>

            <div className="space-y-4">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} />)
              ) : paginatedFlights.length > 0 ? (
                paginatedFlights.map((flight) => (
                  <FlightResultCard
                    key={flight.id}
                    flight={flight}
                    onSelect={(flight) => {
                      // TODO: Navigate to booking page
                      console.log('Selected flight:', flight);
                    }}
                  />
                ))
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-700 dark:text-gray-200">No flights found matching your criteria.</p>
                </div>
              )}
            </div>

            {!loading && sortedFlights.length > itemsPerPage && (
              <div className="mt-8">
                <Pagination
                  currentPage={currentPage}
                  totalPages={Math.ceil(sortedFlights.length / itemsPerPage)}
                  onPageChange={setCurrentPage}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchResults />
    </Suspense>
  );
}

