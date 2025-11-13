// Mock API route for oracle events
// TODO: Replace with Django REST API integration

import { NextResponse } from 'next/server';
import { mockOracleEvents } from '@/data/mockInsurance';

export async function GET() {
  // TODO: Connect to Django backend and fetch oracle events
  await new Promise((resolve) => setTimeout(resolve, 500));
  return NextResponse.json({ events: mockOracleEvents });
}

