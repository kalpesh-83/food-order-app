from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class PaymentConfigBase(BaseModel):
    gateway_name: str = "Razorpay"
    api_url: Optional[str] = None
    api_key: Optional[str] = None
    api_secret: Optional[str] = None
    username: Optional[str] = None
    password: Optional[str] = None
    qr_code_url: Optional[str] = None
    google_pay_qr_url: Optional[str] = None

class PaymentConfigUpdate(PaymentConfigBase):
    pass

class PaymentConfigResponse(PaymentConfigBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

class ServiceCostsBase(BaseModel):
    service_cost: float
    delivery_cost: float

class ServiceCostsUpdate(ServiceCostsBase):
    pass

class ServiceCostsResponse(ServiceCostsBase):
    id: int
    updated_by: Optional[int] = None
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

class PaymentInitiate(BaseModel):
    order_id: int
    amount: float
    currency: str = "INR"

class PaymentResponse(BaseModel):
    payment_id: str
    order_id: int
    amount: float
    status: str

