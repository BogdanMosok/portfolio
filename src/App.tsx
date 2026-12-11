
import './main.scss'

import { BrowserRouter, Routes, Route } from 'react-router-dom'

import About from './pages/About/About'
import Home from './pages/Home/Home'
import { BlogDetailPage, BlogPage, CartPage, ContactPage, FavoritesPage, MenuPage, ProductDetailPage } from './pages/Shop/ShopPages'
import Header from './components/Header/Header'
import Footer from './components/Foooter/Footer'
import MotionController from './animations/MotionController'

function NotFound() {
  return <><Header /><main className="shop-empty container"><h1>Page not found</h1><p>The page you requested does not exist.</p><a className="shop-primary" href="/">Go to home</a></main><Footer /></>
}

function App() {
  return (
    <BrowserRouter>
      <MotionController />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/menu/:id" element={<ProductDetailPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:id" element={<BlogDetailPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
