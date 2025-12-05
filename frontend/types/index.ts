export type UserRole = 'admin' | 'hotel_owner' | 'customer'

export interface User {
  id: number
  email: string
  role: UserRole
  created_at?: string
  updated_at?: string
}

export interface Token {
  access_token: string
  token_type: string
}

export interface Hotel {
  id: number
  owner_id: number
  name: string
  description: string
  contact_number: string
  onboarding_fee_paid: boolean
  food_items_count?: number
  created_at?: string
  updated_at?: string
}

export interface FoodItem {
  id: number
  hotel_id: number
  name: string
  image_url: string
  availability: boolean
  food_type: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks'
  description: string
  price: number
  created_at?: string
  updated_at?: string
}

export interface CartItem {
  food_item_id: number
  quantity: number
  food_item?: FoodItem
}

export interface Order {
  id: number
  customer_id: number
  hotel_id: number
  delivery_address: string
  delivery_contact: string
  items: Array<{
    food_item_id: number
    quantity: number
    price: number
  }>
  subtotal: number
  service_cost: number
  delivery_cost: number
  grand_total: number
  payment_id?: string
  payment_status: string
  order_status: 'pending' | 'confirmed' | 'preparing' | 'out_for_delivery' | 'delivered' | 'cancelled'
  created_at: string
  updated_at?: string
}

export interface PaymentConfig {
  id: number
  gateway_name: string
  api_url: string
  api_key: string
  qr_code_url?: string
  google_pay_qr_url?: string
}

export interface ServiceCosts {
  id: number
  service_cost: number
  delivery_cost: number
}
