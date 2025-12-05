'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'

export default function HotelOwnerDashboard() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && (!user || user.role !== 'hotel_owner')) {
      router.push('/customer')
    }
  }, [user, loading])

  if (loading) {
    return <div className="p-8">Loading...</div>
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Hotel Owner Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          className="border rounded-lg p-6 hover:shadow-lg cursor-pointer"
          onClick={() => router.push('/hotel-owner/profile')}
        >
          <h2 className="text-xl font-semibold mb-2">Profile</h2>
          <p className="text-gray-600">Manage hotel profile</p>
        </div>
        <div
          className="border rounded-lg p-6 hover:shadow-lg cursor-pointer"
          onClick={() => router.push('/hotel-owner/food-items')}
        >
          <h2 className="text-xl font-semibold mb-2">Food Items</h2>
          <p className="text-gray-600">Manage food items</p>
        </div>
        <div
          className="border rounded-lg p-6 hover:shadow-lg cursor-pointer"
          onClick={() => router.push('/hotel-owner/orders')}
        >
          <h2 className="text-xl font-semibold mb-2">Orders</h2>
          <p className="text-gray-600">View orders</p>
        </div>
      </div>
    </div>
  )
}

