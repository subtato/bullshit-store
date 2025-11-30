const features = [
  {
    icon: '✨',
    title: 'Premium Quality',
    description: 'Only the finest, most convincing bullshit available',
  },
  {
    icon: '🚀',
    title: 'Fast Delivery',
    description: 'Get your bullshit delivered instantly, no questions asked',
  },
  {
    icon: '💯',
    title: '100% Satisfaction',
    description: 'Guaranteed to meet or exceed your expectations',
  },
  {
    icon: '🔄',
    title: 'Easy Returns',
    description: 'Not satisfied? Return it for more bullshit!',
  },
]

export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
          Why Choose Our Bullshit?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 hover:shadow-lg transition-shadow"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

