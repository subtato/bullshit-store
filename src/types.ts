export interface Product {
  id: string
  name: string
  description: string
  price: number
  emoji: string
  category: string
}

export interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
}

