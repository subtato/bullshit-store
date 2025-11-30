import { ShoppingCart } from 'lucide-react'

interface HeaderProps {
  cartCount: number
  onCartClick: () => void
}

export default function Header({ cartCount, onCartClick }: HeaderProps) {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-4xl animate-bounce-slow">💩</span>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              Bullshit Store
            </h1>
          </div>
          <nav className="flex items-center gap-6">
            <a
              href="#products"
              className="text-gray-700 hover:text-amber-600 font-medium transition-colors"
            >
              Products
            </a>
            <a
              href="#about"
              className="text-gray-700 hover:text-amber-600 font-medium transition-colors"
            >
              About
            </a>
            <button
              onClick={onCartClick}
              className="relative p-2 text-gray-700 hover:text-amber-600 transition-colors"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}

