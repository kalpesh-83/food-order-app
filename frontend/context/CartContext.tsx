'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { CartItem } from '@/types'
import api from '@/lib/api'

interface CartContextType {
  cartItems: CartItem[]
  addToCart: (foodItemId: number, quantity: number) => Promise<void>
  updateQuantity: (foodItemId: number, quantity: number) => Promise<void>
  removeFromCart: (foodItemId: number) => Promise<void>
  clearCart: () => void
  getTotal: () => number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  useEffect(() => {
    loadCart()
  }, [])

  const loadCart = async () => {
    try {
      const response = await api.get('/customer/cart')
      setCartItems(response.data.cart_items || [])
    } catch (error) {
      console.error('Failed to load cart:', error)
    }
  }

  const addToCart = async (foodItemId: number, quantity: number) => {
    try {
      await api.post('/customer/cart', { food_item_id: foodItemId, quantity })
      await loadCart()
    } catch (error) {
      console.error('Failed to add to cart:', error)
      throw error
    }
  }

  const updateQuantity = async (foodItemId: number, quantity: number) => {
    try {
      await api.put(`/customer/cart/${foodItemId}`, { quantity })
      await loadCart()
    } catch (error) {
      console.error('Failed to update cart:', error)
      throw error
    }
  }

  const removeFromCart = async (foodItemId: number) => {
    try {
      await api.delete(`/customer/cart/${foodItemId}`)
      await loadCart()
    } catch (error) {
      console.error('Failed to remove from cart:', error)
      throw error
    }
  }

  const clearCart = () => {
    setCartItems([])
  }

  const getTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + (item.food_item?.price || 0) * item.quantity
    }, 0)
  }

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      getTotal
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

