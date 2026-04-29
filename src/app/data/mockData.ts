export interface TreeEntry {
  id: string;
  contributorName: string;
  location: string;
  date: string;
  treeType: string;
  imageUrl: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface UserProfile {
  name: string;
  email: string;
  totalTrees: number;
  joinedDate: string;
  impactStats: {
    co2Offset: number;
    biodiversityScore: number;
    waterSaved: number;
  };
}

export const treeEntries: TreeEntry[] = [
  {
    id: "1",
    contributorName: "Preeti",
    location: "Delhi, India",
    date: "April 2026",
    treeType: "Neem Tree",
    imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80",
    coordinates: { lat: 28.7041, lng: 77.1025 }
  },
  {
    id: "2",
    contributorName: "Arjun",
    location: "Mumbai, India",
    date: "March 2026",
    treeType: "Banyan Tree",
    imageUrl: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=800&q=80",
    coordinates: { lat: 19.0760, lng: 72.8777 }
  },
  {
    id: "3",
    contributorName: "Sarah Chen",
    location: "Singapore",
    date: "April 2026",
    treeType: "Rain Tree",
    imageUrl: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&q=80",
    coordinates: { lat: 1.3521, lng: 103.8198 }
  },
  {
    id: "4",
    contributorName: "Miguel Santos",
    location: "São Paulo, Brazil",
    date: "February 2026",
    treeType: "Jacaranda",
    imageUrl: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800&q=80",
    coordinates: { lat: -23.5505, lng: -46.6333 }
  },
  {
    id: "5",
    contributorName: "Emma Johnson",
    location: "Portland, USA",
    date: "March 2026",
    treeType: "Douglas Fir",
    imageUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
    coordinates: { lat: 45.5152, lng: -122.6784 }
  },
  {
    id: "6",
    contributorName: "Kenji Tanaka",
    location: "Kyoto, Japan",
    date: "April 2026",
    treeType: "Cherry Blossom",
    imageUrl: "https://images.unsplash.com/photo-1516205651411-aef33a44f7c2?w=800&q=80",
    coordinates: { lat: 35.0116, lng: 135.7681 }
  },
  {
    id: "7",
    contributorName: "Amara Okafor",
    location: "Lagos, Nigeria",
    date: "January 2026",
    treeType: "Iroko Tree",
    imageUrl: "https://images.unsplash.com/photo-1511497584788-876760111969?w=800&q=80",
    coordinates: { lat: 6.5244, lng: 3.3792 }
  },
  {
    id: "8",
    contributorName: "Lars Nielsen",
    location: "Copenhagen, Denmark",
    date: "March 2026",
    treeType: "Oak Tree",
    imageUrl: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=800&q=80",
    coordinates: { lat: 55.6761, lng: 12.5683 }
  },
  {
    id: "9",
    contributorName: "Priya Sharma",
    location: "Bangalore, India",
    date: "April 2026",
    treeType: "Mango Tree",
    imageUrl: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&q=80",
    coordinates: { lat: 12.9716, lng: 77.5946 }
  },
  {
    id: "10",
    contributorName: "Carlos Mendez",
    location: "Mexico City, Mexico",
    date: "February 2026",
    treeType: "Ahuehuete",
    imageUrl: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&q=80",
    coordinates: { lat: 19.4326, lng: -99.1332 }
  },
  {
    id: "11",
    contributorName: "Fatima Al-Rashid",
    location: "Dubai, UAE",
    date: "March 2026",
    treeType: "Ghaf Tree",
    imageUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80",
    coordinates: { lat: 25.2048, lng: 55.2708 }
  },
  {
    id: "12",
    contributorName: "Tom Wilson",
    location: "Sydney, Australia",
    date: "April 2026",
    treeType: "Eucalyptus",
    imageUrl: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&q=80",
    coordinates: { lat: -33.8688, lng: 151.2093 }
  }
];

export const userProfile: UserProfile = {
  name: "Preeti",
  email: "preeti@naturnesearth.com",
  totalTrees: 12,
  joinedDate: "January 2026",
  impactStats: {
    co2Offset: 240,
    biodiversityScore: 85,
    waterSaved: 3600
  }
};

export const howItWorksSteps = [
  {
    id: 1,
    title: "Choose Your Tree",
    description: "Select from native species that thrive in your chosen location",
    icon: "Sprout"
  },
  {
    id: 2,
    title: "Plant & Capture",
    description: "Plant your tree and document the moment with a photo",
    icon: "Camera"
  },
  {
    id: 3,
    title: "Sign the Ledger",
    description: "Your contribution is permanently recorded in our digital ledger",
    icon: "FileCheck"
  },
  {
    id: 4,
    title: "Track Your Impact",
    description: "Watch your environmental footprint grow over time",
    icon: "TrendingUp"
  }
];
