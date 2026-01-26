
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'breakfast' | 'mains' | 'sandwiches' | 'sides' | 'desserts';
  image: string;
  tags?: string[];
}

export interface Review {
  id: string;
  author: string;
  date: string;
  rating: number;
  title: string;
  content: string;
  location?: string;
  timestamp: number; // For sorting
}

export interface BusinessInfo {
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  hours: {
    days: string;
    time: string;
  };
  yearsInBusiness: number;
}
