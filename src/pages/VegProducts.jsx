import ShopPage from '../components/ShopPage'
import { vegProducts } from '../data/products'
export default function VegProducts(){return <ShopPage title="Fresh Vegetables & Fruits" subtitle="Healthy choices, fresh from the farm." products={vegProducts} categories={['All','Vegetables','Leafy Vegetables','Root Vegetables','Fresh Fruits','Organic Products']}/>}
