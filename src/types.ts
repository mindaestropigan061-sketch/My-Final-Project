export type Category = 'Headphones' | 'Smartwatches' | 'Keyboards' | 'Mobile Accessories'


export interface Product {
id: string
name: string
category: Category
price: number
quantity: number
rating: number
image: string
description: string
specs: string
}