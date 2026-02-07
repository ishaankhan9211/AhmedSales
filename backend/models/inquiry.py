from pydantic import BaseModel, Field, EmailStr
from typing import Optional
from datetime import datetime
import uuid

class Inquiry(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    company: Optional[str] = None
    product: str
    quantity: Optional[str] = None
    message: str
    status: str = "pending"  # pending, contacted, completed
    createdAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        json_schema_extra = {
            "example": {
                "name": "John Doe",
                "email": "john@example.com",
                "phone": "+91 9876543210",
                "company": "ABC Traders",
                "product": "Honey",
                "quantity": "100 kg",
                "message": "Need bulk order for honey",
                "status": "pending"
            }
        }

class InquiryCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    company: Optional[str] = None
    product: str
    quantity: Optional[str] = None
    message: str

class InquiryStatusUpdate(BaseModel):
    status: str  # pending, contacted, completed
