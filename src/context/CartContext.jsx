import { createContext, useContext, useReducer, useEffect } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'watch-explorer-cart'

// Reducer: cart ki saari actions yahan handle hoti hain
export function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find((i) => i.id === action.payload.id)
      if (existing) {
        return state.map((i) =>
          i.id === existing.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
      const { id, title, price, thumbnail } = action.payload
      return [...state, { id, title, price, thumbnail, quantity: 1 }]
    }
    case 'REMOVE':
      return state.filter((i) => i.id !== action.payload)
    case 'UPDATE_QTY': {
      const { id, quantity } = action.payload
      if (quantity < 1) return state.filter((i) => i.id !== id)
      return state.map((i) => (i.id === id ? { ...i, quantity } : i))
    }
    case 'CLEAR':
      return []
    default:
      return state
  }
}

// localStorage se initial cart load karna (page refresh ke baad bhi cart bacha rahe)
function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], loadCart)

  // Jab bhi cart change ho, localStorage mein save karo
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0)
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.quantity, 0)

  const value = {
    cart,
    totalItems,
    totalPrice,
    addToCart: (product) => dispatch({ type: 'ADD', payload: product }),
    removeFromCart: (id) => dispatch({ type: 'REMOVE', payload: id }),
    updateQuantity: (id, quantity) =>
      dispatch({ type: 'UPDATE_QTY', payload: { id, quantity } }),
    clearCart: () => dispatch({ type: 'CLEAR' }),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
