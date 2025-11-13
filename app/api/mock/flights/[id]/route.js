// Mock API route for flight details
// TODO: Replace with Django REST API integration

import { NextResponse } from 'next/server';
import { mockFlights } from '@/data/mockFlights';

export async function GET(request, { params }) {
  try {
    const flight = mockFlights.find((f) => f.id === params.id);
    if (!flight) {
      return NextResponse.json({ error: 'Flight not found' }, { status: 404 });
    }
    // TODO: Fetch detailed flight data from Django backend
    return NextResponse.json(flight);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch flight' }, { status: 500 });
  }
}

