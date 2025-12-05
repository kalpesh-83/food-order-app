'use client'

import { useRouter } from 'next/navigation'

export default function FoodItemsPage() {
  const router = useRouter()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Food Items</h1>
        <button
          onClick={() => router.push('/hotel-owner/food-items/add')}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Add Food Item
        </button>
      </div>
      <p className="text-gray-600">Food items list will be displayed here.</p>
    </div>
  )
}

