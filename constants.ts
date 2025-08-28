import type { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'The Whispering Woods',
    description: 'A magical story about a young fox who discovers a secret world hidden deep in the forest. Perfect for bedtime reading.',
    price: 12.99,
    imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1287&q=80',
    category: 'stories_novels',
    gumroadLink: 'https://gumroad.com',
    views: 152,
    clicks: 34,
    sales: 5,
    comments: [
      { id: 1, author: 'Emily', text: 'My kids absolutely loved this story!', rating: 5, createdAt: '2023-10-26T10:00:00Z' },
      { id: 2, author: 'David', text: 'A wonderful and heartwarming tale.', rating: 4, createdAt: '2023-10-25T14:30:00Z' },
    ]
  },
  {
    id: 2,
    name: 'Jungle Adventure Coloring Book',
    description: 'Explore the wild with this fun-filled coloring book. Features 30 pages of animals, from lions to monkeys.',
    price: 7.50,
    imageUrl: 'https://images.unsplash.com/photo-1609104874323-23a9925a7a42?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1336&q=80',
    category: 'kids_coloring',
    gumroadLink: 'https://gumroad.com',
    views: 210,
    clicks: 55,
    sales: 12,
    comments: [
        { id: 3, author: 'Sarah', text: 'Kept my little one busy for hours!', rating: 5, createdAt: '2023-10-24T11:00:00Z' },
    ]
  },
  {
    id: 3,
    name: 'The Star That Couldn\'t Shine',
    description: 'A touching novel about a little star finding its own way to light up the night sky. A story about self-acceptance.',
    price: 9.99,
    category: 'stories_novels',
    gumroadLink: 'https://gumroad.com',
    views: 88,
    clicks: 12,
    sales: 2,
    comments: []
  }
];