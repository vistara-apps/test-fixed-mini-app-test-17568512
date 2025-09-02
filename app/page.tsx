'use client';

import { useState, useEffect } from 'react';
import { useMiniApp } from '@farcaster/miniapp-sdk';
import { Identity } from '@coinbase/onchainkit/identity';
import Navigation from './components/Navigation';
import UserProfile from './components/UserProfile';
import CastFeed from './components/CastFeed';
import CreateCast from './components/CreateCast';
import ExploreSection from './components/ExploreSection';
import { initializeAnalytics, trackPageView } from './utils/analytics';

export default function Home() {
  const { identity } = useMiniApp();
  const [activeTab, setActiveTab] = useState('feed');

  // Initialize analytics when the app loads
  useEffect(() => {
    initializeAnalytics(identity?.fid);
  }, [identity]);

  // Track page view when tab changes
  useEffect(() => {
    if (activeTab) {
      trackPageView(activeTab);
    }
  }, [activeTab]);

  // Handle tab change
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-4 md:p-8 bg-gray-900 text-white">
      <div className="w-full max-w-4xl">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">Test Fixed Mini App</h1>
          <p className="text-gray-400">A Base Mini App with Farcaster Integration</p>
          
          {/* User Identity Display */}
          {identity ? (
            <div className="mt-4 inline-flex items-center bg-gray-800 px-4 py-2 rounded-full">
              <Identity address={identity.fid ? `fc:${identity.fid}` : undefined} />
              <span className="ml-2 text-sm text-gray-400">@{identity.username}</span>
            </div>
          ) : (
            <div className="mt-4 bg-gray-800 px-4 py-2 rounded-full inline-block">
              <p className="text-sm">Not connected to Farcaster</p>
            </div>
          )}
        </header>

        {/* Navigation */}
        <Navigation onTabChange={handleTabChange} activeTab={activeTab} />

        {/* Main Content */}
        <div className="w-full">
          {activeTab === 'feed' && (
            <div className="space-y-6">
              {identity && <CreateCast />}
              <CastFeed />
            </div>
          )}

          {activeTab === 'profile' && identity && (
            <UserProfile />
          )}

          {activeTab === 'explore' && (
            <ExploreSection />
          )}

          {/* Show login prompt if not connected and not on feed */}
          {!identity && activeTab !== 'feed' && (
            <div className="text-center p-8 bg-gray-800 rounded-lg">
              <p className="mb-4">You need to connect with Farcaster to access this feature.</p>
              <p className="text-sm text-gray-400">Use the Farcaster app to connect.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

