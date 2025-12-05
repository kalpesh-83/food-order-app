'use client'

export default function HotelFoodItemsPage({ params }: { params: { id: string } }) {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Food Items</h1>
      <p className="text-gray-600">Hotel ID: {params.id}</p>
      <p className="mt-4">Food items list will be displayed here.</p>
    </div>
  )
}

