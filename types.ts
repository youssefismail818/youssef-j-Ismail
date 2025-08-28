export interface Comment {
  id: number;
  author: string;
  text: string;
  rating: number; // 1 to 5
  createdAt: string; // ISO date string
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  category: string;
  gumroadLink: string;
  views: number;
  sales: number;
  clicks: number;
  comments: Comment[];
}