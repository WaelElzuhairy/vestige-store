import { Link } from 'react-router-dom'
import products from '../data/products'
import ProductCard from '../components/ProductCard'

const categories = [
  { name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&h=600&fit=crop&q=80', desc: 'Tech that works for you' },
  { name: 'Clothing', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&h=600&fit=crop&q=80', desc: 'Effortless style' },
  { name: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop&q=80', desc: 'The finishing touch' },
  { name: 'Home', image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=800&h=600&fit=crop&q=80', desc: "Objects you'll love" },
]

export default function Home() {
  const featured = products.slice(0, 6)

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[90vh] bg-ink flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&h=900&fit=crop&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="text-[11px] tracking-ultra uppercase text-cream/50 mb-8">
            New Collection 2025
          </p>
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tight text-cream leading-none mb-8">
            Curated
            <br />
            <span className="italic font-light">Essentials</span>
          </h1>
          <p className="text-sm text-cream/60 max-w-sm mx-auto mb-12 leading-relaxed">
            Discover the perfect blend of form and function. Products made to last.
          </p>
          <Link
            to="/products"
            className="inline-block bg-cream text-ink text-xs tracking-widest uppercase font-semibold px-10 py-4 hover:bg-off-white transition-colors duration-200"
          >
            Shop Now
          </Link>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[10px] tracking-widest uppercase text-cream/30">Scroll</span>
          <div className="w-px h-12 bg-cream/20" />
        </div>
      </section>

      {/* Marquee strip */}
      <div className="bg-ink py-4 overflow-hidden">
        <div className="flex gap-12 animate-[marquee_20s_linear_infinite] whitespace-nowrap">
          {[...Array(4)].flatMap((_, outerIdx) =>
            ['Free Shipping Over $50', 'New Arrivals Weekly', '30-Day Returns', 'Sustainably Sourced'].map((text, i) => (
              <span key={`${outerIdx}-${i}`} className="text-[10px] tracking-widest uppercase text-cream/40 flex-shrink-0">
                {text}
                <span className="mx-6 text-cream/20">·</span>
              </span>
            ))
          )}
        </div>
      </div>

      {/* Featured products */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[10px] tracking-widest uppercase text-muted mb-3">Curated for you</p>
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-ink">
              Featured
            </h2>
          </div>
          <Link
            to="/products"
            className="text-xs tracking-widest uppercase text-muted hover:text-ink transition-colors border-b border-border pb-0.5"
          >
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="mb-12">
          <p className="text-[10px] tracking-widest uppercase text-muted mb-3">Browse by</p>
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-ink">
            Category
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/products?category=${cat.name}`}
              className="group relative aspect-[3/4] overflow-hidden bg-gray-100"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-ink/40 group-hover:bg-ink/55 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-[10px] tracking-widest uppercase text-cream/60 mb-1">{cat.desc}</p>
                <p className="text-base font-black uppercase tracking-tight text-cream">{cat.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Brand statement */}
      <section className="border-t border-border py-24 px-6 text-center">
        <p className="text-[11px] tracking-widest uppercase text-muted mb-6">Our promise</p>
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-ink max-w-4xl mx-auto leading-none">
          Quality
          <br />
          <span className="italic font-light">without compromise</span>
        </h2>
      </section>
    </div>
  )
}
