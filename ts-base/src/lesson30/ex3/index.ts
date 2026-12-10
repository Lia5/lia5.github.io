import { calculateTotal } from './order';
import type { Product } from './types';

const products: Product[] = [
  { id: 1, title: 'Книга', price: 250 },
  { id: 2, title: 'Ручка', price: 30 },
  { id: 3, title: 'Блокнот', price: 120 },
];

console.log(calculateTotal(products)); // 400