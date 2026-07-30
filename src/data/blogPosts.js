import blogSuperfoods from '../assets/images/blog-superfoods.jpg';
import blogStress from '../assets/images/blog-stress.jpg';
import blogAi from '../assets/images/blog-ai.jpg';

export const blogPostsData = [
  {
    id: 1,
    category: 'Nutrition',
    date: 'May 15, 2024',
    readTime: '5 min read',
    title: 'Top 10 Superfoods for a Healthy Heart',
    excerpt: 'Discover the essential nutrients that can significantly lower your risk of cardiovascular diseases...',
    imageUrl: blogSuperfoods,
    altText: 'Healthy fresh ingredients layout'
  },
  {
    id: 2,
    category: 'Wellness',
    date: 'May 12, 2024',
    readTime: '4 min read',
    title: 'Managing Stress in the Digital Age',
    excerpt: 'Practical techniques to improve mental clarity and reduce anxiety in a hyper-connected world...',
    imageUrl: blogStress,
    altText: 'Person practicing yoga in sunlit studio'
  },
  {
    id: 3,
    category: 'Technology',
    date: 'May 10, 2024',
    readTime: '7 min read',
    title: 'AI in Diagnostics: What You Need to Know',
    excerpt: 'How artificial intelligence is helping our doctors detect potential health issues earlier than ever before...',
    imageUrl: blogAi,
    altText: 'Laboratory microscope and digital tablet'
  }
];
