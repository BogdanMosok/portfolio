import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Heart, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import gsap from 'gsap'
import { Flip } from 'gsap/Flip'
import { useGSAP } from '@gsap/react'
import Header from '../../components/Header/Header'
import Footer from '../../components/Foooter/Footer'
import Hero from '../../components/Hero/Hero'
import { articles, addToCart, products, readCart, readFavorites, saveCart, toggleProductFavorite } from '../../data/catalog'
import type { CartLine, Product } from '../../data/catalog'

gsap.registerPlugin(Flip, useGSAP)

function PageShell({ title, children }: { title: string; children: React.ReactNode }) {
  return <><div className="hero__bg"><Header /><Hero title="Home" mark={`/ ${title}`} subtitle={title} /></div>{children}<Footer /></>
}

function ProductTile({ product }: { product: Product }) {
  const [added, setAdded] = useState(false)
  const [favorite, setFavorite] = useState(() => readFavorites().includes(product.id))
  return <article className="shop-card"><Link to={`/menu/${product.id}`} className="shop-card__image"><img src={product.image} alt={product.title} /></Link><div className="shop-card__copy"><Link to={`/menu/${product.id}`}><h3>{product.title}</h3></Link><p>${product.price.toFixed(1)}</p></div><div className="shop-card__actions"><button type="button" aria-label={`${favorite ? 'Remove' : 'Add'} ${product.title} ${favorite ? 'from' : 'to'} favorites`} aria-pressed={favorite} onClick={() => { toggleProductFavorite(product.id); setFavorite(!favorite) }}><Heart size={18} fill={favorite ? 'currentColor' : 'none'} /></button><button type="button" className="shop-card__add" onClick={() => { addToCart(product.id); setAdded(true) }}>{added ? 'Added' : 'Add to Cart'}</button></div></article>
}

export function MenuPage() {
  const [category, setCategory] = useState('All')
  const gridRef = useRef<HTMLDivElement>(null)
  const flipState = useRef<ReturnType<typeof Flip.getState> | null>(null)
  const categories = ['All', 'Cake', 'Donuts', 'Cookies', 'Drinks']
  const visible = category === 'All' ? products : products.filter((p) => p.category === category)

  useGSAP(() => {
    if (!flipState.current) return
    Flip.from(flipState.current, {
      duration: 0.44,
      ease: 'power2.inOut',
      absoluteOnLeave: true,
      fade: true,
    })
    flipState.current = null
  }, { dependencies: [category], revertOnUpdate: true })

  const selectCategory = (name: string) => {
    if (name === category) return
    const cards = gridRef.current?.querySelectorAll('.shop-card')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (cards?.length && !reducedMotion) flipState.current = Flip.getState(cards, { simple: true })
    setCategory(name)
  }

  return <PageShell title="Menu"><main className="shop-page container"><aside className="shop-categories"><h2>Categories</h2>{categories.map((name) => <button key={name} type="button" className={category === name ? 'is-active' : ''} onClick={() => selectCategory(name)}>{name}</button>)}</aside><section className="shop-results"><div className="shop-results__heading"><div><p className="shop-eyebrow">Freshly made for you</p><h1>{category === 'All' ? 'Our Menu' : category}</h1></div><span>{visible.length} treats</span></div><div className="shop-grid" ref={gridRef}>{visible.map((product) => <ProductTile key={product.id} product={product} />)}</div></section></main></PageShell>
}

export function ProductDetailPage() {
  const { id } = useParams(); const product = products.find((item) => item.id === Number(id)); const [quantity, setQuantity] = useState(1); const [message, setMessage] = useState('')
  if (!product) return <PageShell title="Menu"><main className="shop-empty container"><h1>We could not find that treat</h1><Link to="/menu">Back to menu</Link></main></PageShell>
  return <PageShell title="Product Details"><main className="detail-page container"><img src={product.image} alt={product.title} /><div><p className="shop-eyebrow">{product.category}</p><h1>{product.title}</h1><p className="detail-page__price">${product.price.toFixed(1)}</p><p>Made fresh in our kitchen with carefully selected ingredients. A little treat to make your day sweeter.</p><div className="quantity-control"><button type="button" aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={16} /></button><span>{quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}><Plus size={16} /></button></div><button className="shop-primary" type="button" onClick={() => { for (let i=0;i<quantity;i++) addToCart(product.id); setMessage('Added to your cart.') }}><ShoppingBag size={18} /> Add to Cart</button><button className="shop-secondary" type="button" onClick={() => toggleProductFavorite(product.id)}><Heart size={18} /> Add to Favorites</button><p role="status">{message}</p></div></main></PageShell>
}

function ItemGrid({ items }: { items: Product[] }) { return <div className="shop-grid">{items.map((product) => <ProductTile key={product.id} product={product} />)}</div> }
export function FavoritesPage() {
  const favorites = readFavorites(); const selected = products.filter((product) => favorites.includes(product.id))
  return <PageShell title="My Favorites"><main className="shop-page shop-page--single container"><section className="shop-results"><div className="shop-results__heading"><div><p className="shop-eyebrow">Your saved treats</p><h1>My Favorites</h1></div></div>{selected.length ? <ItemGrid items={selected} /> : <div className="shop-empty"><Heart size={42} /><h2>Your favorites list is empty</h2><p>Save something delicious and it will be waiting here.</p><Link className="shop-primary" to="/menu">Explore our menu</Link></div>}</section></main></PageShell>
}

