import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import ProductGrid from './ProductGrid'

export default function ShopPage({ title, subtitle, products, categories, accent='green' }) {
  const [category,setCategory] = useState('All')
  const [sort,setSort] = useState('featured')
  const [search,setSearch] = useState('')
  const filtered = useMemo(()=>{
    let list = products.filter(p=>(category==='All'||p.filter===category||p.category===category) && p.name.toLowerCase().includes(search.toLowerCase()))
    if(sort==='low') list=[...list].sort((a,b)=>a.price-b.price)
    if(sort==='high') list=[...list].sort((a,b)=>b.price-a.price)
    if(sort==='name') list=[...list].sort((a,b)=>a.name.localeCompare(b.name))
    return list
  },[products,category,sort,search])
  return <main className={`shop-page ${accent}`}><div className="shop-heading"><div><span className="eyebrow">FRESH PICKS, EVERY DAY</span><h1>{title}</h1><p>{subtitle}</p></div><div className="shop-heading-art"><span>{accent==='green'?'🥬':'🍗'}</span></div></div>
    <section className="shop-controls"><div className="filter-tabs">{categories.map(c=><button className={category===c?'active':''} onClick={()=>setCategory(c)} key={c}>{c}</button>)}</div><div className="sort-search"><label className="inline-search"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Find a product"/></label><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option><option value="name">Name: A to Z</option></select></div></section>
    <div className="results-meta"><span><b>{filtered.length}</b> products</span>{(category!=='All'||search) && <button onClick={()=>{setCategory('All');setSearch('');setSort('featured')}}>Clear filters <X size={13}/></button>}</div>
    <ProductGrid products={filtered}/>
  </main>
}
