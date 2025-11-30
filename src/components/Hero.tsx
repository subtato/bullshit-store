export default function Hero() {
  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative py-20 px-4 overflow-hidden">
      <div className="container mx-auto text-center relative z-10">
        <div className="inline-block mb-4">
          <span className="text-8xl animate-bounce-slow">💩</span>
        </div>
        <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 bg-clip-text text-transparent">
          Premium Quality Bullshit
        </h2>
        <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto">
          100% Authentic • Fresh Daily • Satisfaction Guaranteed
        </p>
        <button
          onClick={scrollToProducts}
          className="btn-primary text-lg px-8 py-4"
        >
          Shop Now
        </button>
      </div>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 text-6xl opacity-20 animate-pulse-slow">
          💩
        </div>
        <div className="absolute bottom-20 right-10 text-6xl opacity-20 animate-pulse-slow delay-1000">
          💩
        </div>
        <div className="absolute top-1/2 left-1/4 text-4xl opacity-20 animate-pulse-slow delay-500">
          💩
        </div>
      </div>
    </section>
  )
}

