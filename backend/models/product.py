from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
import uuid

class Product(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    category: str
    description: str
    displayImage: str
    realImages: List[str] = []
    minOrder: str
    packaging: str
    uses: str
    isRetail: bool = False
    price: Optional[float] = None
    available: bool = True
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        json_schema_extra = {
            "example": {
                "name": "Salai (Indian Frankincense)",
                "category": "Resin",
                "description": "Premium quality Salai Guggul",
                "displayImage": "https://example.com/image.jpg",
                "realImages": ["https://example.com/real1.jpg"],
                "minOrder": "50 kg",
                "packaging": "Bulk packaging available",
                "uses": "Ayurvedic medicine, incense",
                "isRetail": False
            }
        }

class ProductCreate(BaseModel):
    name: str
    category: str
    description: str
    displayImage: str
    realImages: List[str] = []
    minOrder: str
    packaging: str
    uses: str
    isRetail: bool = False
    price: Optional[float] = None
    available: bool = True

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = None
    displayImage: Optional[str] = None
    realImages: Optional[List[str]] = None
    minOrder: Optional[str] = None
    packaging: Optional[str] = None
    uses: Optional[str] = None
    isRetail: Optional[bool] = None
    price: Optional[float] = None
    available: Optional[bool] = None
