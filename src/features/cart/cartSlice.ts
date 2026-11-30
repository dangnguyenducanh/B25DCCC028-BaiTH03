import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import type { CartItem, Product } from '../../types'

interface CartState {
  items: CartItem[]
}

const initialState: CartState = {
  items: [],
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const existing = state.items.find((item) => item.id === action.payload.id)
      if (existing) {
        existing.quantity += 1
      } else {
        state.items.push({ ...action.payload, quantity: 1 })
      }
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    updateQuantity: (state, action: PayloadAction<{ id: number; quantity: number }>) => {
      const { id, quantity } = action.payload
      if (quantity < 1) {
        state.items = state.items.filter((item) => item.id !== id)
        return
      }
      const existing = state.items.find((item) => item.id === id)
      if (existing) {
        existing.quantity = quantity
      }
    },
    clearCart: (state) => {
      state.items = []
    },
  },
})

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions

export const lineTotal = (item: CartItem) => (Math.round(item.price * 100) * item.quantity) / 100

export const selectCartItems = (state: RootState) => state.cart.items
export const selectCartCount = (state: RootState) =>
  state.cart.items.reduce((count, item) => count + item.quantity, 0)
export const selectCartTotal = (state: RootState) =>
  state.cart.items.reduce((cents, item) => cents + Math.round(item.price * 100) * item.quantity, 0) / 100
export const selectQuantityInCart = (state: RootState, id: number) =>
  state.cart.items.find((item) => item.id === id)?.quantity ?? 0

export default cartSlice.reducer
