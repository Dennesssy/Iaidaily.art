import catImage from '@assets/generated_images/a_cinematic_cat_wearing_futuristic_glasses.png';
import streetImage from '@assets/generated_images/cyberpunk_street_food_vendor.png';
import liquidImage from '@assets/generated_images/abstract_liquid_art.png';
import archImage from '@assets/generated_images/futuristic_architecture.png';

export const currentUser = {
  name: "Neal Post",
  handle: "@neal_post",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
};

export const stories = [
  { id: 1, name: "Live", avatar: catImage, isLive: true },
  { id: 2, name: "John Doe", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", hasStory: true },
  { id: 3, name: "Sarah K.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", hasStory: true },
  { id: 4, name: "Mike R.", avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", hasStory: true },
  { id: 5, name: "Jessica", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", hasStory: true },
  { id: 6, name: "Alex M.", avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", hasStory: true },
  { id: 7, name: "DesignHub", avatar: liquidImage, hasStory: true },
];

export const posts = [
  {
    id: 1,
    user: {
      name: "CyberCat",
      handle: "@neon_kitty",
      avatar: catImage,
    },
    content: catImage,
    caption: "Testing out the new Sora integration for my avatar. The fur rendering is insane! 🐱🕶️ #AI #Sora #Cyberpunk",
    likes: "12.5k",
    comments: 342,
    type: "video",
    location: "Neo Tokyo, JP"
  },
  {
    id: 2,
    user: {
      name: "ArchDaily",
      handle: "@arch_daily",
      avatar: archImage,
    },
    content: archImage,
    caption: "Organic forms meeting brutalist structures. A vision of 2050. 🏙️✨ #Architecture #Future #Design",
    likes: "8.2k",
    comments: 156,
    type: "image",
    location: "Copenhagen, DK"
  },
  {
    id: 3,
    user: {
      name: "NightMarket",
      handle: "@night_cravings",
      avatar: streetImage,
    },
    content: streetImage,
    caption: "Midnight noodles in Sector 7. The atmosphere here is unmatched. 🍜🌧️ #Cyberpunk #Foodie #NightLife",
    likes: "24k",
    comments: 890,
    type: "image",
    location: "Sector 7, Kowloon"
  },
  {
    id: 4,
    user: {
      name: "FluidMotion",
      handle: "@fluid_art",
      avatar: liquidImage,
    },
    content: liquidImage,
    caption: "Daily motion study. simulating viscosity and light refraction. 💧🎨 #3D #MotionDesign #Art",
    likes: "5.6k",
    comments: 89,
    type: "video",
    location: "Digital Studio"
  }
];

export const activities = [
  { id: 1, user: "John Doe", action: "liked your post", time: "2m ago", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
  { id: 2, user: "Sarah K.", action: "commented: 'Amazing!'", time: "15m ago", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
  { id: 3, user: "Mike R.", action: "started following you", time: "1h ago", avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
];
