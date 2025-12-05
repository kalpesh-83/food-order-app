'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import api from '@/lib/api'
import { Hotel } from '@/types'

export default function CustomerDashboard() {
  const { user, loading: authLoading } = useAuth()
  const [hotels, setHotels] = useState<Hotel[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/customer')
      return
    }
    if (user) {
      loadHotels()
    }
  }, [user, authLoading])

  const loadHotels = async () => {
    try {
      const response = await api.get('/customer/hotels')
      setHotels(response.data.hotels || [])
    } catch (error) {
      console.error('Failed to load hotels:', error)
    } finally {
      setLoading(false)
    }
  }

  if (authLoading || loading) {
    return <div className="p-8">Loading...</div>
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Available Hotels</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hotels.map((hotel) => (
          <div
            key={hotel.id}
            className="border rounded-lg p-6 hover:shadow-lg cursor-pointer"
            onClick={() => router.push(`/customer/hotels/${hotel.id}`)}
          >
            <h2 className="text-xl font-semibold mb-2">{hotel.name}</h2>
            <p className="text-gray-600 mb-2">{hotel.description}</p>
            <p className="text-sm text-gray-500">Contact: {hotel.contact_number}</p>
            <p className="text-sm text-indigo-600 mt-2">
              {hotel.food_items_count || 0} items available
            </p>
          </div>
        ))}
      </div>
      {hotels.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No hotels available at the moment.</p>
        </div>
      )}
    </div>
  )
}

