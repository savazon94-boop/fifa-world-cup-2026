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
      price: 450,
    },
    ticketPrice: 450,
    totalPrice: 2250,
    savings: 200,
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
      price: 350,
    },
    ticketPrice: 450,
    totalPrice: 2080,
    savings: 150,
    image: '/images/package-usa.jpg',
  },
  {
    id: 'pkg-003',
    name: 'Quarter-Final Premium',
    description: 'Premium experience for the quarter-finals with luxury hotel and business class flights',
    matchIds: ['match-048'],
    hotel: {
      name: 'The Plaza New York',
      stars: 5,
      nights: 2,
      pricePerNight: 550,
    },
    flight: {
      from: 'London',
      to: 'New York',
      price: 850,
    },
    ticketPrice: 1200,
    totalPrice: 3150,
    savings: 300,
    image: '/images/package-quarter.jpg',
  },
  {
    id: 'pkg-004',
    name: 'Semi-Final Experience',
    description: 'Witness the semi-finals in style with premium tickets and accommodations',
    matchIds: ['match-052'],
    hotel: {
      name: 'The Ritz-Carlton Dallas',
      stars: 5,
      nights: 3,
      pricePerNight: 480,
    },
    flight: {
      from: 'Miami',
      to: 'Dallas',
      price: 280,
    },
    ticketPrice: 2200,
    totalPrice: 3920,
    savings: 340,
    image: '/images/package-semi.jpg',
  },
  {
    id: 'pkg-005',
    name: 'World Cup Final Ultimate',
    description: 'The ultimate experience for the World Cup Final with VIP tickets',
    matchIds: ['match-055'],
    hotel: {
      name: 'The St. Regis New York',
      stars: 5,
      nights: 4,
      pricePerNight: 850,
    },
    flight: {
      from: 'Paris',
      to: 'New York',
      price: 950,
    },
    ticketPrice: 4952,
    totalPrice: 9302,
    savings: 600,
    image: '/images/package-final.jpg',
  },
];