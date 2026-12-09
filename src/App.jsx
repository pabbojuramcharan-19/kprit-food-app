import { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import Toast from './components/Toast'
import Home from './pages/Home'
import VegProducts from './pages/VegProducts'
import NonVegProducts from './pages/NonVegProducts'
import AboutUs from './pages/AboutUs'
import { useEffect } from 'react'

export default function App(){
  const [cartOpen,setCartOpen]=useState(false)
  const location=useLocation()
  useEffect(()=>{window.scrollTo({top:0,behavior:'smooth'})},[location.pathname])
  return <><Navbar onCartOpen={()=>setCartOpen(true)}/><Routes><Route path="/" element={<Home/>}/><Route path="/veg" element={<VegProducts/>}/><Route path="/non-veg" element={<NonVegProducts/>}/><Route path="/about" element={<AboutUs/>}/><Route path="*" element={<Home/>}/></Routes><Footer/><CartDrawer open={cartOpen} onClose={()=>setCartOpen(false)}/><Toast/></>
}
