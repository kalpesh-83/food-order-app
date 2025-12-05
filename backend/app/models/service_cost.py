from sqlalchemy import Column, Integer, ForeignKey, Numeric, DateTime
from sqlalchemy.sql import func
from app.utils.database import Base

class ServiceCost(Base):
    __tablename__ = "service_costs"

    id = Column(Integer, primary_key=True, index=True)
    service_cost = Column(Numeric(10, 2), nullable=False)
    delivery_cost = Column(Numeric(10, 2), nullable=False)
    updated_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

