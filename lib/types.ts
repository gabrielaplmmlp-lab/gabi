export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  category: string
  inStock: boolean
}

export interface CartItem extends Product {
  quantity: number
}

export interface CustomerInfo {
  name: string
  phone: string
  address: string
}

export interface User {
  id: string
  email: string
  name: string
  phone: string
  address: string
}
