import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Menu from './Pages/Menu'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Cart from './Pages/Cart'
import CheckOut from './Pages/CheckOut'
import FoodDetails from './Pages/FoodDetails'
import Footer from './components/Footer'
import MobileCartFab from './components/MobileCartFab'
import { CartProvider } from './context/CartContext'
import ScrollToTop from './components/ScrollToTop'
import IntroAnimation from './components/IntroAnimation'

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <CartProvider>
      <div className="flex flex-col min-h-screen">
        {showIntro && <IntroAnimation onComplete={() => setShowIntro(false)} />}
        <Navbar />
        <div className="flex-grow">
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/foodDetails/:id" element={<FoodDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<CheckOut />} />
          </Routes>
        </div>
        <MobileCartFab />
        <Footer />
      </div>
    </CartProvider>
  )
}

export default App
