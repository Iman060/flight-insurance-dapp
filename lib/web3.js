// Web3 configuration and utilities
// TODO: Connect to Django backend for contract addresses and ABI

export const CHAIN_CONFIG = {
  // TODO: Update with actual chain configuration
  id: 1, // Ethereum mainnet
  name: 'Ethereum',
  network: 'homestead',
  nativeCurrency: {
    name: 'Ether',
    symbol: 'ETH',
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ['https://eth.llamarpc.com'],
    },
  },
};

// TODO: Get contract address from Django backend
export const INSURANCE_CONTRACT_ADDRESS = '0x0000000000000000000000000000000000000000';

// TODO: Get ABI from Django backend
export const INSURANCE_CONTRACT_ABI = [];

