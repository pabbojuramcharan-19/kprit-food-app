import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
export const useCart = () => useContext(CartContext)

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('freshcart-cart') || '{}') }
    catch { return {} }
  })
  const [toast, setToast] = useState('')
  useEffect(() => { localStorage.setItem('freshcart-cart', JSON.stringify(items)) }, [items])
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 2200)
    return () => clearTimeout(timer)
  }, [toast])

  const add = product => {
    setItems(prev => ({ ...prev, [product.id]: { product, quantity: (prev[product.id]?.quantity || 0) + 1 } }))
    setToast(`${product.name} added to cart`)
  }
  const update = (id, quantity) => setItems(prev => {
    const next = { ...prev }
    if (quantity <= 0) delete next[id]
    else next[id] = { ...next[id], quantity }
    return next
  })
  const remove = id => setItems(prev => { const next = { ...prev }; delete next[id]; return next })
  const clear = () => setItems({})
  const cartItems = Object.values(items)
  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const value = useMemo(() => ({ items, cartItems, count, subtotal, add, update, remove, clear, toast }), [items, count, subtotal, toast])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
