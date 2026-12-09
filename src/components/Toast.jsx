import { CheckCircle2 } from 'lucide-react'
import { useCart } from '../context/CartContext'
export default function Toast() {
  const { toast } = useCart()
  return toast ? <div className="toast"><CheckCircle2 size={18}/>{toast}</div> : null
}
