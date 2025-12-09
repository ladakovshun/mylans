import type { User, Article, Comment } from './types';

export const users: User[] = [
  { id: 1, nickname: 'AdminUser', email: 'admin@example.com', role: 'admin', avatarUrl: 'https://i.pravatar.cc/150?u=admin' },
  { id: 2, nickname: 'ModUser', email: 'moderator@example.com', role: 'moderator', avatarUrl: 'https://i.pravatar.cc/150?u=moderator' },
  { id: 3, nickname: 'RegularUser', email: 'user@example.com', role: 'user', avatarUrl: 'https://i.pravatar.cc/150?u=user' },
  { id: 4, nickname: 'Lada Kovshun', email: 'lada@example.com', role: 'user', avatarUrl: 'https://i.pravatar.cc/150?u=lada' },
];

export const articles: Article[] = [
  {
    id: 1,
    slug: 'the-future-of-ai',
    title: 'The Future of Artificial Intelligence',
    author: 'Jane Doe',
    publishedDate: '2024-05-20',
    content: `
      <p>Artificial intelligence (AI) is rapidly transforming our world. From healthcare to finance, its impact is undeniable. This article explores the potential future developments in AI and their implications for society.</p>
      <p>One of the most exciting areas of research is in the field of general AI, where machines could possess human-like cognitive abilities. While we are still far from this reality, the progress in machine learning and neural networks is paving the way.</p>
      <p>However, the rise of AI also brings ethical challenges. Issues of bias, privacy, and job displacement need to be addressed to ensure a future where AI benefits all of humanity. As we continue to push the boundaries of technology, a multi-disciplinary approach involving ethicists, policymakers, and scientists is crucial.</p>
    `,
    imageId: 'article-1',
    views: 1520,
  },
  {
    id: 2,
    slug: 'sustainable-living-tips',
    title: '10 Simple Tips for Sustainable Living',
    author: 'John Smith',
    publishedDate: '2024-05-15',
    content: `
      <p>Living sustainably doesn't have to be a radical lifestyle change. Small, consistent efforts can make a big difference for our planet. Here are ten simple tips you can incorporate into your daily routine.</p>
      <p>1. Reduce, Reuse, Recycle: The classic mantra still holds true. Be mindful of your consumption and waste.</p>
      <p>2. Conserve Water: Simple acts like turning off the tap while brushing your teeth can save gallons of water.</p>
      <p>3. Choose Reusable Products: Ditch single-use plastics for reusable alternatives like water bottles, coffee cups, and shopping bags.</p>
      <p>By adopting these habits, we can collectively reduce our environmental footprint and create a healthier planet for future generations.</p>
    `,
    imageId: 'article-2',
    views: 2340,
  },
  {
    id: 3,
    slug: 'the-evolution-of-urban-design',
    title: 'The Evolution of Urban Design',
    author: 'Emily White',
    publishedDate: '2024-05-10',
    content: `
      <p>Cities are constantly evolving, and so is the discipline of urban design. From the grand boulevards of the 19th century to the smart cities of today, the way we shape our urban environments reflects our values and technological capabilities.</p>
      <p>Modern urban design prioritizes walkability, green spaces, and community interaction. The concept of the "15-minute city," where residents can access all their essential needs within a short walk or bike ride, is gaining traction worldwide.</p>
      <p>As we face challenges like climate change and population growth, innovative urban design will be more important than ever in creating resilient, equitable, and livable cities.</p>
    `,
    imageId: 'article-3',
    views: 890,
  },
];

export const comments: Comment[] = [
  { id: 1, articleId: 1, userId: 3, text: "Great article! The ethical considerations are particularly important.", date: "2024-05-21T10:30:00Z", rating: 5, status: 'published' },
  { id: 2, articleId: 1, userId: 2, text: "This is a well-researched piece. It provides a balanced view on the topic.", date: "2024-05-21T11:00:00Z", rating: 4, status: 'published' },
  { id: 3, articleId: 2, userId: 3, text: "I've been trying to live more sustainably, and these tips are really helpful. Thanks for sharing!", date: "2024-05-16T09:00:00Z", rating: 5, status: 'published' },
  { id: 4, articleId: 1, userId: 3, text: "Thinking about how this will affect creative industries.", date: "2024-05-22T14:00:00Z", rating: 3, status: 'draft' },
  { id: 5, articleId: 2, userId: 1, text: "Removed for violating community guidelines.", date: "2024-05-17T12:00:00Z", rating: 1, status: 'spam' },
];
