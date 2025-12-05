'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'

export default function AdminDashboard() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) {
      router.push('/admin')
    }
  }, [user, loading])

  if (loading) {
    return <div className="p-8">Loading...</div>
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          className="border rounded-lg p-6 hover:shadow-lg cursor-pointer"
          onClick={() => router.push('/admin/service-costs')}
        >
          <h2 className="text-xl font-semibold mb-2">Service Costs</h2>
          <p className="text-gray-600">Manage service and delivery costs</p>
        </div>
        <div
          className="border rounded-lg p-6 hover:shadow-lg cursor-pointer"
          onClick={() => router.push('/admin/payment-config')}
        >
          <h2 className="text-xl font-semibold mb-2">Payment Config</h2>
          <p className="text-gray-600">Configure payment gateway settings</p>
        </div>
        <div
          className="border rounded-lg p-6 hover:shadow-lg cursor-pointer"
          onClick={() => router.push('/admin/orders')}
        >
          <h2 className="text-xl font-semibold mb-2">All Orders</h2>
          <p className="text-gray-600">View and manage all orders</p>
        </div>
        <div
          className="border rounded-lg p-6 hover:shadow-lg cursor-pointer"
          onClick={() => router.push('/admin/hotels')}
        >
          <h2 className="text-xl font-semibold mb-2">All Hotels</h2>
          <p className="text-gray-600">View all registered hotels</p>
        </div>
      </div>
    </div>
  )
}

