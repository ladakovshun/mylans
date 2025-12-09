export type Role = 'admin' | 'moderator' | 'user' | 'guest';

export interface User {
  id: number;
  nickname: string;
  email: string;
  role: Role;
  avatarUrl: string;
}

export interface Comment {
  id: number;
  text: string;
  date: string;
  status: 'published' | 'draft' | 'spam';
  rating: number;
  articleId: number;
  userId: number;
}

export interface Article {
  id: number;
  slug: string;
  title: string;
  author: string;
  publishedDate: string;
  content: string;
  imageId: string;
  views: number;
}
