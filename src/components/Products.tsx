import { ShoppingCart } from 'lucide-react'
import { Product } from '../types'

interface ProductsProps {
  onAddToCart: (id: string, name: string, price: number) => void
}

const products: Product[] = [
  {
    id: '1',
    name: 'Classic Bullshit',
    description: 'The original, time-tested formula. Perfect for everyday use.',
    price: 19.99,
    emoji: '💩',
    category: 'Classic',
  },
  {
    id: '2',
    name: 'Premium Corporate Bullshit',
    description: 'Extra convincing for boardrooms and meetings. Includes buzzwords.',
    price: 49.99,
    emoji: '💼',
    category: 'Corporate',
  },
  {
    id: '3',
    name: 'Political Bullshit',
    description: 'Carefully crafted for maximum impact. Comes with promises.',
    price: 99.99,
    emoji: '🗳️',
    category: 'Political',
  },
  {
    id: '4',
    name: 'Tech Startup Bullshit',
    description: 'AI-powered, blockchain-enabled, cloud-native. Disruptive.',
    price: 79.99,
    emoji: '🚀',
    category: 'Tech',
  },
  {
    id: '5',
    name: 'Relationship Bullshit',
    description: 'Smooth, convincing, and always gets you out of trouble.',
    price: 29.99,
    emoji: '💕',
    category: 'Personal',
  },
  {
    id: '6',
    name: 'Academic Bullshit',
    description: 'Peer-reviewed and properly cited. Sounds smart.',
    price: 59.99,
    emoji: '🎓',
    category: 'Academic',
  },
  {
    id: '7',
    name: 'Social Media Bullshit',
    description: 'Perfectly curated for maximum likes and engagement.',
    price: 39.99,
    emoji: '📱',
    category: 'Social',
  },
  {
    id: '8',
    name: 'Luxury Bullshit',
    description: 'The finest bullshit money can buy. Handcrafted by artisans.',
    price: 199.99,
    emoji: '✨',
    category: 'Luxury',
  },
]

export default function Products({ onAddToCart }: ProductsProps) {
  return (
    <section id="products" className="py-20 px-4">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
          Our Premium Collection
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <div key={product.id} className="card">
              <div className="p-6">
                <div className="text-6xl mb-4 text-center">{product.emoji}</div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-amber-600">
                    ${product.price.toFixed(2)}
                  </span>
                  <button
                    onClick={() =>
                      onAddToCart(product.id, product.name, product.price)
                    }
                    className="btn-primary flex items-center gap-2 text-sm py-2 px-4"
                  >
                    <ShoppingCart size={18} />
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

