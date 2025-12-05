'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { useCart } from '@/context/CartContext'

export default function CartPage() {
  const { user, loading: authLoading } = useAuth()
  const { cartItems, getTotal } = useCart()
  const router = useRouter()

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/customer')
    }
  }, [user, authLoading])

  if (authLoading) {
    return <div className="p-8">Loading...</div>
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">Your cart is empty.</p>
        </div>
      ) : (
        <div>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.food_item_id} className="border rounded-lg p-4">
                <p className="font-semibold">{item.food_item?.name}</p>
                <p className="text-gray-600">Quantity: {item.quantity}</p>
                <p className="text-gray-600">Price: ₹{item.food_item?.price}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 border-t pt-4">
            <p className="text-xl font-bold">Total: ₹{getTotal()}</p>
            <button
              onClick={() => router.push('/customer/delivery')}
              className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
            >
              Proceed to Delivery
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

