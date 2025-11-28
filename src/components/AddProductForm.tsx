import React, { useState } from 'react'
import type { Product } from '../types'
import Notification from './Notification'

interface AddProductFormProps {
	onAdd: (newProduct: Product) => void
}

const CATEGORIES = ['Headphones', 'Smartwatches', 'Keyboards', 'Mobile Accessories'] as const

const AddProductForm: React.FC<AddProductFormProps> = ({ onAdd }) => {
	const [form, setForm] = useState({
		name: '',
		category: CATEGORIES[0],
		description: '',
		specs: '',
		rating: '4.0',
		price: '0',
		quantity: '1',
		image: ''
	})

	const [showNotif, setShowNotif] = useState(false)

	const handleChange = (k: string, v: string) => setForm(prev => ({ ...prev, [k]: v }))

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()

		const isEmpty = Object.values(form).some(v => v === '')
		if (isEmpty) {
			alert('Please fill in all fields')
			return
		}

		const newProduct: Product = {
			id: Date.now().toString(),
			name: form.name,
			category: form.category as any,
			price: Number(form.price),
			quantity: Number(form.quantity),
			rating: Number(form.rating),
			image: form.image,
			description: form.description,
			specs: form.specs
		}

		onAdd(newProduct)

		setForm({ name: '', category: CATEGORIES[0], description: '', specs: '', rating: '4.0', price: '0', quantity: '1', image: '' })

		setShowNotif(true)
		setTimeout(() => setShowNotif(false), 1800)

		setShowNotif(true)
		setTimeout(() => setShowNotif(false), 1800)
	}

	return (
		<>
			<form className="add-form" onSubmit={handleSubmit}>
				<label>
					Name
					<input value={form.name} onChange={e => handleChange('name', e.target.value)} />
				</label>
				<label>
					Category
					<select value={form.category} onChange={e => handleChange('category', e.target.value)}>
						{CATEGORIES.map(c => (
							<option key={c} value={c}>
								{c}
							</option>
						))}
					</select>
				</label>
				<label>
					Price
					<input type="number" value={form.price} onChange={e => handleChange('price', e.target.value)} />
				</label>
				<label>
					Quantity
					<input type="number" value={form.quantity} onChange={e => handleChange('quantity', e.target.value)} />
				</label>
				<label>
					Rating
					<input type="number" step="0.1" value={form.rating} onChange={e => handleChange('rating', e.target.value)} />
				</label>
				<label>
					Image URL
					<input value={form.image} onChange={e => handleChange('image', e.target.value)} />
				</label>
				<label>
					Description
					<textarea value={form.description} onChange={e => handleChange('description', e.target.value)} />
				</label>
				<label>
					Specs
					<input value={form.specs} onChange={e => handleChange('specs', e.target.value)} />
				</label>

				<button type="submit" className="btn-submit">
					Add Product
				</button>
			</form>

			{showNotif && <Notification message="New product successfully added!" />}
		</>
	)
}

export default AddProductForm