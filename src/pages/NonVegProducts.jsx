import ShopPage from '../components/ShopPage'
import { nonVegProducts } from '../data/products'
export default function NonVegProducts(){return <ShopPage title="Fresh Meat & Seafood" subtitle="Quality cuts and fresh seafood for your kitchen." products={nonVegProducts} categories={['All','Chicken','Mutton','Fish','Seafood','Ready-to-Cook']} accent="red"/>}
