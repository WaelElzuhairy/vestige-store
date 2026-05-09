import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import products from '../data/products'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const product = products.find((p) => p.id === Number(id))

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <p className="text-4xl font-black uppercase text-border mb-4">404</p>
        <p className="text-sm text-muted mb-8">Product not found.</p>
        <Link to="/products" className="text-xs tracking-widest uppercase underline text-ink">
          Back to products
        </Link>
      </div>
    )
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const handleAddToCart = () => {
    addToCart(product, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2500)
  }

  const stars = [1, 2, 3, 4, 5]

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-[10px] tracking-widest uppercase text-muted mb-12">
        <Link to="/" className="hover:text-ink transition-colors">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-ink transition-colors">Products</Link>
        <span>/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      {/* Main layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        {/* Image */}
        <div className="aspect-square bg-gray-100 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center">
          <span className="text-[10px] tracking-widest uppercase text-muted mb-4 inline-block">
            {product.category}
          </span>
          <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-ink leading-tight mb-6">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center gap-1">
              {stars.map((star) => (
                <svg
                  key={star}
                  xmlns="http://www.w3.org/2000/svg"
                  className={`w-4 h-4 ${star <= Math.round(product.rating) ? 'text-ink' : 'text-border'}`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-muted">{product.rating} out of 5</span>
          </div>

          <p className="text-2xl font-semibold text-ink mb-8">
            ${product.price.toFixed(2)}
          </p>

          <p className="text-sm text-ink-light leading-relaxed mb-10">
            {product.description}
          </p>

          {/* Quantity + Add */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-border">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center text-ink hover:bg-border/50 transition-colors"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-10 text-center text-sm font-medium text-ink">
                {qty}
              </span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="w-10 h-10 flex items-center justify-center text-ink hover:bg-border/50 transition-colors"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className={`flex-1 h-10 text-xs tracking-widest uppercase font-semibold transition-all duration-300 ${
                added
                  ? 'bg-green-700 text-cream'
                  : 'bg-ink text-cream hover:bg-ink-light'
              }`}
            >
              {added ? '✓ Added to Cart' : 'Add to Cart'}
            </button>
          </div>

          <button
            onClick={() => { addToCart(product, qty); navigate('/cart') }}
            className="w-full h-10 text-xs tracking-widest uppercase font-semibold border border-ink text-ink hover:bg-ink hover:text-cream transition-colors duration-200"
          >
            Buy Now
          </button>

          {/* Meta */}
          <div className="mt-10 pt-8 border-t border-border space-y-2">
            <p className="text-[11px] text-muted">Free shipping on orders over $50</p>
            <p className="text-[11px] text-muted">30-day hassle-free returns</p>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section>
          <div className="mb-10">
            <p className="text-[10px] tracking-widest uppercase text-muted mb-3">More from</p>
            <h2 className="text-2xl font-black uppercase tracking-tight text-ink">{product.category}</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
