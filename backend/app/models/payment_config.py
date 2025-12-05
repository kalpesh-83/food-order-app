from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func
from app.utils.database import Base

class PaymentConfig(Base):
    __tablename__ = "payment_config"

    id = Column(Integer, primary_key=True, index=True)
    gateway_name = Column(String, default="Razorpay")
    api_url = Column(String)
    api_key = Column(String)
    api_secret = Column(String)
    username = Column(String, nullable=True)
    password = Column(String, nullable=True)
    qr_code_url = Column(String, nullable=True)
    google_pay_qr_url = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

