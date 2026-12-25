import chocolateChipCookie from '../assets/images/chocolate-chip.webp'
import smoresCookie from '../assets/images/smores.webp'
import redVelvetCookie from '../assets/images/red-velvet.webp'
import oreoCookie from '../assets/images/cookies-and-cream.webp'
import oatmealCookie from '../assets/images/oatmeal.webp'


export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

export const products: Product[] = [
  {
    id: 'classic-chocolate-chip',
    name: 'Classic Chocolate Chip Cookie',
    price: 40,
    image: chocolateChipCookie,
  },
  {
    id: 'smores-cookie',
    name: "S'mores Cookie",
    price: 50,
    image: smoresCookie,
  },
  {
    id: 'red-velvet-white-chocolate-chip-cookie',
    name: 'Red Velvet White Chocolate Chip Cookie',
    price: 45,
    image: redVelvetCookie,
  },
  {
    id: 'oreo-cookie',
    name: 'Oreo Cookie',
    price: 50,
    image: oreoCookie,
  },
  {
    id: 'oatmeal-cookie',
    name: 'Oatmeal Cookie',
    price: 50,
    image: oatmealCookie,
  },
];
