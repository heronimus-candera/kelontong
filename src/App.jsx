import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HeroCarousel from './components/HeroCarousel'
import About from './components/About'
import Products from './components/Products'
import Contact from './components/Contact'
import Location from './components/Location'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />

      <HeroCarousel />
      <About />
      <Products />
      <Contact />
      <Location />
      
      <Footer />
    </>
  )
}

export default App
