'use client';

import { useState, useEffect } from 'react';
import { useMiniApp } from '@farcaster/miniapp-sdk';
import { Identity } from '@coinbase/onchainkit/identity';

interface UserData {
  bio?: string;
  displayName?: string;
  avatarUrl?: string;
  followerCount?: number;
  followingCount?: number;
}

/**
 * UserProfile Component
 * 
 * Displays the user's Farcaster profile information and allows editing
 * 
 * @returns {JSX.Element} The rendered component
 */
export default function UserProfile() {
  const { identity } = useMiniApp();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<UserData>({});

  // Fetch user data when identity changes
  useEffect(() => {
    if (identity?.fid) {
      fetchUserData(identity.fid);
    }
  }, [identity]);

  // Fetch user data from API
  const fetchUserData = async (fid: string) => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/user?fid=${fid}`);
      
      if (response.ok) {
        const data = await response.json();
        setUserData(data);
      } else {
        // If user doesn't exist yet, create default profile
        setUserData({
          displayName: identity?.username || 'Farcaster User',
          bio: '',
          avatarUrl: '',
          followerCount: 0,
          followingCount: 0
        });
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Save user profile changes
  const saveProfile = async () => {
    if (!identity?.fid) return;
    
    try {
      setIsLoading(true);
      const response = await fetch('/api/user', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fid: identity.fid,
          profile: {
            ...userData,
            ...editData
          }
        }),
      });
      
      if (response.ok) {
        setUserData({
          ...userData,
          ...editData
        });
        setIsEditing(false);
      } else {
        console.error('Failed to save profile');
      }
    } catch (error) {
      console.error('Error saving profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle form input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEditData({
      ...editData,
      [name]: value
    });
  };

  if (!identity) {
    return (
      <div className="text-center p-4 bg-gray-800 rounded-lg">
        <p>Not connected to Farcaster. Use the Farcaster app to connect.</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="text-center p-4 bg-gray-800 rounded-lg">
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md">
      <div className="flex items-center mb-4">
        <Identity address={identity.fid ? `fc:${identity.fid}` : undefined} />
        <div className="ml-4">
          <h2 className="text-xl font-bold">{userData?.displayName || identity.username}</h2>
          <p className="text-gray-400">FID: {identity.fid}</p>
        </div>
      </div>

      {isEditing ? (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Display Name</label>
            <input
              type="text"
              name="displayName"
              value={editData.displayName || userData?.displayName || ''}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Bio</label>
            <textarea
              name="bio"
              value={editData.bio || userData?.bio || ''}
              onChange={handleChange}
              rows={3}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Avatar URL</label>
            <input
              type="text"
              name="avatarUrl"
              value={editData.avatarUrl || userData?.avatarUrl || ''}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white"
            />
          </div>
          <div className="flex space-x-2">
            <button
              onClick={saveProfile}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-md text-white font-medium"
              disabled={isLoading}
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-md text-white font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div>
          {userData?.bio && (
            <p className="text-gray-300 mb-4">{userData.bio}</p>
          )}
          <div className="flex justify-between text-sm text-gray-400 mb-4">
            <span>{userData?.followerCount || 0} followers</span>
            <span>{userData?.followingCount || 0} following</span>
          </div>
          <button
            onClick={() => setIsEditing(true)}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-md text-white font-medium"
          >
            Edit Profile
          </button>
        </div>
      )}
    </div>
  );
}

