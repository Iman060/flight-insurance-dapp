// API service layer
// TODO: Connect to Django REST API backend

import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Flight search API
export const flightService = {
  // TODO: Connect to Django backend
  async searchFlights(params) {
    // Mock implementation - replace with actual API call
    const response = await fetch('/api/mock/flights', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    return response.json();
  },

  async getFlightDetails(flightId) {
    // TODO: Connect to Django backend
    const response = await fetch(`/api/mock/flights/${flightId}`);
    return response.json();
  },
};

// Insurance API
export const insuranceService = {
  // TODO: Connect to Django backend
  async getPolicies() {
    const response = await fetch('/api/mock/insurance/policies');
    return response.json();
  },

  async getClaims() {
    const response = await fetch('/api/mock/insurance/claims');
    return response.json();
  },

  async buyPolicy(policyData) {
    // TODO: Connect to Django backend and Web3 smart contract
    const response = await fetch('/api/mock/insurance/buy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(policyData),
    });
    return response.json();
  },

  async getOracleEvents() {
    // TODO: Connect to Django backend
    const response = await fetch('/api/mock/insurance/oracle-events');
    return response.json();
  },
};

// Analytics API
export const analyticsService = {
  // TODO: Connect to Django backend
  async trackEvent(eventName, eventData) {
    // TODO: Send to Django analytics endpoint
    console.log('Analytics event:', eventName, eventData);
  },
};

