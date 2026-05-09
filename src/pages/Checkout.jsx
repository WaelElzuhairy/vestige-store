import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const initialForm = {
  fullName: '',
  email: '',
  address: '',
  city: '',
  phone: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
}

export default function Checkout() {
  const { items, subtotal } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)

  const shipping = subtotal >= 50 ? 0 : 5
  const total = subtotal + shipping

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/order-success')
  }

  const fieldClass =
    'w-full border border-border bg-transparent px-4 py-3 text-xs text-ink placeholder:text-muted focus:outline-none focus:border-ink transition-colors'

  const labelClass = 'block text-[10px] tracking-widest uppercase text-muted mb-2'

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-12">
        <p className="text-[10px] tracking-widest uppercase text-muted mb-3">Almost there</p>
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-ink">
          Checkout
        </h1>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Form */}
          <div className="lg:col-span-2 space-y-12">
            {/* Shipping info */}
            <section>
              <h2 className="text-sm font-black uppercase tracking-widest text-ink mb-8 pb-4 border-b border-border">
                Shipping Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={labelClass}>Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Jane Smith"
                    required
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    required
                    className={fieldClass}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass}>Address</label>
                  <input
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="123 Main Street, Apt 4B"
                    required
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>City</label>
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="New York"
                    required
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    required
                    className={fieldClass}
                  />
                </div>
              </div>
            </section>

            {/* Payment */}
            <section>
              <h2 className="text-sm font-black uppercase tracking-widest text-ink mb-8 pb-4 border-b border-border">
                Payment Details
              </h2>
              <div className="flex items-center gap-2 mb-6 p-3 bg-off-white border border-border">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                </svg>
                <p className="text-[10px] tracking-widest uppercase text-muted">
                  Secure · Encrypted · Demo only
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className={labelClass}>Card Number</label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={form.cardNumber}
                    onChange={handleChange}
                    placeholder="4242 4242 4242 4242"
                    maxLength={19}
                    required
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Expiry Date</label>
                  <input
                    type="text"
                    name="expiry"
                    value={form.expiry}
                    onChange={handleChange}
                    placeholder="MM / YY"
                    maxLength={7}
                    required
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>CVV</label>
                  <input
                    type="text"
                    name="cvv"
                    value={form.cvv}
                    onChange={handleChange}
                    placeholder="123"
                    maxLength={4}
                    required
                    className={fieldClass}
                  />
                </div>
              </div>
            </section>

            <button
              type="submit"
              className="w-full bg-ink text-cream text-xs tracking-widest uppercase font-semibold py-4 hover:bg-ink-light transition-colors"
            >
              Place Order · ${total.toFixed(2)}
            </button>
          </div>

          {/* Order summary */}
          <div>
            <div className="border border-border p-8 sticky top-24">
              <p className="text-[10px] tracking-widest uppercase text-muted mb-8">Order Summary</p>

              <div className="space-y-4 mb-8">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-12 h-12 bg-gray-100 overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-ink leading-tight line-clamp-2">{item.name}</p>
                      <p className="text-[10px] text-muted mt-0.5">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-xs font-medium text-ink flex-shrink-0">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-6 space-y-4">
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
                <div className="flex justify-between pt-4 border-t border-border">
                  <span className="text-sm font-semibold text-ink">Total</span>
                  <span className="text-sm font-semibold text-ink">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
