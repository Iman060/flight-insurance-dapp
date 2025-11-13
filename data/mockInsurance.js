// Mock insurance data
export const mockPolicies = [
  {
    id: '1',
    flightId: '1',
    flightNumber: 'AA123',
    origin: 'JFK',
    destination: 'LAX',
    departureTime: '2024-12-20T08:00:00',
    coverage: {
      delayThreshold: 60, // minutes
      payoutPerMinute: 5, // USD
      maxPayout: 500, // USD
    },
    premium: 25,
    status: 'active',
    nftTokenId: '12345',
    purchaseDate: '2024-12-15T10:00:00',
  },
];

export const mockClaims = [
  {
    id: '1',
    policyId: '1',
    flightNumber: 'AA123',
    delayMinutes: 120,
    payoutAmount: 500,
    status: 'paid',
    claimDate: '2024-12-20T10:00:00',
    transactionHash: '0x1234567890abcdef',
  },
];

export const mockOracleEvents = [
  {
    id: '1',
    flightNumber: 'AA123',
    eventType: 'delay',
    delayMinutes: 120,
    timestamp: '2024-12-20T10:00:00',
    confirmed: true,
    transactionHash: '0xabcdef1234567890',
  },
];

