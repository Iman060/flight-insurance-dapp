'use client';

import { useState, useEffect } from 'react';
import { Shield, DollarSign, Clock, FileText, TrendingUp, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Tabs } from '@/components/ui/Tabs';
import { Accordion } from '@/components/ui/Accordion';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { useAccount } from 'wagmi';
import { toast, toastPromise } from '@/components/ui/Toast';
import { insuranceService } from '@/services/api';
import { mockPolicies, mockClaims, mockOracleEvents } from '@/data/mockInsurance';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function InsurancePage() {
  const { address, isConnected } = useAccount();
  const [showBuyModal, setShowBuyModal] = useState(false);
  const [policies, setPolicies] = useState([]);
  const [claims, setClaims] = useState([]);
  const [oracleEvents, setOracleEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        // TODO: Replace with actual API calls
        // const [policiesData, claimsData, eventsData] = await Promise.all([
        //   insuranceService.getPolicies(),
        //   insuranceService.getClaims(),
        //   insuranceService.getOracleEvents(),
        // ]);
        
        // Using mock data for now
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setPolicies(mockPolicies);
        setClaims(mockClaims);
        setOracleEvents(mockOracleEvents);
      } catch (error) {
        console.error('Error loading insurance data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleBuyPolicy = async () => {
    if (!isConnected) {
      toast({
        title: 'Wallet Not Connected',
        description: 'Please connect your wallet to purchase insurance',
        variant: 'error',
      });
      return;
    }

    const policyData = {
      flightId: '1',
      coverage: {
        delayThreshold: 60,
        payoutPerMinute: 5,
        maxPayout: 500,
      },
      premium: 25,
    };

    // TODO: Connect to smart contract
    const promise = new Promise((resolve) => {
      setTimeout(() => {
        // Mock transaction
        resolve({ transactionHash: '0x' + Math.random().toString(16).substr(2, 64) });
      }, 2000);
    });

    toastPromise(promise, {
      loading: 'Processing transaction...',
      success: 'Policy purchased successfully!',
      error: 'Transaction failed',
    });

    promise.then(() => {
      setShowBuyModal(false);
      // TODO: Refresh policies list
    });
  };

  const faqItems = [
    {
      title: 'What is parametric insurance?',
      content: 'Parametric insurance pays out automatically when a specific event occurs (like a flight delay) without requiring a traditional claims process. Payouts are triggered by verified data from oracles.',
    },
    {
      title: 'How do payouts work?',
      content: 'When your flight is delayed beyond the threshold (e.g., 60 minutes), the smart contract automatically verifies the delay through an oracle and initiates a payout to your wallet.',
    },
    {
      title: 'What happens if my flight is not delayed?',
      content: 'If your flight departs on time or with a delay less than the threshold, no payout is made. The premium you paid covers the risk pool.',
    },
    {
      title: 'Can I cancel my policy?',
      content: 'Policies are non-refundable once purchased. However, you can transfer your policy NFT to another address if needed.',
    },
  ];

  const tabs = [
    {
      value: 'overview',
      label: 'Overview',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700">
              <div className="flex items-center gap-3 mb-2">
                <DollarSign className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                <h3 className="font-semibold text-gray-900 dark:text-slate-100">Pool Reserves</h3>
              </div>
              <p className="text-3xl font-bold text-gray-900 dark:text-slate-100">$125,000</p>
              <p className="text-sm text-gray-600 dark:text-slate-300 mt-1">Total coverage available</p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700">
              <div className="flex items-center gap-3 mb-2">
                <FileText className="w-6 h-6 text-primary-600" />
                <h3 className="font-semibold text-gray-900 dark:text-slate-100">Active Policies</h3>
              </div>
              <p className="text-3xl font-bold text-gray-900 dark:text-slate-100">{policies.length}</p>
              <p className="text-sm text-gray-600 dark:text-slate-300 mt-1">Policies in force</p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle className="w-6 h-6 text-primary-600" />
                <h3 className="font-semibold text-gray-900 dark:text-slate-100">Total Payouts</h3>
              </div>
              <p className="text-3xl font-bold text-gray-900 dark:text-slate-100">
                {formatCurrency((claims || []).reduce((sum, claim) => sum + (claim?.payoutAmount || 0), 0))}
              </p>
              <p className="text-sm text-gray-600 dark:text-slate-300 mt-1">All-time payouts</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-4">How It Works</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary-600 dark:text-primary-400 font-bold">1</span>
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-slate-100 mb-2">Purchase Policy</h4>
                <p className="text-sm text-gray-600 dark:text-slate-300">
                  Buy parametric insurance for your flight. Receive an NFT representing your policy.
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary-600 dark:text-primary-400 font-bold">2</span>
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-slate-100 mb-2">Oracle Monitoring</h4>
                <p className="text-sm text-gray-600 dark:text-slate-300">
                  Our oracle network monitors your flight status in real-time.
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary-600 dark:text-primary-400 font-bold">3</span>
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-slate-100 mb-2">Automatic Payout</h4>
                <p className="text-sm text-gray-600 dark:text-slate-300">
                  If your flight is delayed, receive automatic payout to your wallet.
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      value: 'policies',
      label: 'My Policies',
      content: (
        <div className="space-y-4">
          {policies && policies.length > 0 ? (
            policies.map((policy) => (
              <div key={policy.id} className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-2">
                      Flight {policy.flightNumber}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-slate-300">
                      {policy.origin} → {policy.destination}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-slate-300">
                      Departure: {formatDate(policy.departureTime)}
                    </p>
                    <div className="mt-4 space-y-1">
                      <p className="text-sm text-gray-700 dark:text-slate-300">
                        <span className="font-medium">Coverage:</span> Payout if delay &gt;{' '}
                        {policy.coverage.delayThreshold} minutes
                      </p>
                      <p className="text-sm text-gray-700 dark:text-slate-300">
                        <span className="font-medium">Max Payout:</span>{' '}
                        {formatCurrency(policy.coverage.maxPayout)}
                      </p>
                      <p className="text-sm text-gray-700 dark:text-slate-300">
                        <span className="font-medium">Status:</span>{' '}
                        <span className="capitalize">{policy.status}</span>
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                      {formatCurrency(policy.premium)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-slate-300">Premium Paid</p>
                    {policy.nftTokenId && (
                      <p className="text-xs text-gray-500 dark:text-slate-400 mt-2">
                        NFT: #{policy.nftTokenId}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700">
              <p className="text-gray-600 dark:text-slate-300">No policies found. Purchase your first policy above.</p>
            </div>
          )}
        </div>
      ),
    },
    {
      value: 'claims',
      label: 'Payout History',
      content: (
        <div className="space-y-4">
          {claims && claims.length > 0 ? (
            claims.map((claim) => (
              <div key={claim.id} className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-2">
                      Flight {claim.flightNumber}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-slate-300">
                      Delay: {claim.delayMinutes} minutes
                    </p>
                    <p className="text-sm text-gray-600 dark:text-slate-300">
                      Date: {formatDate(claim.claimDate)}
                    </p>
                    <p className="text-sm text-gray-700 dark:text-slate-300">
                      <span className="font-medium">Status:</span>{' '}
                      <span className="capitalize text-green-600 dark:text-green-400">{claim.status}</span>
                    </p>
                    {claim.transactionHash && (
                      <p className="text-xs text-gray-500 dark:text-slate-400 mt-2 font-mono">
                        TX: {claim.transactionHash.slice(0, 20)}...
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {formatCurrency(claim.payoutAmount)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-slate-300">Payout Amount</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700">
              <p className="text-gray-600 dark:text-slate-300">No payout history yet.</p>
            </div>
          )}
        </div>
      ),
    },
    {
      value: 'oracle',
      label: 'Oracle Events',
      content: (
        <div className="space-y-4">
          {oracleEvents && oracleEvents.length > 0 ? (
            oracleEvents.map((event) => (
              <div key={event.id} className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-2">
                      Flight {event.flightNumber}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-slate-300">
                      Event: <span className="capitalize">{event.eventType}</span>
                    </p>
                    <p className="text-sm text-gray-600 dark:text-slate-300">
                      Delay: {event.delayMinutes} minutes
                    </p>
                    <p className="text-sm text-gray-600 dark:text-slate-300">
                      Time: {formatDate(event.timestamp)}
                    </p>
                    <p className="text-sm text-gray-700 dark:text-slate-300">
                      <span className="font-medium">Confirmed:</span>{' '}
                      <span className={event.confirmed ? 'text-green-600 dark:text-green-400' : 'text-yellow-600 dark:text-yellow-400'}>
                        {event.confirmed ? 'Yes' : 'Pending'}
                      </span>
                    </p>
                    {event.transactionHash && (
                      <p className="text-xs text-gray-500 dark:text-slate-400 mt-2 font-mono">
                        TX: {event.transactionHash.slice(0, 20)}...
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700">
              <p className="text-gray-600 dark:text-slate-300">No oracle events yet.</p>
            </div>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Insurance', href: '/insurance' },
          ]}
          className="mb-6"
        />

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-slate-100 mb-4">
            Parametric Flight Delay Insurance
          </h1>
          <p className="text-lg text-gray-600 dark:text-slate-300 max-w-3xl">
            Protect your flights with blockchain-powered parametric insurance. Get automatic
            payouts when your flight is delayed—no claims process required.
          </p>
        </div>

        <div className="mb-8 bg-gradient-to-r from-primary-600 dark:from-primary-700 to-primary-800 dark:to-primary-900 rounded-xl p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Ready to protect your flight?</h2>
              <p className="text-primary-100 dark:text-primary-200">
                Purchase a policy in seconds and get instant coverage
              </p>
            </div>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => setShowBuyModal(true)}
            >
              Buy Policy
            </Button>
          </div>
        </div>

        <Tabs items={tabs} defaultTab="overview" className="mb-12" />

        <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-6">Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-gray-200 dark:border-slate-700 rounded-lg p-6 bg-white dark:bg-slate-800">
              <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-2">Basic</h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-4">$15</p>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-slate-300">
                <li>60 min delay threshold</li>
                <li>$3 per minute payout</li>
                <li>Max $300 payout</li>
              </ul>
            </div>
            <div className="border-2 border-primary-600 dark:border-primary-500 rounded-lg p-6 relative bg-white dark:bg-slate-800">
              <span className="absolute top-4 right-4 bg-primary-600 dark:bg-primary-500 text-white text-xs px-2 py-1 rounded">
                Popular
              </span>
              <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-2">Standard</h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-4">$25</p>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-slate-300">
                <li>60 min delay threshold</li>
                <li>$5 per minute payout</li>
                <li>Max $500 payout</li>
              </ul>
            </div>
            <div className="border border-gray-200 dark:border-slate-700 rounded-lg p-6 bg-white dark:bg-slate-800">
              <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-2">Premium</h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-4">$40</p>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-slate-300">
                <li>30 min delay threshold</li>
                <li>$10 per minute payout</li>
                <li>Max $1,000 payout</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-6">Frequently Asked Questions</h2>
          <Accordion items={faqItems} />
        </div>
      </div>

      <Modal
        isOpen={showBuyModal}
        onClose={() => setShowBuyModal(false)}
        title="Purchase Insurance Policy"
      >
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-slate-300">
            Select a flight and coverage level to purchase your policy.
          </p>
          {!isConnected && (
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
              <p className="text-sm text-yellow-800 dark:text-yellow-300">
                Please connect your wallet to purchase a policy.
              </p>
            </div>
          )}
          <div className="flex gap-4">
            <Button
              variant="outline"
              onClick={() => setShowBuyModal(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleBuyPolicy}
              disabled={!isConnected}
              className="flex-1"
            >
              Purchase Policy
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

