export const businessInquiries = [
  {
    id: 1,
    user: { name: 'Alex Chen', handle: '@alexchen_design', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=800' },
    message: 'Hi! Love your work. Are you open for collaborations?',
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    status: 'unread',
    type: 'inquiry',
    tag: 'collaboration'
  },
  {
    id: 2,
    user: { name: 'Creative Studios', handle: '@creativestudios_ny', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800' },
    message: 'We\'d like to feature your work in our magazine. DM for details.',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    status: 'read',
    type: 'opportunity',
    tag: 'feature'
  },
  {
    id: 3,
    user: { name: 'Sarah Miller', handle: '@sarahmiller_pr', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d634956?w=800' },
    message: 'Quick question about your process - what software do you use?',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    status: 'read',
    type: 'question',
    tag: 'process'
  },
  {
    id: 4,
    user: { name: 'Brand Labs Inc', handle: '@brandlabs', avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=800' },
    message: 'Interested in exclusive licensing rights for commercial use.',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    status: 'unread',
    type: 'offer',
    tag: 'licensing'
  }
];

export const scheduledPosts = [
  {
    id: 1,
    content: 'Just finished a new cyberpunk series. Excited to share these with you all! 🌃✨',
    image: 'https://images.unsplash.com/photo-1635504494209-f996880690b6?w=400',
    scheduledTime: new Date(Date.now() + 2 * 60 * 60 * 1000),
    status: 'scheduled',
    model: 'Sora 2.0',
    tags: ['cyberpunk', 'ai-generated', 'art']
  },
  {
    id: 2,
    content: 'Behind the scenes: How I create with AI. Full process breakdown in next post!',
    image: 'https://images.unsplash.com/photo-1611339555312-e607c90352fd?w=400',
    scheduledTime: new Date(Date.now() + 24 * 60 * 60 * 1000),
    status: 'scheduled',
    model: 'DALL-E 3',
    tags: ['process', 'tutorial', 'ai']
  },
  {
    id: 3,
    content: 'Weekly inspiration: Exploring new aesthetic directions 🎨',
    image: 'https://images.unsplash.com/photo-1579783902614-e3fb5141b0cb?w=400',
    scheduledTime: new Date(Date.now() + 48 * 60 * 60 * 1000),
    status: 'scheduled',
    model: 'Midjourney v6',
    tags: ['inspiration', 'aesthetic', 'weekly']
  }
];

export const agents = [
  {
    id: 1,
    name: 'Content Curator',
    description: 'Automatically curates and schedules content based on performance metrics',
    status: 'active',
    instructions: 'Look for high-engagement content patterns, prioritize posts that generate 50%+ engagement above average',
    lastRun: new Date(Date.now() - 2 * 60 * 60 * 1000),
    autoReply: true,
    prompt: 'You are a helpful content curator. Analyze recent posts and suggest optimal posting times.'
  },
  {
    id: 2,
    name: 'Community Manager',
    description: 'Responds to comments and inquiries with thoughtful, on-brand replies',
    status: 'active',
    instructions: 'Respond within 2 hours, maintain brand voice, escalate complex issues',
    lastRun: new Date(Date.now() - 30 * 60 * 1000),
    autoReply: true,
    prompt: 'You are a brand ambassador. Keep responses warm, helpful, and on-brand.'
  },
  {
    id: 3,
    name: 'Caption Generator',
    description: 'Creates engaging captions with optimal hashtags for new content',
    status: 'active',
    instructions: 'Use 8-12 relevant hashtags, create captions under 2000 chars, include CTA',
    lastRun: new Date(Date.now() - 1 * 60 * 60 * 1000),
    autoReply: false,
    prompt: 'Generate engaging social media captions that drive engagement.'
  },
  {
    id: 4,
    name: 'Trend Analyst',
    description: 'Monitors trending topics and alerts for relevant opportunities',
    status: 'paused',
    instructions: 'Check trends hourly, alert on relevant tags with 1M+ posts',
    lastRun: new Date(Date.now() - 24 * 60 * 60 * 1000),
    autoReply: false,
    prompt: 'Analyze trending content and identify opportunities for our brand.'
  }
];

export const promptTemplates = [
  {
    id: 1,
    title: 'Engagement Booster',
    category: 'General',
    template: 'Create a caption that starts with a question, includes a hook, and ends with a clear CTA. Use this tone: {tone}. Topic: {topic}',
    variables: ['tone', 'topic'],
    example: 'What\'s your favorite aesthetic? 👀 I just discovered this amazing cyberpunk collection and I\'m obsessed...',
    popularity: 1200
  },
  {
    id: 2,
    title: 'Story Narrative',
    category: 'Brand',
    template: 'Tell a micro-story about {subject} in 3 sentences. Make it relatable and inspiring. Include an emoji-based reaction at the end.',
    variables: ['subject'],
    example: 'Started this morning feeling uninspired... then I played with some new tools and magic happened 🪄✨',
    popularity: 850
  },
  {
    id: 3,
    title: 'Educational Post',
    category: 'Educational',
    template: 'Explain {topic} in simple terms (3-4 sentences). Start with a bold claim, provide a tip, and ask a discussion question.',
    variables: ['topic'],
    example: 'AI doesn\'t replace creativity—it amplifies it. Here\'s how I use it in my workflow...',
    popularity: 950
  },
  {
    id: 4,
    title: 'Promo Launch',
    category: 'Promotion',
    template: 'Announce {product/service}. Create urgency with {deadline}. Include benefit and link. Keep it under 280 chars.',
    variables: ['product/service', 'deadline'],
    example: '🚀 Studio 2.0 is live for 48 hours only! Get lifetime access before midnight. Link in bio 🎁',
    popularity: 670
  }
];

export const businessStats = {
  totalFollowers: '2.3M',
  engagement: '12.5%',
  postsThisMonth: 28,
  avgEngagement: '8.2%',
  topPost: { title: 'Cyberpunk Dreams', likes: '125k', comments: '3.2k' },
  reachThisWeek: '450k',
  agentsActive: 3,
  replySent: 47,
  replyAvgTime: '23 min'
};
