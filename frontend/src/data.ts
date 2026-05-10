export type Store = 'Rozetka' | 'Comfy' | 'OLX';
export type Category = 'Smartphones' | 'Laptops' | 'Home Appliances';

export interface Product {
  id: string;
  title: string;
  priceUSDT: number;
  priceUAH: number;
  image: string;
  images: string[];
  store: Store;
  rating: number;
  reviews: number;
  category: Category;
  isGaming: boolean;
  highBattery: boolean;
  bestValue: boolean;
  description: string;
  specs: Record<string, string>;
  aiSummary: {
    pros: string[];
    cons: string[];
    verdict: string;
  };
}

export const STORE_COLORS: Record<Store, string> = {
  Rozetka: 'bg-green-600',
  Comfy: 'bg-orange-500',
  OLX: 'bg-blue-500'
};

export const MOCK_PRODUCTS: Product[] = [
  { 
    id: '1', title: 'ASUS ROG Strix G16 Gaming Laptop RTX 4070', priceUSDT: 1450, priceUAH: 55825, 
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800', 
    images: ['https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800', 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800'],
    store: 'OLX', rating: 4.8, reviews: 267, category: 'Laptops', isGaming: true, highBattery: false, bestValue: true,
    description: "High-performance gaming laptop with Intel Core i9 and NVIDIA RTX 4070. Features a 240Hz display and advanced cooling system for intense gaming sessions.",
    specs: { "Processor": "Intel Core i9-13980HX", "GPU": "NVIDIA GeForce RTX 4070 8GB", "RAM": "32GB DDR5", "Storage": "1TB NVMe SSD", "Display": "16-inch QHD 240Hz", "Weight": "2.5 kg" },
    aiSummary: { pros: ["Exceptional performance", "Premium build quality"], cons: ["Premium pricing", "Heavy"], verdict: "Perfect choice for professionals and gamers." }
  },
  { 
    id: '2', title: 'Lenovo Legion Pro 5 Gaming Laptop RTX 4060', priceUSDT: 1350, priceUAH: 51975, 
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800', 
    images: ['https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800', 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800'],
    store: 'OLX', rating: 4.7, reviews: 234, category: 'Laptops', isGaming: true, highBattery: false, bestValue: true,
    description: "Solid mid-range gaming machine with excellent cooling and a vibrant display.",
    specs: { "Processor": "AMD Ryzen 7 7745HX", "GPU": "NVIDIA RTX 4060", "RAM": "16GB DDR5", "Storage": "1TB SSD" },
    aiSummary: { pros: ["Great value", "Good cooling"], cons: ["Heavy battery drain"], verdict: "Best bang for the buck for 1080p/1440p gaming." }
  },
  { 
    id: '3', title: 'Dell XPS 15 Intel i9 32GB RAM RTX 4060', priceUSDT: 2100, priceUAH: 80850, 
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800', 
    images: ['https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800'],
    store: 'Rozetka', rating: 4.9, reviews: 301, category: 'Laptops', isGaming: false, highBattery: true, bestValue: false,
    description: "Premium ultrabook for creators.", specs: { "Processor": "Intel i9", "RAM": "32GB DDR5" },
    aiSummary: { pros: ["Stunning OLED screen", "Sleek and portable"], cons: ["Expensive", "Limited ports"], verdict: "Top tier for video editors and professionals." }
  },
  { 
    id: '4', title: 'MacBook Pro 16" M3 Max', priceUSDT: 3200, priceUAH: 123200, 
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800', 
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800'],
    store: 'Rozetka', rating: 5.0, reviews: 342, category: 'Laptops', isGaming: false, highBattery: true, bestValue: false,
    description: "The ultimate Apple laptop with incredible battery life.", specs: { "Chip": "M3 Max", "RAM": "36GB unified", "Storage": "1TB SSD" },
    aiSummary: { pros: ["Best battery life", "Unmatched CPU performance"], cons: ["Apple Tax", "No gaming"], verdict: "The absolute best if budget is no issue." }
  },
  { 
    id: '5', title: 'iPhone 15 Pro Max 256GB Natural Titanium', priceUSDT: 1250, priceUAH: 48125, 
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800', 
    images: ['https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800'],
    store: 'Comfy', rating: 4.9, reviews: 528, category: 'Smartphones', isGaming: true, highBattery: true, bestValue: false,
    description: "Titanium design, A17 Pro chip, Action button, and USB-C.", specs: { "Screen": "6.7 OLED", "Storage": "256GB", "Chip": "A17 Pro" },
    aiSummary: { pros: ["Titanium body", "USB-C", "Amazing cameras"], cons: ["Slow charging speed"], verdict: "Best iPhone ever made." }
  },
  { 
    id: '6', title: 'Samsung Galaxy S24 Ultra', priceUSDT: 1100, priceUAH: 42350, 
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800', 
    images: ['https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800'],
    store: 'Rozetka', rating: 4.8, reviews: 412, category: 'Smartphones', isGaming: true, highBattery: true, bestValue: true,
    description: "AI-powered flagship with S-Pen.", specs: { "Screen": "6.8 AMOLED", "Camera": "200MP", "Battery": "5000mAh" },
    aiSummary: { pros: ["Amazing zoom capabilities", "S-Pen included", "Galaxy AI features"], cons: ["Big and boxy design"], verdict: "The absolute Android King." }
  },
  { 
    id: '7', title: 'Google Pixel 8 Pro', priceUSDT: 950, priceUAH: 36575, 
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351cb315?w=800', 
    images: ['https://images.unsplash.com/photo-1598327105666-5b89351cb315?w=800'],
    store: 'OLX', rating: 4.7, reviews: 189, category: 'Smartphones', isGaming: false, highBattery: true, bestValue: true,
    description: "Best camera in a smartphone with clean Android.", specs: { "Chip": "Tensor G3", "Screen": "6.7 OLED" },
    aiSummary: { pros: ["Best photos in class", "Clean OS"], cons: ["Battery life is just average"], verdict: "For photography lovers." }
  },
  { 
    id: '8', title: 'LG OLED 65" 4K Smart TV', priceUSDT: 1800, priceUAH: 69300, 
    image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800', 
    images: ['https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800'],
    store: 'Comfy', rating: 4.9, reviews: 198, category: 'Home Appliances', isGaming: true, highBattery: false, bestValue: false,
    description: "Perfect blacks and infinite contrast.", specs: { "Size": "65 Inch", "Panel": "OLED evo", "Refresh Rate": "120Hz" },
    aiSummary: { pros: ["Perfect blacks", "120Hz for gaming"], cons: ["Risk of screen burn-in"], verdict: "Best TV for movies and next-gen consoles." }
  },
  { 
    id: '9', title: 'Dyson V15 Detect', priceUSDT: 680, priceUAH: 26180, 
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800', 
    images: ['https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800'],
    store: 'Comfy', rating: 4.8, reviews: 421, category: 'Home Appliances', isGaming: false, highBattery: true, bestValue: true,
    description: "Laser dust detection vacuum.", specs: { "Type": "Cordless", "Runtime": "60 mins", "Weight": "3 kg" },
    aiSummary: { pros: ["Laser is a gamechanger", "Powerful suction"], cons: ["Small dust bin"], verdict: "Makes cleaning incredibly fun and satisfying." }
  }
];