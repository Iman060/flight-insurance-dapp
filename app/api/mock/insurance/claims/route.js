// Mock API route for insurance claims
// TODO: Replace with Django REST API integration

import { NextResponse } from 'next/server';
import { mockClaims } from '@/data/mockInsurance';

export async function GET() {
  // TODO: Connect to Django backend
  await new Promise((resolve) => setTimeout(resolve, 500));
  return NextResponse.json({ claims: mockClaims });
}

