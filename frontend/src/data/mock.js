// Mock data for crypto meme app
export const mockMemes = [
  {
    id: 1,
    title: "To the Moon!",
    text: "When you buy the dip and it keeps dipping",
    character: "https://customer-assets.emergentagent.com/job_bf3d1feb-7f8a-4276-ab17-9f95c108993d/artifacts/wiln800q_image.png",
    mood: "confused",
    likes: 1245,
    comments: 89,
    shares: 234,
    created: "2025-01-08T10:30:00Z",
    author: "CryptoKing",
    tags: ["btc", "dip", "hodl"]
  },
  {
    id: 2,
    title: "Diamond Hands",
    text: "Me holding through the crash",
    character: "https://customer-assets.emergentagent.com/job_bf3d1feb-7f8a-4276-ab17-9f95c108993d/artifacts/wiln800q_image.png",
    mood: "determined",
    likes: 2341,
    comments: 156,
    shares: 445,
    created: "2025-01-08T09:15:00Z",
    author: "DiamondHands",
    tags: ["hodl", "diamond", "strong"]
  },
  {
    id: 3,
    title: "Profit Time",
    text: "When your memecoin finally pumps",
    character: "https://customer-assets.emergentagent.com/job_bf3d1feb-7f8a-4276-ab17-9f95c108993d/artifacts/wiln800q_image.png",
    mood: "happy",
    likes: 3456,
    comments: 278,
    shares: 567,
    created: "2025-01-08T08:45:00Z",
    author: "MemeTrader",
    tags: ["pump", "profit", "moon"]
  }
];

export const mockTrendingCoins = [
  {
    symbol: "PEPE",
    name: "Pepe",
    price: "$0.0000187",
    change24h: "+23.45%",
    marketCap: "$7.8B",
    memeScore: 95
  },
  {
    symbol: "DOGE",
    name: "Dogecoin", 
    price: "$0.3421",
    change24h: "+12.67%",
    marketCap: "$49.2B",
    memeScore: 88
  },
  {
    symbol: "SHIB",
    name: "Shiba Inu",
    price: "$0.0000245",
    change24h: "-5.23%",
    marketCap: "$14.5B",
    memeScore: 82
  },
  {
    symbol: "BONK",
    name: "Bonk",
    price: "$0.0000421",
    change24h: "+45.78%",
    marketCap: "$2.8B",
    memeScore: 76
  }
];

export const mockUser = {
  username: "CryptoMemer",
  avatar: "https://customer-assets.emergentagent.com/job_bf3d1feb-7f8a-4276-ab17-9f95c108993d/artifacts/wiln800q_image.png",
  memesCreated: 47,
  totalLikes: 12543,
  followers: 1234,
  following: 567
};

export const mockTemplates = [
  {
    id: 1,
    name: "Confused Face",
    description: "Perfect for market confusion moments",
    character: "https://customer-assets.emergentagent.com/job_bf3d1feb-7f8a-4276-ab17-9f95c108993d/artifacts/wiln800q_image.png",
    mood: "confused",
    uses: 15420
  },
  {
    id: 2,
    name: "Happy Face",
    description: "When the gains hit different", 
    character: "https://customer-assets.emergentagent.com/job_bf3d1feb-7f8a-4276-ab17-9f95c108993d/artifacts/wiln800q_image.png",
    mood: "happy",
    uses: 23567
  },
  {
    id: 3,
    name: "Determined Face",
    description: "Diamond hands energy",
    character: "https://customer-assets.emergentagent.com/job_bf3d1feb-7f8a-4276-ab17-9f95c108993d/artifacts/wiln800q_image.png", 
    mood: "determined",
    uses: 18903
  }
];