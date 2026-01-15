export interface Venue {
  name: string;
  city: string;
  country: string;
  capacity: number;
  image: string;
}

export const venues: Venue[] = [
  {
    name: 'Estadio Azteca',
    city: 'Mexico City',
    country: 'Mexico',
    capacity: 87000,
    image: '/images/venues/azteca.jpg',
  },
  {
    name: 'MetLife Stadium',
    city: 'East Rutherford',
    country: 'USA',
    capacity: 82500,
    image: '/images/venues/metlife.jpg',
  },
  {
    name: 'SoFi Stadium',
    city: 'Los Angeles',
    country: 'USA',
    capacity: 70240,
    image: '/images/venues/sofi.jpg',
  },
  {
    name: 'AT&T Stadium',
    city: 'Dallas',
    country: 'USA',
    capacity: 80000,
    image: '/images/venues/att.jpg',
  },
  {
    name: 'Mercedes-Benz Stadium',
    city: 'Atlanta',
    country: 'USA',
    capacity: 71000,
    image: '/images/venues/mercedes.jpg',
  },
  {
    name: 'BC Place',
    city: 'Vancouver',
    country: 'Canada',
    capacity: 54500,
    image: '/images/venues/bcplace.jpg',
  },
];