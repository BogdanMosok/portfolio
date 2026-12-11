import popularhome1 from '../assets/popularhome1.png'
import popularhome2 from '../assets/popularhome2.png'
import popularhome3 from '../assets/popularhome3.png'
import popularhome4 from '../assets/popularhome4.png'
import popularhome5 from '../assets/popularhome5.png'
import popularhome6 from '../assets/popularhome6.png'
import popularhome7 from '../assets/popularhome7.png'
import popularhome8 from '../assets/popularhome8.png'
import homeblog1 from '../assets/homeblog1.png'
import homeblog2 from '../assets/homeblog2.png'
import homeblog3 from '../assets/homeblog3.png'
import { addCartLine, toggleFavorite } from '../utils/shopState.js'

export type Product = { id: number; title: string; price: number; image: string; category: string }
export type CartLine = { productId: number; quantity: number }

export const products: Product[] = [
  { id: 1, title: 'Chococheese Cake', price: 2.5, image: popularhome1, category: 'Cake' },
  { id: 2, title: 'Pink Donuts', price: 2.8, image: popularhome2, category: 'Donuts' },
  { id: 3, title: 'Choco Cake', price: 2.9, image: popularhome3, category: 'Cake' },
  { id: 4, title: 'Sweet Cake', price: 2.3, image: popularhome4, category: 'Cake' },
  { id: 5, title: 'Pink Sweet', price: 2.1, image: popularhome5, category: 'Cookies' },
  { id: 6, title: 'Choco Cookies', price: 2.8, image: popularhome6, category: 'Cookies' },
  { id: 7, title: 'Sweet Donuts', price: 1.8, image: popularhome7, category: 'Donuts' },
  { id: 8, title: 'Sweet Choco', price: 3.6, image: popularhome8, category: 'Drinks' },
]

export const articles = [
  { id: 1, title: 'The secret to making the perfect cake', image: homeblog1, date: 'May 12, 2022', excerpt: 'A few thoughtful ingredients and a little patience make every celebration sweeter.' },
  { id: 2, title: 'Our favorite treats for sharing', image: homeblog2, date: 'May 8, 2022', excerpt: 'Small-batch bakes made for bringing people together around the table.' },
  { id: 3, title: 'Fresh from the Fofood kitchen', image: homeblog3, date: 'May 2, 2022', excerpt: 'Meet the makers and discover what is coming out of the oven this week.' },
]

const CART_KEY = 'fofood-cart'
const FAVORITES_KEY = 'fofood-favorites'
const read = <T,>(key: string, fallback: T): T => {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback }
  catch { return fallback }
}
const notify = () => window.dispatchEvent(new Event('fofood-shop-change'))
export const readCart = (): CartLine[] => read<CartLine[]>(CART_KEY, [])
export const readFavorites = (): number[] => read<number[]>(FAVORITES_KEY, [])
export const saveCart = (lines: CartLine[]) => { localStorage.setItem(CART_KEY, JSON.stringify(lines)); notify() }
export const saveFavorites = (items: number[]) => { localStorage.setItem(FAVORITES_KEY, JSON.stringify(items)); notify() }
export const addToCart = (productId: number) => {
  saveCart(addCartLine(readCart(), productId))
}
export const toggleProductFavorite = (productId: number) => {
  const favorites = readFavorites()
  saveFavorites(toggleFavorite(favorites, productId))
}
