import { createContext, useContext, useReducer, useEffect } from 'react'

const CartContext = createContext(null)

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find((item) => item.id === action.product.id)
      if (existing) {
        return state.map((item) =>
          item.id === action.product.id
            ? { ...item, quantity: item.quantity + action.qty }
            : item
        )
      }
      return [...state, { ...action.product, quantity: action.qty }]
    }
    case 'REMOVE':
      return state.filter((item) => item.id !== action.id)
    case 'UPDATE_QTY':
      if (action.qty < 1) return state.filter((item) => item.id !== action.id)
      return state.map((item) =>
        item.id === action.id ? { ...item, quantity: action.qty } : item
      )
    case 'CLEAR':
      return []
    default:
      return state
  }
}

function getInitialCart() {
  try {
    const saved = localStorage.getItem('vestige-cart')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [], getInitialCart)

  useEffect(() => {
    localStorage.setItem('vestige-cart', JSON.stringify(items))
  }, [items])

  const addToCart = (product, qty = 1) =>
    dispatch({ type: 'ADD', product, qty })

  const removeFromCart = (id) => dispatch({ type: 'REMOVE', id })

  const updateQuantity = (id, qty) => dispatch({ type: 'UPDATE_QTY', id, qty })

  const clearCart = () => dispatch({ type: 'CLEAR' })

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0)

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, totalCount, subtotal }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
