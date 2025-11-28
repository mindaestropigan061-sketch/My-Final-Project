import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import type { Product } from '../types'
import Notification from './Notification'


const ProductDetails: React.FC<{ products: Product[]; onAddToCart: (id:string)=>void }> = ({ products, onAddToCart }) => {
	const [showNotif, setShowNotif] = useState(false)
	const navigate = useNavigate()
	const { id } = useParams()
	const product = products.find(p => p.id === id)

	const handleAdd = () => {
		onAddToCart(product!.id)
		setShowNotif(true)
		setTimeout(() => setShowNotif(false), 1800)
	}


if (!product) return <p>Product not found.</p>


return (
	<>
		<div className="details">
		<img src={product.image} alt={product.name} />
		<div className="details-body">
			<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
				<button className="btn secondary" onClick={() => navigate(-1)} aria-label="Go back">← Back</button>
				<h2 style={{ margin: 0, textAlign: 'right' }}>{product.name}</h2>
			</div>
<p className="price">₱{product.price.toFixed(2)}</p>
			<p className="rating">⭐ {product.rating.toFixed(1)}</p>
			<p>{product.description}</p>
			<p>
				<strong>Specs:</strong> {product.specs}
			</p>

			<div className="details-stock">
				<strong>Available:</strong> {product.quantity}
				{product.quantity <= 0 ? (
					<span className="stock-badge out" style={{ marginLeft: 10 }}>Out of stock</span>
				) : product.quantity <= 3 ? (
					<span className="stock-badge low" style={{ marginLeft: 10 }}>Low stock</span>
				) : (
					<span className="stock-badge in" style={{ marginLeft: 10 }}>In stock</span>
				)}

				<div className="stock-bar details-bar" aria-hidden>
					<div className="stock-fill" style={{ width: `${Math.min(100, (product.quantity / 20) * 100)}%` }} />
				</div>
			</div>

			<button className="btn primary" onClick={() => handleAdd()} disabled={product.quantity <= 0}>
				Add to Cart
			</button>
		</div>
	</div>

	{showNotif && product && <Notification message={`${product.name} added to cart!`} />}
	</>
)
}


export default ProductDetails