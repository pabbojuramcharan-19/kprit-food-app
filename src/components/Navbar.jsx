import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ShoppingBasket, Search, ShoppingCart, MapPin, Menu, X, Leaf } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Navbar({ onCartOpen }) {
  const [query, setQuery] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const { count } = useCart()
  const navigate = useNavigate()
  const submit = e => { e.preventDefault(); navigate(`/?search=${encodeURIComponent(query)}`); setMobileOpen(false) }
  const links = [['Home','/'],['Veg Products','/veg'],['Non-Veg Products','/non-veg'],['About Us','/about']]
  return <>
    <div className="top-strip"><span><MapPin size={13}/> Delivering to <b>Hyderabad</b></span><span>Fresh picks, happy kitchens <span className="top-dot">●</span></span></div>
    <header className="navbar">
      <Link to="/" className="brand" aria-label="FreshCart home"><span className="brand-mark"><Leaf size={21}/></span><span>Fresh<span>Cart</span><small>FRESH GROCERIES. DELIVERED FAST.</small></span></Link>
      <nav className="desktop-nav">{links.map(([label,path]) => <NavLink key={path} to={path} end={path === '/'}>{label}</NavLink>)}</nav>
      <div className="nav-actions">
        <form className="nav-search" onSubmit={submit}><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search groceries..." aria-label="Search groceries"/>{query && <button type="button" onClick={()=>setQuery('')} aria-label="Clear search"><X size={14}/></button>}</form>
        <button className="cart-button" onClick={onCartOpen} aria-label={`Open cart, ${count} items`}><ShoppingCart size={20}/><span>Cart</span>{count > 0 && <b>{count}</b>}</button>
        <button className="mobile-menu" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">{mobileOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>
    {mobileOpen && <nav className="mobile-nav">{links.map(([label,path])=><NavLink onClick={()=>setMobileOpen(false)} key={path} to={path} end={path==='/'}>{label}</NavLink>)}<form onSubmit={submit}><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search groceries..."/></form></nav>}
  </>
}
