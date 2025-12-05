from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
from decimal import Decimal
from app.models.order import OrderStatus, PaymentStatus

class OrderItem(BaseModel):
    food_item_id: int
    quantity: int
    price: Decimal

class OrderBase(BaseModel):
    delivery_address: str
    delivery_contact: str
    items: List[OrderItem]
    subtotal: Decimal
    service_cost: Decimal
    delivery_cost: Decimal
    grand_total: Decimal

class OrderCreate(OrderBase):
    hotel_id: int

class OrderResponse(OrderBase):
    id: int
    customer_id: int
    hotel_id: int
    payment_id: Optional[str] = None
    payment_status: PaymentStatus
    order_status: OrderStatus
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

