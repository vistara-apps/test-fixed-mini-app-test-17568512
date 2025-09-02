'use client';

import { useState, useEffect } from 'react';
import { useMiniApp } from '@farcaster/miniapp-sdk';

interface Cast {
  id: string;
  text: string;
  author: {
    fid: string;
    username: string;
    displayName?: string;
    pfp?: string;
  };
  timestamp: string;
  reactions: {
    likes: number;
    recasts: number;
  };
}

/**
 * CastFeed Component
 * 
 * Displays a feed of Farcaster casts
 * 
 * @returns {JSX.Element} The rendered component
 */
export default function CastFeed() {
  const { identity } = useMiniApp();
  const [casts, setCasts] = useState<Cast[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Sample data for demonstration
  const sampleCasts: Cast[] = [
    {
      id: '1',
      text: 'Just launched my new Base Mini App! Check it out and let me know what you think.',
      author: {
        fid: '1',
        username: 'vitalik',
        displayName: 'Vitalik Buterin',
        pfp: 'https://i.imgur.com/7yEOaCv.png'
      },
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      reactions: {
        likes: 42,
        recasts: 12
      }
    },
    {
      id: '2',
      text: 'Base Mini Apps are the future of web3 social. So excited to see what people build!',
      author: {
        fid: '2',
        username: 'dwr',
        displayName: 'Dan Romero',
        pfp: 'https://i.imgur.com/JUUVt2i.png'
      },
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      reactions: {
        likes: 89,
        recasts: 24
      }
    },
    {
      id: '3',
      text: 'Working on some cool new features for the Farcaster protocol. Stay tuned!',
      author: {
        fid: '3',
        username: 'v',
        displayName: 'Varun Srinivasan',
        pfp: 'https://i.imgur.com/QYy8ND1.png'
      },
      timestamp: new Date(Date.now() - 10800000).toISOString(),
      reactions: {
        likes: 67,
        recasts: 15
      }
    }
  ];

  // Simulate fetching casts
  useEffect(() => {
    const fetchCasts = async () => {
      try {
        setIsLoading(true);
        // In a real app, you would fetch from an API
        // const response = await fetch('/api/casts');
        // const data = await response.json();
        
        // Using sample data for now
        setTimeout(() => {
          setCasts(sampleCasts);
          setIsLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching casts:', error);
        setIsLoading(false);
      }
    };

    fetchCasts();
  }, []);

  // Format timestamp to relative time
  const formatRelativeTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) {
      return `${diffInSeconds}s`;
    } else if (diffInSeconds < 3600) {
      return `${Math.floor(diffInSeconds / 60)}m`;
    } else if (diffInSeconds < 86400) {
      return `${Math.floor(diffInSeconds / 3600)}h`;
    } else {
      return `${Math.floor(diffInSeconds / 86400)}d`;
    }
  };

  if (isLoading) {
    return (
      <div className="w-full max-w-2xl bg-gray-800 rounded-lg p-4">
        <p className="text-center text-gray-400">Loading casts...</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl">
      <h2 className="text-xl font-bold mb-4">Recent Casts</h2>
      <div className="space-y-4">
        {casts.map((cast) => (
          <div key={cast.id} className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-start">
              {cast.author.pfp ? (
                <img 
                  src={cast.author.pfp} 
                  alt={cast.author.username} 
                  className="w-10 h-10 rounded-full mr-3"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-purple-600 mr-3 flex items-center justify-center">
                  <span className="text-white font-bold">{cast.author.username.charAt(0).toUpperCase()}</span>
                </div>
              )}
              <div className="flex-1">
                <div className="flex items-center">
                  <span className="font-bold">{cast.author.displayName || cast.author.username}</span>
                  <span className="text-gray-400 text-sm ml-2">@{cast.author.username}</span>
                  <span className="text-gray-400 text-sm ml-2">· {formatRelativeTime(cast.timestamp)}</span>
                </div>
                <p className="mt-1">{cast.text}</p>
                <div className="flex mt-2 text-gray-400 text-sm">
                  <div className="flex items-center mr-4">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <span>{cast.reactions.likes}</span>
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    <span>{cast.reactions.recasts}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