export function CartPage() {
  const [lines, setLines] = useState<CartLine[]>(readCart); const [message, setMessage] = useState(''); const [coupon, setCoupon] = useState('')
  const entries = lines.map((line) => ({ line, product: products.find((p) => p.id === line.productId) })).filter((entry): entry is { line: CartLine; product: Product } => Boolean(entry.product))
  const subtotal = entries.reduce((sum, entry) => sum + entry.product.price * entry.line.quantity, 0)
  const update = (next: CartLine[]) => { setLines(next); saveCart(next); setMessage('') }
  return <PageShell title="My Cart"><main className="cart-page container"><h1>My Cart</h1>{entries.length ? <div className="cart-layout"><section className="cart-lines"><div className="cart-head"><span>Product</span><span>Price</span><span>Quantity</span><span>Subtotal</span></div>{entries.map(({ line, product }) => <article className="cart-line" key={line.productId}><div className="cart-line__product"><img src={product.image} alt="" /><div><h2>{product.title}</h2><button type="button" onClick={() => update(lines.filter((item) => item.productId !== product.id))}><Trash2 size={15} /> Remove</button></div></div><span>${product.price.toFixed(2)}</span><div className="quantity-control"><button type="button" aria-label={`Decrease ${product.title} quantity`} onClick={() => update(lines.map((item) => item.productId === product.id ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item))}><Minus size={14} /></button><span>{line.quantity}</span><button type="button" aria-label={`Increase ${product.title} quantity`} onClick={() => update(lines.map((item) => item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item))}><Plus size={14} /></button></div><strong>${(product.price * line.quantity).toFixed(2)}</strong></article>)}<form className="coupon-form" onSubmit={(e) => { e.preventDefault(); setMessage(coupon.trim() ? 'This coupon could not be verified. No discount was applied.' : 'Enter a coupon code first.') }}><label htmlFor="coupon">Coupon code</label><input id="coupon" value={coupon} onChange={(e) => setCoupon(e.target.value)} /><button type="submit">Apply coupon</button></form></section><aside className="cart-summary"><h2>Cart Total</h2><p><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></p><p><span>Shipping</span><span>Calculated at checkout</span></p><p className="cart-summary__total"><span>Total</span><strong>${subtotal.toFixed(2)}</strong></p><button className="shop-primary" type="button" onClick={() => setMessage('Checkout is not connected yet. Please contact us to place an order.')}>Proceed to checkout</button><p role="status">{message}</p></aside></div> : <div className="shop-empty"><ShoppingBag size={46} /><h2>Your cart is empty</h2><p>Pick a fresh treat from the menu to get started.</p><Link className="shop-primary" to="/menu">Explore our menu</Link></div>}</main></PageShell>
}

export function BlogPage() {
  return <PageShell title="Blog"><main className="blog-page container"><p className="shop-eyebrow">Stories from our kitchen</p><h1>Latest News</h1><div className="blog-grid">{articles.map((article) => <article className="blog-card" key={article.id}><Link to={`/blog/${article.id}`}><img src={article.image} alt="" /><p>{article.date}</p><h2>{article.title}</h2><span>Read More →</span></Link></article>)}</div><h2 className="blog-page__popular">Popular Posts</h2><div className="blog-grid">{[...articles].reverse().map((article) => <article className="blog-card" key={`popular-${article.id}`}><Link to={`/blog/${article.id}`}><img src={article.image} alt="" /><p>{article.date}</p><h2>{article.title}</h2><span>Read More →</span></Link></article>)}</div></main></PageShell>
}

export function BlogDetailPage() {
  const { id } = useParams(); const article = articles.find((item) => item.id === Number(id))
  return <PageShell title="Blog Details">{article ? <main className="article-page container"><p className="shop-eyebrow">{article.date} · Fofood Journal</p><h1>{article.title}</h1><img src={article.image} alt="" /><p>{article.excerpt}</p><p>We believe the best memories are made around good food. Our bakers prepare every batch with care, using simple ingredients and plenty of love.</p><Link to="/blog">← Back to all stories</Link></main> : <main className="shop-empty container"><h1>Story not found</h1><Link to="/blog">Back to blog</Link></main>}</PageShell>
}

export function ContactPage() {
  const [sent, setSent] = useState(false)
  return <PageShell title="Contact us"><main className="contact-page container"><section><p className="shop-eyebrow">We would love to hear from you</p><h1>Get in touch</h1><p>Have a question about our menu or an order? Send us a message and we will be happy to help.</p><ul><li><strong>Email</strong><a href="mailto:example@gmail.com">example@gmail.com</a></li><li><strong>Phone</strong><a href="tel:+12345678910">+123 45678910</a></li><li><strong>Hours</strong><span>Monday – Friday, 08 am – 05 pm</span></li></ul></section><form className="contact-form" onSubmit={(e) => { e.preventDefault(); setSent(true) }}><label>Name<input name="name" autoComplete="name" required /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label><label>Message<textarea name="message" rows={5} required /></label><button className="shop-primary" type="submit">Send message</button>{sent && <p role="status">Your message is ready, but online message delivery is not connected. Please email us directly.</p>}</form></main></PageShell>
}
