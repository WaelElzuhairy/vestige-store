import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import products from '../data/products'
import ProductCard from '../components/ProductCard'

const CATEGORIES = ['Electronics', 'Clothing', 'Accessories', 'Home']

export default function Products() {
  const [searchParams] = useSearchParams()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategories, setSelectedCategories] = useState([])
  const [sortOrder, setSortOrder] = useState('none')
  const [filterOpen, setFilterOpen] = useState(false)

  // Sync category from URL on mount
  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat && CATEGORIES.includes(cat)) {
      setSelectedCategories([cat])
    }
  }, [])

  const toggleCategory = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    )
  }

  const filtered = useMemo(() => {
    let list = [...products]

    if (searchTerm) {
      const q = searchTerm.toLowerCase()
      list = list.filter((p) => p.name.toLowerCase().includes(q))
    }

    if (selectedCategories.length > 0) {
      list = list.filter((p) => selectedCategories.includes(p.category))
    }

    if (sortOrder === 'asc') list.sort((a, b) => a.price - b.price)
    if (sortOrder === 'desc') list.sort((a, b) => b.price - a.price)

    return list
  }, [searchTerm, selectedCategories, sortOrder])

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-12">
        <p className="text-[10px] tracking-widest uppercase text-muted mb-3">Browse</p>
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-ink">
          All Products
        </h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar filters */}
        <aside className="lg:w-56 flex-shrink-0">
          {/* Mobile toggle */}
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="lg:hidden flex items-center gap-2 text-xs tracking-widest uppercase font-medium text-ink border border-border px-4 py-3 mb-6 w-full justify-between"
          >
            Filters
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`w-4 h-4 transition-transform ${filterOpen ? 'rotate-180' : ''}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </button>

          <div className={`${filterOpen ? 'block' : 'hidden'} lg:block space-y-10`}>
            {/* Search */}
            <div>
              <p className="text-[10px] tracking-widest uppercase text-muted mb-4">Search</p>
              <input
                type="text"
                placeholder="Product name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border border-border bg-transparent px-3 py-2.5 text-xs text-ink placeholder:text-muted focus:outline-none focus:border-ink transition-colors"
              />
            </div>

            {/* Category */}
            <div>
              <p className="text-[10px] tracking-widest uppercase text-muted mb-4">Category</p>
              <div className="space-y-3">
                {CATEGORIES.map((cat) => (
                  <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => toggleCategory(cat)}
                      className="w-3.5 h-3.5 accent-ink"
                    />
                    <span className="text-xs text-ink-light group-hover:text-ink transition-colors">
                      {cat}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Sort */}
            <div>
              <p className="text-[10px] tracking-widest uppercase text-muted mb-4">Sort by price</p>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-full border border-border bg-cream px-3 py-2.5 text-xs text-ink focus:outline-none focus:border-ink transition-colors appearance-none cursor-pointer"
              >
                <option value="none">Default</option>
                <option value="asc">Price: Low to High</option>
                <option value="desc">Price: High to Low</option>
              </select>
            </div>

            {/* Reset */}
            {(selectedCategories.length > 0 || searchTerm || sortOrder !== 'none') && (
              <button
                onClick={() => { setSelectedCategories([]); setSearchTerm(''); setSortOrder('none') }}
                className="text-[10px] tracking-widest uppercase text-muted hover:text-ink transition-colors border-b border-border pb-0.5"
              >
                Clear filters
              </button>
            )}
          </div>
        </aside>

        {/* Product grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <p className="text-xs text-muted">{filtered.length} product{filtered.length !== 1 ? 's' : ''}</p>
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <p className="text-4xl font-black uppercase text-border mb-4">0</p>
              <p className="text-sm text-muted">No products match your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
