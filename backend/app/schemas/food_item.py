from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from decimal import Decimal
from app.models.food_item import FoodType

class FoodItemBase(BaseModel):
    name: str
    image_url: Optional[str] = None
    availability: bool = True
    food_type: FoodType
    description: Optional[str] = None
    price: Decimal

class FoodItemCreate(FoodItemBase):
    hotel_id: int

class FoodItemUpdate(BaseModel):
    name: Optional[str] = None
    image_url: Optional[str] = None
    availability: Optional[bool] = None
    food_type: Optional[FoodType] = None
    description: Optional[str] = None
    price: Optional[Decimal] = None

class FoodItemResponse(FoodItemBase):
    id: int
    hotel_id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

