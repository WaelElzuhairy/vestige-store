import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { items, removeFromCart, updateQuantity, subtotal } = useCart()
  const navigate = useNavigate()

  const shipping = subtotal >= 50 ? 0 : 5
  const total = subtotal + shipping

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <p className="text-[10px] tracking-widest uppercase text-muted mb-6">Your bag</p>
        <h1 className="text-5xl font-black uppercase tracking-tight text-border mb-8">Empty</h1>
        <p className="text-sm text-muted mb-10">You haven't added anything yet.</p>
        <Link
          to="/products"
          className="inline-block bg-ink text-cream text-xs tracking-widest uppercase font-semibold px-10 py-4 hover:bg-ink-light transition-colors"
        >
          Shop Now
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-12">
        <p className="text-[10px] tracking-widest uppercase text-muted mb-3">Your bag</p>
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-ink">
          Cart ({items.length})
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Items */}
        <div className="lg:col-span-2 space-y-0">
          {/* Header row */}
          <div className="hidden md:grid grid-cols-[auto_1fr_auto_auto] gap-6 pb-4 border-b border-border items-center">
            <div className="w-20" />
            <p className="text-[10px] tracking-widest uppercase text-muted">Product</p>
            <p className="text-[10px] tracking-widest uppercase text-muted text-center w-24">Qty</p>
            <p className="text-[10px] tracking-widest uppercase text-muted text-right w-20">Total</p>
          </div>

          {items.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-[auto_1fr] md:grid-cols-[auto_1fr_auto_auto] gap-4 md:gap-6 py-6 border-b border-border items-center"
            >
              {/* Image */}
              <Link to={`/products/${item.id}`} className="w-20 h-20 bg-gray-100 block overflow-hidden flex-shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </Link>

              {/* Name + remove */}
              <div className="min-w-0">
                <Link to={`/products/${item.id}`}>
                  <p className="text-sm font-medium text-ink leading-tight line-clamp-2 hover:underline">
                    {item.name}
                  </p>
                </Link>
                <p className="text-[10px] tracking-widest uppercase text-muted mt-1">
                  ${item.price.toFixed(2)} each
                </p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="mt-2 text-[10px] tracking-widest uppercase text-muted hover:text-ink transition-colors border-b border-border pb-0.5 md:hidden"
                >
                  Remove
                </button>
              </div>

              {/* Qty stepper */}
              <div className="flex items-center border border-border w-24 justify-self-center hidden md:flex">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-8 h-8 flex items-center justify-center text-ink hover:bg-border/50 transition-colors text-sm"
                >
                  −
                </button>
                <span className="flex-1 text-center text-xs font-medium text-ink">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center text-ink hover:bg-border/50 transition-colors text-sm"
                >
                  +
                </button>
              </div>

              {/* Subtotal + remove */}
              <div className="hidden md:flex flex-col items-end gap-2 w-20">
                <p className="text-sm font-semibold text-ink">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  aria-label="Remove item"
                  className="text-muted hover:text-ink transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Mobile qty + total */}
              <div className="col-span-2 md:hidden flex items-center justify-between">
                <div className="flex items-center border border-border">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 flex items-center justify-center text-sm text-ink"
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-xs font-medium">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center text-sm text-ink"
                  >
                    +
                  </button>
                </div>
                <p className="text-sm font-semibold text-ink">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div>
          <div className="border border-border p-8 sticky top-24">
            <p className="text-[10px] tracking-widest uppercase text-muted mb-8">Order Summary</p>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between">
                <span className="text-xs text-ink-light">Subtotal</span>
                <span className="text-xs font-medium text-ink">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-ink-light">Shipping</span>
                <span className="text-xs font-medium text-ink">
                  {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-[10px] text-muted">
                  Add ${(50 - subtotal).toFixed(2)} more for free shipping
                </p>
              )}
            </div>

            <div className="border-t border-border pt-6 mb-8">
              <div className="flex justify-between">
                <span className="text-sm font-semibold text-ink">Total</span>
                <span className="text-sm font-semibold text-ink">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-ink text-cream text-xs tracking-widest uppercase font-semibold py-4 hover:bg-ink-light transition-colors"
            >
              Proceed to Checkout
            </button>

            <Link
              to="/products"
              className="block text-center mt-4 text-[10px] tracking-widest uppercase text-muted hover:text-ink transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
