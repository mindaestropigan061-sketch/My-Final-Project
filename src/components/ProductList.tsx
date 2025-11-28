import React, { useState } from 'react'
import type { Product, Category } from '../types'
import ProductCard from './ProductCard.tsx'


const CATEGORIES: Category[] = ['Headphones', 'Smartwatches', 'Keyboards', 'Mobile Accessories']


const ProductList: React.FC<{ products: Product[]; onQtyChange: (id:string, qty:number)=>void; onAddToCart: (id:string)=>void }> = ({ products, onQtyChange, onAddToCart }) => {
const [filter, setFilter] = useState<string>('All')


const filtered = filter === 'All' ? products : products.filter(p => p.category === filter)


return (
<section className="product-list">
<div className="controls">
<label>Filter: </label>
<select value={filter} onChange={e=>setFilter(e.target.value)}>
<option value="All">All</option>
{CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
</select>
</div>


<div className="grid">
{filtered.map(p => (
<ProductCard key={p.id} product={p} onQtyChange={onQtyChange} onAddToCart={onAddToCart} />
))}
</div>
</section>
)
}


export default ProductList