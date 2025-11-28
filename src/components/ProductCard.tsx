import React, { useState } from 'react'
import type { Product } from '../types'
import { Link } from 'react-router-dom'
import Notification from './Notification'

interface ProductCardProps {
	product: Product
	onQtyChange?: (id: string, qty: number) => void
	onAddToCart: (id: string) => void
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [showNotif, setShowNotif] = useState(false)

  const handleAdd = () => {
    onAddToCart(product.id)
    setShowNotif(true)
    setTimeout(() => setShowNotif(false), 1800)
  }

  return (
		<div className="product-card">
			<Link to={`/product/${product.id}`}>
				<img src={product.image} className="product-img" alt={product.name} />
			</Link>
			<h3>{product.name}</h3>
			<p>₱{product.price.toFixed(2)}</p>
			<p className="rating">⭐ {product.rating.toFixed(1)}</p>

			<div className="stock-indicator">
				{product.quantity <= 0 ? (
					<span className="stock-badge out">Out of stock</span>
				) : product.quantity <= 3 ? (
					<span className="stock-badge low">Low stock</span>
				) : (
					<span className="stock-badge in">In stock</span>
				)}
				<div className="stock-bar" aria-hidden>
					<div className="stock-fill" style={{ width: `${Math.min(100, (product.quantity / 20) * 100)}%` }} />
				</div>
			</div>

			<div className="card-actions">
				<Link to={`/product/${product.id}`} className="btn secondary">View</Link>
				<button className="btn" onClick={handleAdd} disabled={product.quantity <= 0}>
					Add to Cart
				</button>
			</div>

			{showNotif && <Notification message={`${product.name} added to cart!`} />}
		</div>
	)
}

export default ProductCard