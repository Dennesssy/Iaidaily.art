export const imageModels = [
  {
    id: 'sora-2.0',
    name: 'Sora 2.0',
    category: 'Video',
    description: 'Advanced video generation with cinematic quality',
    capabilities: ['text-to-image', 'image-to-image'],
    speed: 'Moderate',
    quality: 'Ultra',
    cost: 'Premium',
    icon: '🎬'
  },
  {
    id: 'dall-e-3',
    name: 'DALL-E 3',
    category: 'Image',
    description: 'Versatile image generation with detailed control',
    capabilities: ['text-to-image', 'image-to-image'],
    speed: 'Fast',
    quality: 'High',
    cost: 'Standard',
    icon: '🎨'
  },
  {
    id: 'midjourney-v6',
    name: 'Midjourney v6',
    category: 'Image',
    description: 'Artistic and stylized image generation',
    capabilities: ['text-to-image'],
    speed: 'Moderate',
    quality: 'Ultra',
    cost: 'Premium',
    icon: '✨'
  },
  {
    id: 'stable-diffusion-xl',
    name: 'Stable Diffusion XL',
    category: 'Image',
    description: 'Open-source, fast, and efficient image generation',
    capabilities: ['text-to-image', 'image-to-image'],
    speed: 'Very Fast',
    quality: 'High',
    cost: 'Free',
    icon: '⚡'
  },
  {
    id: 'control-net',
    name: 'ControlNet',
    category: 'Advanced',
    description: 'Precise image control with spatial guidance',
    capabilities: ['image-to-image'],
    speed: 'Fast',
    quality: 'High',
    cost: 'Free',
    icon: '🎯'
  },
  {
    id: 'clip-guided',
    name: 'CLIP Guided',
    category: 'Advanced',
    description: 'Direct CLIP optimization for precise alignment',
    capabilities: ['text-to-image', 'image-to-image'],
    speed: 'Slow',
    quality: 'Ultra',
    cost: 'Standard',
    icon: '🔬'
  }
];

export const savedPrompts = [
  {
    id: 1,
    name: 'Cyberpunk City',
    prompt: 'A hyper-detailed cyberpunk city at night, neon signs reflecting in rain puddles, flying vehicles, holographic billboards, atmospheric perspective, cinematic lighting, 8k',
    model: 'sora-2.0',
    type: 'text-to-image',
    tags: ['cyberpunk', 'city', 'night'],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    favorite: true
  },
  {
    id: 2,
    name: 'Portrait - Ethereal',
    prompt: 'A beautiful ethereal portrait of a person, soft lighting, dreamy atmosphere, pastel colors, bokeh background, high fashion, detailed face, 8k resolution',
    model: 'dall-e-3',
    type: 'text-to-image',
    tags: ['portrait', 'ethereal', 'fashion'],
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    favorite: true
  },
  {
    id: 3,
    name: 'Product Lighting',
    prompt: 'Professional product photography of a sleek tech gadget, studio lighting, white backdrop, high-key lighting, commercial quality, product shot',
    model: 'stable-diffusion-xl',
    type: 'text-to-image',
    tags: ['product', 'studio', 'commercial'],
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    favorite: false
  },
  {
    id: 4,
    name: 'Style Transfer - Oil',
    prompt: 'Apply oil painting style, impressionist, thick brushstrokes, classical art aesthetic',
    model: 'control-net',
    type: 'image-to-image',
    tags: ['style-transfer', 'art', 'oil-painting'],
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    favorite: false
  },
  {
    id: 5,
    name: 'Architecture - Modern',
    prompt: 'Modern minimalist architecture, white marble, glass and steel, interior design, luxury, bright natural light, architectural visualization, 8k',
    model: 'midjourney-v6',
    type: 'text-to-image',
    tags: ['architecture', 'modern', 'luxury'],
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
    favorite: true
  }
];

export const editingTools = [
  { id: 'crop', name: 'Crop', icon: '✂️' },
  { id: 'adjust', name: 'Adjust', icon: '🎚️' },
  { id: 'filter', name: 'Filter', icon: '🎨' },
  { id: 'enhance', name: 'Enhance', icon: '⚡' },
  { id: 'remove', name: 'Remove', icon: '👻' },
  { id: 'inpaint', name: 'Inpaint', icon: '🖌️' },
  { id: 'upscale', name: 'Upscale', icon: '📈' },
];

export const stylePresets = [
  { name: 'Oil Painting', prompt: 'oil painting style, impressionist, thick brushstrokes' },
  { name: 'Watercolor', prompt: 'watercolor style, soft washes, artistic, delicate' },
  { name: 'Pencil Sketch', prompt: 'pencil sketch style, detailed line work, monochrome' },
  { name: 'Pop Art', prompt: 'pop art style, bold colors, high contrast, vibrant' },
  { name: 'Cyberpunk', prompt: 'cyberpunk aesthetic, neon colors, futuristic, dystopian' },
  { name: 'Vintage Film', prompt: 'vintage film style, faded colors, grain, retro feel' },
];
