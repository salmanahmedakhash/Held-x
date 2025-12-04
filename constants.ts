
import { Post, Story, User, Comment, Sticker } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Salman Ahmed',
  username: 'svai',
  email: 'mrfarsi26@gmail.com',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80',
  coverPhoto: 'https://images.unsplash.com/photo-1557683316-973673baf926?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  isCurrentUser: true,
  isVerified: true,
  badgeType: 'gold' // Premium User
};

export const USERS: User[] = [
  { 
    id: 'u2', 
    name: 'Alana Maesya', 
    username: 'alana_m', 
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80',
    coverPhoto: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    isVerified: true,
    badgeType: 'blue'
  },
  { 
    id: 'u3', 
    name: 'Nacho', 
    username: 'nacho_libre', 
    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80',
    coverPhoto: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    isVerified: false
  },
  { 
    id: 'u4', 
    name: 'Taylor', 
    username: 'taylor_s', 
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80',
    isVerified: true,
    badgeType: 'blue'
  },
  { 
    id: 'u5', 
    name: 'Javier', 
    username: 'javi_art', 
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80',
    isVerified: false
  },
  { 
    id: 'u6', 
    name: 'Rich Harris', 
    username: 'rich_dev', 
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80',
    isVerified: true,
    badgeType: 'gold' // Gold badge
  },
  { 
    id: 'u7', 
    name: 'Galen', 
    username: 'galen_ux', 
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80',
    isVerified: false
  },
];

export const STORIES: Story[] = USERS.map(user => ({
  id: `s_${user.id}`,
  user: user,
  hasUnseen: true,
}));

// MOCK 3D STICKERS
export const STICKERS: Sticker[] = [
  { id: 'st1', name: 'Love', url: 'https://cdn3d.iconscout.com/3d/premium/thumb/heart-3652875-3050901.png' },
  { id: 'st2', name: 'Cool', url: 'https://cdn3d.iconscout.com/3d/premium/thumb/cool-emoji-5763529-4820251.png' },
  { id: 'st3', name: 'Rocket', url: 'https://cdn3d.iconscout.com/3d/premium/thumb/rocket-3243292-2706323.png' },
  { id: 'st4', name: 'Fire', url: 'https://cdn3d.iconscout.com/3d/premium/thumb/fire-3972282-3291417.png' },
  { id: 'st5', name: 'Star', url: 'https://cdn3d.iconscout.com/3d/premium/thumb/star-3652876-3050902.png' },
  { id: 'st6', name: 'Like', url: 'https://cdn3d.iconscout.com/3d/premium/thumb/thumb-up-2872297-2389448.png' },
  { id: 'st7', name: 'Party', url: 'https://cdn3d.iconscout.com/3d/premium/thumb/confetti-ball-5018658-4186596.png' },
  { id: 'st8', name: 'Robot', url: 'https://cdn3d.iconscout.com/3d/premium/thumb/robot-head-2937667-2426365.png' },
];

