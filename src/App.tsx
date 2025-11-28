import React, { useState, useMemo } from 'react'
import { Link, Routes, Route } from 'react-router-dom'
import type { Product } from './types'
import { SAMPLE_PRODUCTS } from './data/sampleProducts'
import ProductList from './components/ProductList'
import ProductDetails from './components/ProductDetails'
import AddProductForm from './components/AddProductForm'
import Cart from './components/Cart'
import Background from './components/Background'

const App: React.FC = () => {
	const [products, setProducts] = useState<Product[]>(SAMPLE_PRODUCTS)
	const [cartIds, setCartIds] = useState<Record<string, number>>({})

	const addProduct = (p: Product) => {
		setProducts(prev => [p, ...prev])
	}

	const updateProductQuantity = (id: string, qty: number) => {
		setProducts(prev => prev.map(p => (p.id === id ? { ...p, quantity: qty } : p)))
	}

	const addToCart = (id: string) => {
		setCartIds(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }))
	}

	const removeFromCart = (id: string) => {
		setCartIds(prev => {
			const copy = { ...prev }
			if (!copy[id]) return prev
			copy[id] = copy[id] - 1
			if (copy[id] <= 0) delete copy[id]
			return copy
		})
	}

	const subtotalById = useMemo(() => {
		const map: Record<string, number> = {}
		products.forEach(p => (map[p.id] = p.price * (cartIds[p.id] || 0)))
		return map
	}, [products, cartIds])

	const grandTotal = useMemo(() => {
		return Object.entries(subtotalById).reduce((acc, [, v]) => acc + v, 0)
	}, [subtotalById])

	return (
		<div className="app-container">
			<Background />
			<header className="header">
				<h1>
					<Link to="/">Smart Gadget E-Commerce</Link>
				</h1>
				<nav>
					<Link to="/">Products</Link>
					<Link to="/add" className="nav-create btn primary">Create Product</Link>
					<Link to="/cart">Cart ({Object.values(cartIds).reduce((a, b) => a + b, 0)})</Link>
				</nav>
			</header>

			<main>
				<Routes>
					<Route
						path="/"
						element={<ProductList products={products} onQtyChange={updateProductQuantity} onAddToCart={addToCart} />}
					/>
					<Route path="/product/:id" element={<ProductDetails products={products} onAddToCart={addToCart} />} />
					<Route path="/add" element={<AddProductForm onAdd={addProduct} />} />
					<Route
						path="/cart"
						element={<Cart products={products} cartIds={cartIds} addToCart={addToCart} removeFromCart={removeFromCart} grandTotal={grandTotal} />}
					/>
				</Routes>
			</main>

			<footer className="footer">© {new Date().getFullYear()} Smart Gadget E-Commerce</footer>
		</div>
	)
}

export default App