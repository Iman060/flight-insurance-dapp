// Mock API route for flights
// TODO: Replace with Django REST API integration

import { NextResponse } from 'next/server';
import { mockFlights } from '@/data/mockFlights';

export async function POST(request) {
  try {
    const body = await request.json();
    // TODO: Process search parameters and connect to Django backend
    // For now, return mock data
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API delay
    return NextResponse.json({ flights: mockFlights });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to search flights' }, { status: 500 });
  }
}

export async function GET() {
  // TODO: Connect to Django backend
  return NextResponse.json({ flights: mockFlights });
}

