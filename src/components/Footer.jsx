import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-ink text-cream mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <p className="text-xl font-black tracking-ultra uppercase mb-4">Vestige</p>
            <p className="text-xs text-muted leading-relaxed max-w-48">
              Curated essentials for modern living. Quality without compromise.
            </p>
          </div>

          {/* Shop */}
          <div>
            <p className="text-[10px] tracking-widest uppercase text-muted mb-5">Shop</p>
            <ul className="space-y-3">
              {['All Products', 'Electronics', 'Clothing', 'Accessories', 'Home'].map((item) => (
                <li key={item}>
                  <Link
                    to={item === 'All Products' ? '/products' : `/products?category=${item}`}
                    className="text-xs text-cream/70 hover:text-cream transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-[10px] tracking-widest uppercase text-muted mb-5">Company</p>
            <ul className="space-y-3">
              {['About', 'Careers', 'Press', 'Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to="/" className="text-xs text-cream/70 hover:text-cream transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <p className="text-[10px] tracking-widest uppercase text-muted mb-5">Help</p>
            <ul className="space-y-3">
              {['Shipping', 'Returns', 'Size Guide', 'FAQ', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <Link to="/" className="text-xs text-cream/70 hover:text-cream transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-muted">
            © {new Date().getFullYear()} Vestige. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Instagram', 'Twitter', 'Pinterest'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-[11px] tracking-widest uppercase text-muted hover:text-cream transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
