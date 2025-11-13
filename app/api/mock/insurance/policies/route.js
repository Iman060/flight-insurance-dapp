// Mock API route for insurance policies
// TODO: Replace with Django REST API integration

import { NextResponse } from 'next/server';
import { mockPolicies } from '@/data/mockInsurance';

export async function GET() {
  // TODO: Connect to Django backend and fetch user's policies
  await new Promise((resolve) => setTimeout(resolve, 500));
  return NextResponse.json({ policies: mockPolicies });
}

