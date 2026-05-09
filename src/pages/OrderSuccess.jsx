import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function generateOrderId() {
  return 'SH-' + Math.random().toString(36).slice(2, 8).toUpperCase()
}

export default function OrderSuccess() {
  const { clearCart } = useCart()
  const orderId = generateOrderId()

  useEffect(() => {
    clearCart()
  }, [])

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-24">
      <div className="text-center max-w-md">
        {/* Check icon */}
        <div className="w-20 h-20 bg-ink rounded-full flex items-center justify-center mx-auto mb-10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8 text-cream"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <p className="text-[10px] tracking-widest uppercase text-muted mb-4">Order confirmed</p>
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-ink leading-tight mb-6">
          Thank You
        </h1>
        <p className="text-sm text-ink-light leading-relaxed mb-4">
          Your order has been placed successfully. You'll receive a confirmation email shortly.
        </p>
        <p className="text-[11px] tracking-widest uppercase text-muted mb-12">
          Order ID: <span className="text-ink font-semibold">{orderId}</span>
        </p>

        <Link
          to="/"
          className="inline-block bg-ink text-cream text-xs tracking-widest uppercase font-semibold px-10 py-4 hover:bg-ink-light transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}
