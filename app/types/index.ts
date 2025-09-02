/**
 * Application type definitions
 */

/**
 * User type
 * Represents a user in the application
 */
export interface User {
  fid: string;
  username: string;
  displayName?: string;
  bio?: string;
  avatarUrl?: string;
  followerCount: number;
  followingCount: number;
  verifications?: string[];
  createdAt: string;
  updatedAt: string;
}

/**
 * Cast type
 * Represents a post in the application
 */
export interface Cast {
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
    replies?: number;
  };
  replyTo?: string;
  embeds?: Embed[];
  mentions?: Mention[];
}

/**
 * Embed type
 * Represents embedded content in a cast
 */
export interface Embed {
  type: 'image' | 'video' | 'link' | 'cast';
  url?: string;
  castId?: string;
  previewImage?: string;
  title?: string;
  description?: string;
}

/**
 * Mention type
 * Represents a user mention in a cast
 */
export interface Mention {
  fid: string;
  username: string;
  index: number;
  length: number;
}

/**
 * Notification type
 * Represents a notification in the application
 */
export interface Notification {
  id: string;
  type: 'like' | 'recast' | 'reply' | 'mention' | 'follow';
  actor: {
    fid: string;
    username: string;
    displayName?: string;
    pfp?: string;
  };
  timestamp: string;
  read: boolean;
  castId?: string;
  castText?: string;
}

/**
 * TrendingTopic type
 * Represents a trending topic in the application
 */
export interface TrendingTopic {
  id: string;
  name: string;
  castCount: number;
}

/**
 * ApiResponse type
 * Generic API response structure
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  meta?: {
    page?: number;
    pageSize?: number;
    totalCount?: number;
    totalPages?: number;
  };
}

