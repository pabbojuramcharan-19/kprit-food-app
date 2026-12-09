import { useState } from 'react'
import { Plus, Minus, Check } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { items, add, update } = useCart()
  const [failed, setFailed] = useState(false)
  const quantity = items[product.id]?.quantity || 0
  const discount = Math.round((1 - product.price / product.mrp) * 100)
  return <article className="product-card">
    <div className="product-photo">
      {!failed ? <img src={product.image} alt={product.name} loading="lazy" onError={()=>setFailed(true)}/> : <div className="image-fallback"><span>{product.name}</span></div>}
      {discount > 0 && <span className="discount-tag">{discount}% OFF</span>}
      <span className="veg-mark" title={product.group === 'veg' ? 'Vegetarian' : 'Non-vegetarian'}><i className={product.group === 'veg' ? 'veg-dot' : 'nonveg-dot'}/></span>
    </div>
    <div className="product-info"><span className="product-qty">{product.qty}</span><h3>{product.name}</h3><div className="product-bottom"><div><strong>₹{product.price}</strong><del>₹{product.mrp}</del></div>
      {quantity === 0 ? <button className="add-button" onClick={()=>add(product)}><Plus size={15}/> ADD</button> : <div className="quantity-control"><button onClick={()=>update(product.id,quantity-1)} aria-label="Decrease quantity"><Minus size={14}/></button><b>{quantity}</b><button onClick={()=>update(product.id,quantity+1)} aria-label="Increase quantity"><Plus size={14}/></button></div>}
    </div></div>
  </article>
}
