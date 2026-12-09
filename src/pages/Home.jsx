import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Clock3, ShieldCheck, BadgeIndianRupee, Headset, Leaf, Apple, Drumstick, Fish, Milk, Coffee, Sparkles } from 'lucide-react'
import { products } from '../data/products'
import ProductGrid from '../components/ProductGrid'
import { useEffect, useState } from 'react'

const categories = [
  {name:'Vegetables',desc:'Straight from the farm',to:'/veg',image:'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=82',icon:Leaf},
  {name:'Fruits',desc:'Nature’s sweet treats',to:'/veg',image:'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=700&q=82',icon:Apple},
  {name:'Chicken',desc:'Fresh cuts for every meal',to:'/non-veg',image:'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=700&q=82',icon:Drumstick},
  {name:'Mutton',desc:'Quality cuts, carefully packed',to:'/non-veg',image:'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=700&q=82',icon:Drumstick},
  {name:'Fish & Seafood',desc:'A taste of the coast',to:'/non-veg',image:'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?auto=format&fit=crop&w=700&q=82',icon:Fish},
  {name:'Dairy',desc:'Everyday creamy goodness',to:'/veg',image:'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=700&q=82',icon:Milk},
  {name:'Snacks',desc:'Little bites, big smiles',to:'/veg',image:'https://images.unsplash.com/photo-1621939514649-280e2aa9f3a3?auto=format&fit=crop&w=700&q=82',icon:Coffee},
  {name:'Essentials',desc:'The things you need daily',to:'/veg',image:'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=82',icon:ShoppingBasketIcon},
]
function ShoppingBasketIcon(props){return <Sparkles {...props}/>}
const services=[{icon:Clock3,title:'Quick delivery',text:'Fast doorstep convenience'},{icon:ShieldCheck,title:'Freshness first',text:'Quality you can feel good about'},{icon:BadgeIndianRupee,title:'Everyday value',text:'Great picks at fair prices'},{icon:Headset,title:'Here to help',text:'Support when you need it'}]

export default function Home(){
  const [params]=useSearchParams()
  const [search,setSearch]=useState(params.get('search')||'')
  useEffect(()=>setSearch(params.get('search')||''),[params])
  const popular=products.filter(p=>['tomato','onion','potato','banana','apple','chicken-whole','chicken-breast','spinach'].includes(p.id))
  const shown=search?products.filter(p=>p.name.toLowerCase().includes(search.toLowerCase())):popular
  return <main>
    <section className="hero"><div className="hero-copy"><span className="hero-kicker"><span/> YOUR DAILY FRESHNESS PARTNER</span><h1>Good food starts<br/>with <em>FreshCart.</em></h1><p>From farm-fresh produce to kitchen favourites, get the good stuff delivered right to your door.</p><div className="hero-actions"><Link to="/veg" className="primary-button">Shop fresh now <ArrowRight size={17}/></Link><Link to="/about" className="text-button">Our story <ArrowRight size={15}/></Link></div><div className="hero-note"><span className="avatar-stack"><i>🥑</i><i>🍅</i><i>🥕</i></span><span><b>Fresh picks, happy kitchens</b><small>Your neighbourhood grocery companion</small></span></div></div><div className="hero-visual"><img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=88" alt="Fresh colourful vegetables and produce"/><div className="hero-floating"><span className="floating-icon"><Leaf size={18}/></span><span><b>Freshness you can see</b><small>Picked with care</small></span></div><div className="hero-stamp">GOOD<br/>FOOD<br/><b>DAILY.</b></div></div><div className="hero-shape"/></section>
    <section className="service-row">{services.map(({icon:Icon,title,text})=><div className="service-item" key={title}><span><Icon size={20}/></span><div><b>{title}</b><small>{text}</small></div></div>)}</section>
    <section className="section-block category-section"><div className="section-heading"><div><span className="eyebrow">A LITTLE OF EVERYTHING</span><h2>What are you craving?</h2><p>Find your fresh favourites by category.</p></div><Link to="/veg" className="section-link">Explore all <ArrowRight size={16}/></Link></div><div className="category-grid">{categories.map(({name,desc,to,image,icon:Icon})=><Link to={to} className="category-card" key={name}><img src={image} alt={name} loading="lazy"/><div className="category-overlay"/><span className="category-icon"><Icon size={18}/></span><div><b>{name}</b><small>{desc}</small></div><ArrowRight className="category-arrow" size={17}/></Link>)}</div></section>
    <section className="section-block popular-section"><div className="section-heading"><div><span className="eyebrow">CUSTOMER FAVOURITES</span><h2>{search?`Search results for “${search}”`:'Popular picks for you'}</h2><p>Everyday essentials, ready for your basket.</p></div><Link to="/veg" className="section-link">View all products <ArrowRight size={16}/></Link></div><ProductGrid products={shown}/></section>
    <section className="promo-banner"><div><span className="eyebrow">MAKE EVERY MEAL A LITTLE BETTER</span><h2>Your daily groceries,<br/>all in one place.</h2><p>Good ingredients make great memories. Let’s get cooking.</p><Link to="/veg" className="light-button">Start shopping <ArrowRight size={16}/></Link></div><img src="https://images.unsplash.com/photo-1543168256-418811576931?auto=format&fit=crop&w=900&q=85" alt="Fresh vegetables in a market basket" loading="lazy"/></section>
  </main>
}
