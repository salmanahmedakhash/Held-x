
export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  email?: string;
  coverPhoto?: string;
  isCurrentUser?: boolean;
  isVerified?: boolean;
  badgeType?: 'blue' | 'gold'; // 'blue' = Standard, 'gold' = Premium/Official
}

export interface Post {
  id: string;
  user: User;
  type: 'image' | 'video';
  url: string; // Image URL or Video URL
  thumbnail?: string; // For video poster
  caption: string;
  likes: number;
  comments: number;
  timeAgo: string;
  visibility?: 'public' | 'followers' | 'premium'; // Added visibility field
  previewDuration?: number; // Duration in seconds for free preview before locking
}

export interface Story {
  id: string;
  user: User;
  hasUnseen: boolean;
}

export interface Comment {
  id: string;
  user: User;
  text?: string;
  stickerUrl?: string; // Support for 3D stickers
  likes: number;
  timeAgo: string;
  isLiked?: boolean;
}

export interface Sticker {
  id: string;
  url: string;
  name: string;
}
