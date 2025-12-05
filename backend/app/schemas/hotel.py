from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class HotelBase(BaseModel):
    name: str
    description: Optional[str] = None
    contact_number: Optional[str] = None

class HotelCreate(HotelBase):
    pass

class HotelUpdate(HotelBase):
    name: Optional[str] = None
    description: Optional[str] = None
    contact_number: Optional[str] = None

class HotelResponse(HotelBase):
    id: int
    owner_id: int
    onboarding_fee_paid: bool
    onboarding_payment_id: Optional[str] = None
    created_at: datetime
    updated_at: Optional[datetime] = None
    food_items_count: Optional[int] = None

    class Config:
        from_attributes = True

