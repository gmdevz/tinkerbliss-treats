import chocolateChipCookie from '../assets/images/Golden Chocolate Chip Cookie on Plate-4.png'
import smoresCookie from '../assets/images/Glossy chocolate-drizzled s’mores cookie.png'
import redVelvetCookie from '../assets/images/Red Velvet White Chocolate Chip Cookie-5.png'
import oreoCookie from '../assets/images/Golden Cookies-and-Cream Cookie-1.png'
import oatmealCookie from '../assets/images/Golden Oatmeal Cookie on a Ceramic Plate-2.png'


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
