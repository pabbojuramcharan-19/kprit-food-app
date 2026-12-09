import { Link } from 'react-router-dom'
import { Leaf, Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react'
export default function Footer() {
  return <footer className="footer"><div className="footer-main">
    <div className="footer-brand"><div className="brand footer-logo"><span className="brand-mark"><Leaf size={21}/></span><span>Fresh<span>Cart</span><small>FRESH GROCERIES. DELIVERED FAST.</small></span></div><p>Your everyday grocery run, made refreshingly simple. Fresh picks and kitchen essentials, all in one place.</p><div className="socials"><a href="https://www.instagram.com/" aria-label="Instagram"><Instagram/></a><a href="https://www.facebook.com/" aria-label="Facebook"><Facebook/></a></div></div>
    <div><h4>Explore</h4><Link to="/">Home</Link><Link to="/veg">Veg Products</Link><Link to="/non-veg">Non-Veg Products</Link><Link to="/about">About Us</Link></div>
    <div><h4>Customer care</h4><a href="mailto:hello@example.com">Help & support</a><a href="mailto:hello@example.com">FAQs</a><a href="mailto:hello@example.com">Delivery information</a><a href="mailto:hello@example.com">Returns policy</a></div>
    <div><h4>Get in touch</h4><p><Mail/> hello@example.com</p><p><Phone/> +91 00000 00000</p><p><MapPin/> Hyderabad, Telangana</p><small>Demonstration contact details</small></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} FreshCart. All rights reserved.</span><span>Made for fresher everyday living.</span></div></footer>
}
