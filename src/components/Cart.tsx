import React, { useState } from 'react'
import type { Product } from '../types'
import Notification from './Notification'


const Cart: React.FC<{ products: Product[]; cartIds: Record<string, number>; addToCart:(id:string)=>void; removeFromCart:(id:string)=>void; grandTotal:number }> = ({ products, cartIds, addToCart, removeFromCart, grandTotal }) => {
	const [notif, setNotif] = useState<string | null>(null)

	const handleAdd = (id: string) => {
		const product = products.find(p => p.id === id)
		if (product) {
			addToCart(id)
			setNotif(`${product.name} quantity increased!`)
			setTimeout(() => setNotif(null), 1800)
		}
	}

	const handleRemove = (id: string) => {
		const product = products.find(p => p.id === id)
		if (product) {
			removeFromCart(id)
			setNotif(`${product.name} quantity decreased!`)
			setTimeout(() => setNotif(null), 1800)
		}
	}
const items = Object.entries(cartIds).map(([id, qty]) => {
const p = products.find(x => x.id === id)!
return { ...p, qty }
})


return (
<div className="cart">
<h2>Your Cart</h2>
{items.length === 0 && <p>Cart is empty.</p>}
{items.length > 0 && (
<table className="cart-table">
<thead>
<tr><th>Product</th><th>Price</th><th>Qty</th><th>Subtotal</th><th>Actions</th></tr>
</thead>
<tbody>
{items.map(i => (
<tr key={i.id}>
<td>{i.name}</td>
<td>₱{i.price.toFixed(2)}</td>
<td>{i.qty}</td>
<td>₱{(i.price * i.qty).toFixed(2)}</td>
<td>
<button onClick={()=>handleRemove(i.id)}>−</button>
<button onClick={()=>handleAdd(i.id)}>+</button>
</td>
</tr>
))}
</tbody>
</table>
)}


	<div className="grand-total">Grand Total: ₱{grandTotal.toFixed(2)}</div>

	{notif && <Notification message={notif} />}
</div>
)
}


export default Cart