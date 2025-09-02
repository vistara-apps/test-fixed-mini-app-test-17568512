'use client';

import { useState, useEffect } from 'react';

interface TrendingTopic {
  id: string;
  name: string;
  castCount: number;
}

interface SuggestedUser {
  fid: string;
  username: string;
  displayName?: string;
  pfp?: string;
  followerCount: number;
}

/**
 * ExploreSection Component
 * 
 * Displays trending topics and suggested users to follow
 * 
 * @returns {JSX.Element} The rendered component
 */
export default function ExploreSection() {
  const [trendingTopics, setTrendingTopics] = useState<TrendingTopic[]>([]);
  const [suggestedUsers, setSuggestedUsers] = useState<SuggestedUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Sample data for demonstration
  const sampleTrendingTopics: TrendingTopic[] = [
    { id: '1', name: 'Base', castCount: 1243 },
    { id: '2', name: 'Ethereum', castCount: 982 },
    { id: '3', name: 'MiniApps', castCount: 756 },
    { id: '4', name: 'Web3Social', castCount: 621 },
    { id: '5', name: 'Farcaster', castCount: 543 }
  ];

  const sampleSuggestedUsers: SuggestedUser[] = [
    {
      fid: '4',
      username: 'jessepollak',
      displayName: 'Jesse Pollak',
      pfp: 'https://i.imgur.com/QYy8ND1.png',
      followerCount: 12500
    },
    {
      fid: '5',
      username: 'balajis',
      displayName: 'Balaji Srinivasan',
      pfp: 'https://i.imgur.com/JUUVt2i.png',
      followerCount: 45200
    },
    {
      fid: '6',
      username: 'naval',
      displayName: 'Naval Ravikant',
      pfp: 'https://i.imgur.com/7yEOaCv.png',
      followerCount: 67800
    }
  ];

  // Simulate fetching data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        // In a real app, you would fetch from an API
        // const topicsResponse = await fetch('/api/trending-topics');
        // const usersResponse = await fetch('/api/suggested-users');
        
        // Using sample data for now
        setTimeout(() => {
          setTrendingTopics(sampleTrendingTopics);
          setSuggestedUsers(sampleSuggestedUsers);
          setIsLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching explore data:', error);
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Format follower count
  const formatFollowerCount = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  if (isLoading) {
    return (
      <div className="w-full max-w-2xl bg-gray-800 rounded-lg p-4">
        <p className="text-center text-gray-400">Loading explore data...</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Trending Topics */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h2 className="text-xl font-bold mb-4">Trending Topics</h2>
          <ul className="space-y-3">
            {trendingTopics.map((topic) => (
              <li key={topic.id} className="flex justify-between items-center">
                <div>
                  <span className="text-purple-500">#</span>
                  <span className="ml-1">{topic.name}</span>
                </div>
                <span className="text-sm text-gray-400">{topic.castCount} casts</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Suggested Users */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h2 className="text-xl font-bold mb-4">Who to Follow</h2>
          <ul className="space-y-4">
            {suggestedUsers.map((user) => (
              <li key={user.fid} className="flex items-center">
                {user.pfp ? (
                  <img 
                    src={user.pfp} 
                    alt={user.username} 
                    className="w-10 h-10 rounded-full mr-3"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-purple-600 mr-3 flex items-center justify-center">
                    <span className="text-white font-bold">{user.username.charAt(0).toUpperCase()}</span>
                  </div>
                )}
                <div className="flex-1">
                  <div className="font-bold">{user.displayName || user.username}</div>
                  <div className="text-sm text-gray-400">
                    @{user.username} · {formatFollowerCount(user.followerCount)} followers
                  </div>
                </div>
                <button className="px-3 py-1 bg-purple-600 hover:bg-purple-700 rounded-full text-white text-sm">
                  Follow
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

