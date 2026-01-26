
import { MenuItem, Review, BusinessInfo } from './types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "Barbecue House",
  phone: "(334) 826-8277",
  address: "345 S College St",
  city: "Auburn",
  state: "AL",
  zip: "36830",
  hours: {
    days: "Mon - Fri",
    time: "7:00 am - 8:00 pm"
  },
  yearsInBusiness: 48
};

export const MENU_ITEMS: MenuItem[] = [
  // BREAKFAST
  {
    id: 'b1',
    name: "Scratch-Made Biscuits",
    description: "Fluffy, buttermilk biscuits made fresh every morning. A true Southern tradition that beats any frozen alternative.",
    price: "$3.49",
    category: 'breakfast',
    image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&q=80&w=800",
    tags: ["Legendary", "Handmade"]
  },
  {
    id: 'b2',
    name: "Country French Toast",
    description: "Thick-cut brioche soaked in cinnamon-vanilla custard and grilled golden brown. Served with warm maple syrup.",
    price: "$8.99",
    category: 'breakfast',
    image: "https://images.unsplash.com/photo-1484723088339-4238c639181a?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'b3',
    name: "Spicy Link Sausage Platter",
    description: "Our famous spicy links served with two eggs, hashbrowns, and a scratch biscuit. The breakfast of champions.",
    price: "$10.99",
    category: 'breakfast',
    image: "https://images.unsplash.com/photo-1544333346-64e4fe18274b?auto=format&fit=crop&q=80&w=800",
    tags: ["Spicy"]
  },
  // MAINS
  {
    id: 'm1',
    name: "Pit-Smoked Pork Platter",
    description: "12-hour hickory-smoked pulled pork. Served with two signature sides and your choice of bread.",
    price: "$15.99",
    category: 'mains',
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&q=80&w=800",
    tags: ["Pit Master Selection"]
  },
  {
    id: 'm2',
    name: "St. Louis Style Ribs",
    description: "Half rack of dry-rubbed ribs smoked low and slow until they fall off the bone.",
    price: "$18.99",
    category: 'mains',
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'm3',
    name: "Texas Style Brisket",
    description: "Prime beef brisket, smoked for 16 hours over oak wood. Sliced thick and juicy.",
    price: "$22.99",
    category: 'mains',
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800",
    tags: ["Premium"]
  },
  {
    id: 'm4',
    name: "Smoked Half Chicken",
    description: "Fresh chicken brined for 24 hours and smoked to perfection. Crispy skin, tender meat.",
    price: "$14.99",
    category: 'mains',
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&q=80&w=800"
  },
  // SANDWICHES
  {
    id: 's1',
    name: "The 'Big Auburn' Pork Sandwich",
    description: "A mountain of our signature pulled pork topped with house slaw on a buttered brioche bun.",
    price: "$9.49",
    category: 'sandwiches',
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800",
    tags: ["#1 Best Seller"]
  },
  {
    id: 's2',
    name: "Pit Turkey Melt",
    description: "Lean smoked turkey breast with melted provolone, crisp lettuce, and our secret white sauce.",
    price: "$10.49",
    category: 'sandwiches',
    image: "https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 's3',
    name: "Kickin' Chicken Sandwich",
    description: "Smoked pulled chicken tossed in our spicy vinegar sauce, topped with pickles.",
    price: "$9.99",
    category: 'sandwiches',
    image: "https://images.unsplash.com/photo-1626200926749-43303fce5544?auto=format&fit=crop&q=80&w=800",
    tags: ["Spicy"]
  },
  // SIDES
  {
    id: 'sd1',
    name: "Melinda's Potato Salad",
    description: "The biggest hit at our gathering! Creamy, tangy, and made fresh daily using Melinda's original family recipe.",
    price: "$3.49",
    category: 'sides',
    image: "https://images.unsplash.com/photo-1621236300298-2b36873557e4?auto=format&fit=crop&q=80&w=800",
    tags: ["Fan Favorite"]
  },
  {
    id: 'sd2',
    name: "Smoked Pit Beans",
    description: "Sweet and savory beans slow-cooked in the pit with brisket burnt ends.",
    price: "$3.49",
    category: 'sides',
    image: "https://images.unsplash.com/photo-1551326344-42d39d7a04f2?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'sd3',
    name: "Southern Collard Greens",
    description: "Slow-simmered greens with smoked ham hocks. A true staple of the South.",
    price: "$3.49",
    category: 'sides',
    image: "https://images.unsplash.com/photo-1625938145744-e38051541d1c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'sd4',
    name: "Creamy Mac & Cheese",
    description: "Three-cheese blend baked until bubbly and golden brown.",
    price: "$3.99",
    category: 'sides',
    image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&q=80&w=800"
  },
  // DESSERTS
  {
    id: 'd1',
    name: "Banana Pudding",
    description: "Classic Southern layers of vanilla wafer, fresh bananas, and homemade whipped cream.",
    price: "$5.99",
    category: 'desserts',
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'd2',
    name: "Pecan Pie",
    description: "Gooey, crunchy, and sweet. Served with a dollop of whipped cream.",
    price: "$5.99",
    category: 'desserts',
    image: "https://images.unsplash.com/photo-1626078426090-e374d6c97a55?auto=format&fit=crop&q=80&w=800"
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: '1',
    author: "Melinda S.",
    date: "11/30/2009",
    rating: 5,
    title: "EXCELLENT FOOD",
    location: "Opelika, AL",
    content: "For our Thanksgiving the Barbecue House prepared our Turkey, Ham and Potato Salad. They did an exceptional job. The turkey, ham and potato salad was the biggest hit among all of the food at our gathering.",
    timestamp: new Date('2009-11-30').getTime()
  },
  {
    id: '2',
    author: "James T.",
    date: "11/15/2024",
    rating: 5,
    title: "War Eagle!",
    location: "Auburn, AL",
    content: "We stop here every gameday. The pulled pork sandwich is hands down the best in the SEC. Fast service even when it's packed.",
    timestamp: new Date('2024-11-15').getTime()
  },
  {
    id: '3',
    author: "Sarah L.",
    date: "01/20/2025",
    rating: 5,
    title: "Hidden Gem",
    location: "Birmingham, AL",
    content: "Was passing through and decided to stop. So glad we did! The brisket was perfectly smoky and the banana pudding... oh my goodness. Take some home!",
    timestamp: new Date('2025-01-20').getTime()
  },
  {
    id: '4',
    author: "ricksdad27",
    date: "09/15/2009",
    rating: 5,
    title: "The Barbecue House-An Auburn Tradition",
    content: "I LOVE The Barbeque House! I love a good barbecue sandwich, and this is the place that ranks #1 on my list. It just does not get any better. We drive over 3.5 hrs to get to each Auburn home game!",
    timestamp: new Date('2009-09-15').getTime()
  },
  {
    id: '5',
    author: "autiger1957",
    date: "08/12/2009",
    rating: 5,
    title: "Awesome breakfast!!!",
    content: "The Barbecue House is a favorite spot for Auburn students and faculty to have breakfast. They make their biscuits homemade from scratch. Best pancakes I have ever had.",
    timestamp: new Date('2009-08-12').getTime()
  }
];