export const POSTS: Post[] = [
  {
    id: 'p1',
    user: USERS[0],
    type: 'image',
    url: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    caption: 'In 2025, fashion is all about blending sustainability with bold creativity. Expect vibrant colors. 🌿✨ #SustainableFashion #2025Trends',
    likes: 212,
    comments: 20,
    timeAgo: '12 minutes'
  },
  {
    id: 'p2',
    user: USERS[1],
    type: 'video',
    url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    caption: 'Neon nights in Tokyo. The energy here is absolutely unmatched. 🎌 #Cyberpunk #TravelDiaries #Tokyo',
    likes: 845,
    comments: 112,
    timeAgo: '45 minutes'
  },
  {
    id: 'p3',
    user: USERS[2],
    type: 'image',
    url: 'https://images.unsplash.com/photo-1481026469463-66327c86e544?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    caption: 'Minimalist workspace setup. A cluttered desk is a cluttered mind. 🖥️ #SetupWars #Minimalism #WorkFromHome',
    likes: 1204,
    comments: 89,
    timeAgo: '2 hours'
  },
  {
    id: 'p16',
    user: USERS[3],
    type: 'image',
    url: 'https://images.unsplash.com/photo-1628198750831-2f808381d564?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    caption: 'ঢাকার রিক্সা আর্ট মানেই অন্যরকম আবেগ। পৃথিবীর আর কোথাও এমন রঙিন বাহন পাবেন না। ❤️🎨 #Dhaka #RickshawArt #Bangladesh',
    likes: 2100,
    comments: 134,
    timeAgo: '3 hours'
  },
  {
    id: 'p4',
    user: USERS[4],
    type: 'video',
    url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    caption: 'Lazy Sundays are the best Sundays. 🐈 #CatLife #SundayVibes',
    likes: 3500,
    comments: 420,
    timeAgo: '5 hours'
  },
  {
    id: 'p5',
    user: USERS[5],
    type: 'image',
    url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    caption: 'Pizza is always the answer, regardless of the question. 🍕🔥 #Foodie #PizzaLover',
    likes: 56,
    comments: 4,
    timeAgo: '8 hours'
  },
  {
    id: 'p6',
    user: USERS[0],
    type: 'image',
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    caption: 'প্রকৃতির মাঝে হারিয়ে যাওয়া। পাহাড়ের এই সৌন্দর্য অতুলনীয়। 🏔️❤️ #NaturePhotography #Travel #Mountains',
    likes: 892,
    comments: 45,
    timeAgo: '10 hours'
  },
  {
    id: 'p17',
    user: CURRENT_USER,
    type: 'image',
    url: 'https://images.unsplash.com/photo-1589139169477-f273b063d867?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    caption: 'সেন্টমার্টিন দ্বীপের নীল জলরাশি। মন ভালো করার জন্য এর চেয়ে ভালো জায়গা আর নেই। 🌊🏝️ #SaintMartin #Bangladesh #Travel',
    likes: 3400,
    comments: 210,
    timeAgo: '11 hours'
  },
  {
    id: 'p7',
    user: USERS[3],
    type: 'video',
    url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    caption: 'Dreaming in 3D. The future of animation is here. 🎨✨ #Animation #3DArt #Creative',
    likes: 1500,
    comments: 230,
    timeAgo: '12 hours'
  },
  {
    id: 'p8',
    user: USERS[1],
    type: 'image',
    url: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    caption: 'Hiking to the top just for this view. Totally worth it. 🥾🏞️ #Adventure #Hiking #ViewFromTop',
    likes: 670,
    comments: 34,
    timeAgo: '1 day'
  },
  {
    id: 'p18',
    user: USERS[5],
    type: 'image',
    url: 'https://images.unsplash.com/photo-1604547983633-8742b6623d8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    caption: 'শীতের সকালে ধোঁয়া ওঠা ভাপা পিঠা। আহ! এর স্বাদই আলাদা। ❄️🥮 #WinterVibes #BangladeshiFood #Pitha',
    likes: 1800,
    comments: 98,
    timeAgo: '1 day'
  },
  {
    id: 'p9',
    user: USERS[2],
    type: 'image',
    url: 'https://images.unsplash.com/photo-1550005809-91a759055272?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    caption: 'Street style check. Oversized is the new fit. 🕶️👟 #OOTD #Streetwear #Fashion',
    likes: 2300,
    comments: 150,
    timeAgo: '1 day'
  },
  {
    id: 'p10',
    user: USERS[4],
    type: 'image',
    url: 'https://images.unsplash.com/photo-1593642632823-8f78536788c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    caption: 'Here is a quick React hook for managing local storage. 💻🚀\n\n```javascript\nfunction useLocalStorage(key, initialValue) {\n  const [storedValue, setStoredValue] = useState(() => {\n    try {\n      const item = window.localStorage.getItem(key);\n      return item ? JSON.parse(item) : initialValue;\n    } catch (error) {\n      console.log(error);\n      return initialValue;\n    }\n  });\n  return [storedValue, setStoredValue];\n}\n```\n\n#Developer #Coding #ReactJS',
    likes: 410,
    comments: 12,
    timeAgo: '2 days'
  },
  {
    id: 'p11',
    user: USERS[5],
    type: 'video',
    url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1478720568477-152d9b164e63?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    caption: 'Nature is full of surprises. Look at this little guy! 🐰🌿 #WildLife #NatureLovers',
    likes: 5600,
    comments: 890,
    timeAgo: '2 days'
  },
  {
    id: 'p12',
    user: USERS[0],
    type: 'image',
    url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    caption: 'Watch collection growing. Classy & Timeless. ⌚💼 #Watches #Luxury #Style',
    likes: 320,
    comments: 28,
    timeAgo: '3 days'
  },
  {
    id: 'p13',
    user: USERS[3],
    type: 'image',
    url: 'https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    caption: 'আমার প্রিয় বিড়াল ছানা। কতটা কিউট দেখুন! 🐱❤️ #CatLover #PetPhotography',
    likes: 980,
    comments: 67,
    timeAgo: '3 days'
  },
  {
    id: 'p14',
    user: USERS[1],
    type: 'image',
    url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    caption: 'Portrait mode on. Capturing emotions. 📸✨ #Portrait #Photography #Art',
    likes: 1100,
    comments: 95,
    timeAgo: '4 days'
  },
  {
    id: 'p15',
    user: USERS[2],
    type: 'video',
    url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    caption: 'Sci-fi vibes. Effects breakdow coming soon. 🤖🎬 #VFX #Filmmaking #BehindTheScenes',
    likes: 780,
    comments: 40,
    timeAgo: '5 days'
  }
];

export const COMMENTS: Comment[] = [
  {
    id: 'c1',
    user: USERS[1],
    text: 'The colors in this are absolutely unreal! 🔥',
    likes: 45,
    timeAgo: '2m',
    isLiked: false
  },
  {
    id: 'c2',
    user: USERS[2],
    text: 'খুব সুন্দর হয়েছে ছবিটা। চালিয়ে যাও! ❤️',
    likes: 12,
    timeAgo: '15m',
    isLiked: true
  },
   {
    id: 'c3',
    user: USERS[3],
    text: 'Can you share the presets you used for this edit? The grain is perfect.',
    likes: 8,
    timeAgo: '32m',
    isLiked: false
  },
   {
    id: 'c4',
    user: CURRENT_USER,
    text: 'ধন্যবাদ সবাইকে! 😍',
    likes: 2,
    timeAgo: '1h',
    isLiked: false
  },
  {
    id: 'c5',
    user: USERS[4],
    text: 'Amazing shot! 🙌',
    likes: 0,
    timeAgo: '2h',
    isLiked: false
  }
];
