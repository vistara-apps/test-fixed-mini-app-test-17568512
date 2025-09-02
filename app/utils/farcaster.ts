/**
 * Farcaster API utilities
 * 
 * This module provides functions for interacting with the Farcaster API
 */

/**
 * FarcasterUser interface
 * Represents a Farcaster user
 */
export interface FarcasterUser {
  fid: string;
  username: string;
  displayName?: string;
  bio?: string;
  pfpUrl?: string;
  followerCount: number;
  followingCount: number;
  verifications?: string[];
}

/**
 * Cast interface
 * Represents a Farcaster cast (post)
 */
export interface Cast {
  hash: string;
  threadHash?: string;
  parentHash?: string;
  author: {
    fid: string;
    username: string;
    displayName?: string;
    pfpUrl?: string;
  };
  text: string;
  timestamp: number;
  embeds?: {
    url?: string;
    castId?: {
      fid: string;
      hash: string;
    };
  }[];
  reactions: {
    likes: number;
    recasts: number;
    replies: number;
  };
  mentions?: {
    fid: string;
    username: string;
  }[];
}

/**
 * Fetch a user's profile from Farcaster
 * 
 * @param {string} fid - The Farcaster ID of the user
 * @returns {Promise<FarcasterUser>} The user's profile data
 */
export async function fetchUserProfile(fid: string): Promise<FarcasterUser> {
  try {
    // In a real implementation, this would make an API call to Farcaster
    // For now, we'll return mock data
    return {
      fid,
      username: 'user' + fid,
      displayName: 'User ' + fid,
      bio: 'This is a mock user profile for demonstration purposes.',
      pfpUrl: 'https://i.imgur.com/QYy8ND1.png',
      followerCount: Math.floor(Math.random() * 1000),
      followingCount: Math.floor(Math.random() * 500),
      verifications: ['ethereum:0x1234...']
    };
  } catch (error) {
    console.error('Error fetching user profile:', error);
    throw new Error('Failed to fetch user profile');
  }
}

/**
 * Fetch casts from a user's feed
 * 
 * @param {string} fid - The Farcaster ID of the user
 * @param {number} limit - Maximum number of casts to fetch
 * @returns {Promise<Cast[]>} Array of casts
 */
export async function fetchUserFeed(fid: string, limit: number = 20): Promise<Cast[]> {
  try {
    // In a real implementation, this would make an API call to Farcaster
    // For now, we'll return mock data
    const mockCasts: Cast[] = [];
    
    for (let i = 0; i < limit; i++) {
      mockCasts.push({
        hash: `hash${i}`,
        author: {
          fid: (Math.floor(Math.random() * 100) + 1).toString(),
          username: `user${Math.floor(Math.random() * 100) + 1}`,
          displayName: `User ${Math.floor(Math.random() * 100) + 1}`,
          pfpUrl: 'https://i.imgur.com/QYy8ND1.png',
        },
        text: `This is a mock cast #${i} for demonstration purposes.`,
        timestamp: Date.now() - Math.floor(Math.random() * 86400000),
        reactions: {
          likes: Math.floor(Math.random() * 100),
          recasts: Math.floor(Math.random() * 20),
          replies: Math.floor(Math.random() * 10),
        },
      });
    }
    
    return mockCasts.sort((a, b) => b.timestamp - a.timestamp);
  } catch (error) {
    console.error('Error fetching user feed:', error);
    throw new Error('Failed to fetch user feed');
  }
}

/**
 * Post a new cast
 * 
 * @param {string} fid - The Farcaster ID of the user
 * @param {string} text - The text content of the cast
 * @param {string} [parentHash] - Optional parent cast hash for replies
 * @returns {Promise<{ success: boolean, hash?: string }>} Result of the operation
 */
export async function postCast(
  fid: string,
  text: string,
  parentHash?: string
): Promise<{ success: boolean; hash?: string }> {
  try {
    // In a real implementation, this would make an API call to Farcaster
    // For now, we'll simulate a successful post
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      success: true,
      hash: 'mock' + Math.random().toString(36).substring(2, 15),
    };
  } catch (error) {
    console.error('Error posting cast:', error);
    throw new Error('Failed to post cast');
  }
}

/**
 * Follow a user on Farcaster
 * 
 * @param {string} followerFid - The Farcaster ID of the follower
 * @param {string} targetFid - The Farcaster ID of the user to follow
 * @returns {Promise<{ success: boolean }>} Result of the operation
 */
export async function followUser(
  followerFid: string,
  targetFid: string
): Promise<{ success: boolean }> {
  try {
    // In a real implementation, this would make an API call to Farcaster
    // For now, we'll simulate a successful follow
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return { success: true };
  } catch (error) {
    console.error('Error following user:', error);
    throw new Error('Failed to follow user');
  }
}

/**
 * React to a cast (like, recast)
 * 
 * @param {string} fid - The Farcaster ID of the user
 * @param {string} castHash - The hash of the cast to react to
 * @param {string} reactionType - The type of reaction ('like' or 'recast')
 * @returns {Promise<{ success: boolean }>} Result of the operation
 */
export async function reactToCast(
  fid: string,
  castHash: string,
  reactionType: 'like' | 'recast'
): Promise<{ success: boolean }> {
  try {
    // In a real implementation, this would make an API call to Farcaster
    // For now, we'll simulate a successful reaction
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return { success: true };
  } catch (error) {
    console.error(`Error ${reactionType}ing cast:`, error);
    throw new Error(`Failed to ${reactionType} cast`);
  }
}

