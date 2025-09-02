'use client';

import { useState } from 'react';
import { useMiniApp } from '@farcaster/miniapp-sdk';

interface NavigationProps {
  onTabChange: (tab: string) => void;
  activeTab: string;
}

/**
 * Navigation Component
 * 
 * Provides navigation tabs for the application
 * 
 * @param {NavigationProps} props - Component props
 * @returns {JSX.Element} The rendered component
 */
export default function Navigation({ onTabChange, activeTab }: NavigationProps) {
  const { identity } = useMiniApp();
  
  const tabs = [
    { id: 'feed', label: 'Feed' },
    { id: 'profile', label: 'Profile' },
    { id: 'explore', label: 'Explore' },
  ];
  
  return (
    <nav className="w-full max-w-2xl mb-6">
      <div className="flex border-b border-gray-700">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`px-4 py-2 font-medium ${
              activeTab === tab.id
                ? 'text-purple-500 border-b-2 border-purple-500'
                : 'text-gray-400 hover:text-white'
            }`}
            disabled={!identity && tab.id !== 'feed'}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

