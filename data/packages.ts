export interface Package {
  id: string;
  name: string;
  description: string;
  matchIds: string[];
  hotel: {
    name: string;
    stars: number;
    nights: number;
    pricePerNight: number;
  };
  flight: {
    from: string;
    to: string;
    price: number;
  };
  ticketPrice: number;
  totalPrice: number;
  savings: number;
  image: string;
}

export const packages: Package[] = [
  {
    id: 'pkg-001',
    name: 'Opening Match Experience',
    description: 'Experience the opening match in Mexico City with premium accommodation and flights',
    matchIds: ['match-001'],
    hotel: {
      name: 'Four Seasons Mexico City',
      stars: 5,
      nights: 3,
      pricePerNight: 450,
    },
    flight: {
      from: 'New York',
      to: 'Mexico City',
      price: 650,
    },
    ticketPrice: 1500,
    totalPrice: 3500,
    savings: 350,
    image: '/images/package-opening.jpg',
  },
  {
    id: 'pkg-002',
    name: 'USA Group Stage Package',
    description: 'Watch the USA team in action with 4-star hotel and round-trip flights',
    matchIds: ['match-002'],
    hotel: {
      name: 'The Beverly Hilton',
      stars: 4,
      nights: 4,
      pricePerNight: 320,
    },
    flight: {
      from: 'Chicago',
      to: 'Los Angeles',
      price: 380,
    },
    ticketPrice: 800,
    totalPrice: 2460,
    savings: 200,
    image: '/images/package-usa.jpg',
  },
  {
    id: 'pkg-003',
    name: 'Quarter-Final Premium',
    description: 'Premium experience for the quarter-finals with luxury hotel and business class flights',
    matchIds: ['match-056'],
    hotel: {
      name: 'The Plaza New York',
      stars: 5,
      nights: 2,
      pricePerNight: 550,
    },
    flight: {
      from: 'London',
      to: 'New York',
      price: 1200,
    },
    ticketPrice: 1200,
    totalPrice: 4100,
    savings: 450,
    image: '/images/package-quarter.jpg',
  },
  {
    id: 'pkg-004',
    name: 'Semi-Final Experience',
    description: 'Witness the semi-finals in style with premium tickets and accommodations',
    matchIds: ['match-060'],
    hotel: {
      name: 'The Ritz-Carlton Dallas',
      stars: 5,
      nights: 3,
      pricePerNight: 480,
    },
    flight: {
      from: 'Miami',
      to: 'Dallas',
      price: 420,
    },
    ticketPrice: 2000,
    totalPrice: 4260,
    savings: 400,
    image: '/images/package-semi.jpg',
  },
  {
    id: 'pkg-005',
    name: 'World Cup Final Ultimate',
    description: 'The ultimate experience for the World Cup Final with VIP tickets',
    matchIds: ['match-064'],
    hotel: {
      name: 'The St. Regis New York',
      stars: 5,
      nights: 4,
      pricePerNight: 850,
    },
    flight: {
      from: 'Paris',
      to: 'New York',
      price: 1400,
    },
    ticketPrice: 5000,
    totalPrice: 9400,
    savings: 800,
    image: '/images/package-final.jpg',
  },
];