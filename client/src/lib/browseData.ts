export const browseFeed = [
  {
    id: 1,
    type: 'post',
    user: { name: 'Design Studio', handle: '@designstudio_nyc', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800' },
    content: 'https://images.unsplash.com/photo-1635504494209-f996880690b6?w=800&auto=format&fit=crop&q=60',
    caption: 'The future of design is collaborative. Just finished this cyberpunk series exploring how AI and humans create together.',
    likes: '45.2k',
    comments: 1200,
    shares: 890,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    tags: ['design', 'ai', 'cyberpunk'],
    category: 'Design',
    engagement: 'high'
  },
  {
    id: 2,
    type: 'news',
    headline: 'AI Image Generation Reaches New Heights',
    source: 'Tech News Daily',
    image: 'https://images.unsplash.com/photo-1579783902614-e3fb5141b0cb?w=800&auto=format&fit=crop&q=60',
    description: 'Latest models demonstrate unprecedented accuracy in photorealistic image generation with fine-grained control.',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    category: 'Technology',
    engagement: 'medium'
  },
  {
    id: 3,
    type: 'post',
    user: { name: 'Creative Labs', handle: '@creativelabs_io', avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=800' },
    content: 'https://images.unsplash.com/photo-1611339555312-e607c90352fd?w=800&auto=format&fit=crop&q=60',
    caption: 'Abstract liquid art series 🌊✨ Exploring the intersection of chaos and order through generative algorithms.',
    likes: '32.8k',
    comments: 892,
    shares: 567,
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
    tags: ['art', 'abstract', 'generative'],
    category: 'Art',
    engagement: 'high'
  },
  {
    id: 4,
    type: 'rss',
    title: 'The State of Creative AI in 2025',
    source: 'Creative Tech Weekly',
    summary: 'A comprehensive overview of how AI is transforming creative industries from design to music production.',
    link: '#',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
    category: 'Industry',
    engagement: 'medium'
  },
  {
    id: 5,
    type: 'post',
    user: { name: 'Alex Chen', handle: '@alexchen_creative', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=800' },
    content: 'https://images.unsplash.com/photo-1579783902614-e3fb5141b0cb?w=800&auto=format&fit=crop&q=60',
    caption: 'Video tutorial: How I create with Sora 2.0. Full breakdown of my workflow from concept to final render.',
    likes: '18.5k',
    comments: 445,
    shares: 234,
    timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000),
    tags: ['tutorial', 'sora', 'video'],
    isVideo: true,
    category: 'Tutorial',
    engagement: 'medium'
  },
  {
    id: 6,
    type: 'news',
    headline: 'Designer Community Embraces AI Tools',
    source: 'Design Observer',
    image: 'https://images.unsplash.com/photo-1635504494209-f996880690b6?w=800&auto=format&fit=crop&q=60',
    description: 'Survey shows 78% of professional designers now use AI in their workflow, up from 42% last year.',
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
    category: 'Industry',
    engagement: 'medium'
  },
  {
    id: 7,
    type: 'post',
    user: { name: 'Sarah Miller', handle: '@sarahmiller_art', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d634956?w=800' },
    content: 'https://images.unsplash.com/photo-1611339555312-e607c90352fd?w=800&auto=format&fit=crop&q=60',
    caption: 'My latest series challenges the boundaries between AI-generated and traditionally created art. Which is which? 🎨',
    likes: '52.1k',
    comments: 1856,
    shares: 1023,
    timestamp: new Date(Date.now() - 14 * 60 * 60 * 1000),
    tags: ['art', 'ai', 'philosophy'],
    category: 'Art',
    engagement: 'high'
  },
  {
    id: 8,
    type: 'rss',
    title: 'Prompt Engineering Best Practices',
    source: 'AI Insider',
    summary: 'Expert tips for writing effective prompts that yield consistent, high-quality results from generative AI models.',
    link: '#',
    timestamp: new Date(Date.now() - 16 * 60 * 60 * 1000),
    category: 'Guide',
    engagement: 'high'
  },
  {
    id: 9,
    type: 'post',
    user: { name: 'Tech Visuals', handle: '@techvisuals_studio', avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=800' },
    content: 'https://images.unsplash.com/photo-1635504494209-f996880690b6?w=800&auto=format&fit=crop&q=60',
    caption: 'Architectural visualization using next-gen AI tools. This is what buildings might look like in 2030.',
    likes: '28.9k',
    comments: 678,
    shares: 456,
    timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000),
    tags: ['architecture', 'visualization', 'future'],
    category: 'Architecture',
    engagement: 'medium'
  }
];

export const userInterests = [
  'Design',
  'AI & Technology',
  'Art & Photography',
  'Animation',
  'Motion Design',
  'Product Design',
  'User Experience',
  'Digital Art',
  'Illustration',
  'Web Design'
];

export const categories = [
  { id: 'all', label: 'All Content', icon: '🌐' },
  { id: 'design', label: 'Design', icon: '🎨' },
  { id: 'technology', label: 'Technology', icon: '⚙️' },
  { id: 'art', label: 'Art', icon: '🖼️' },
  { id: 'tutorial', label: 'Tutorials', icon: '📚' },
  { id: 'industry', label: 'Industry News', icon: '📰' },
  { id: 'trending', label: 'Trending', icon: '🔥' }
];

export const newsFeeds = [
  {
    id: 1,
    name: 'Design News',
    icon: '🎨',
    sources: ['Design Observer', 'AIGA Eye on Design', 'Design Systems News'],
    active: true
  },
  {
    id: 2,
    name: 'AI & Tech',
    icon: '🤖',
    sources: ['OpenAI Blog', 'Hugging Face Updates', 'ArXiv Computer Vision'],
    active: true
  },
  {
    id: 3,
    name: 'Creative Industry',
    icon: '🎬',
    sources: ['Creative Bloq', 'The Verge Design', 'Motionography'],
    active: true
  }
];
