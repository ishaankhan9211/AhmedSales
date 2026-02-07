from fastapi import APIRouter, HTTPException, Depends
from typing import List
from datetime import datetime
from models.product import Product, ProductCreate, ProductUpdate
from motor.motor_asyncio import AsyncIOMotorDatabase
from dependencies import get_db, verify_admin_token

router = APIRouter(prefix="/products", tags=["products"])

@router.get("/", response_model=List[Product])
async def get_all_products(db: AsyncIOMotorDatabase = Depends(get_db)):
    """Get all products (both wholesale and retail)"""
    products = await db.products.find().to_list(1000)
    return [Product(**product) for product in products]

@router.get("/wholesale", response_model=List[Product])
async def get_wholesale_products(db: AsyncIOMotorDatabase = Depends(get_db)):
    """Get only wholesale products"""
    products = await db.products.find({"isRetail": False}).to_list(1000)
    return [Product(**product) for product in products]

@router.get("/retail", response_model=List[Product])
async def get_retail_products(db: AsyncIOMotorDatabase = Depends(get_db)):
    """Get only retail products"""
    products = await db.products.find({"isRetail": True}).to_list(1000)
    return [Product(**product) for product in products]

@router.get("/{product_id}", response_model=Product)
async def get_product(product_id: str, db: AsyncIOMotorDatabase = Depends(get_db)):
    """Get a single product by ID"""
    product = await db.products.find_one({"id": product_id})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return Product(**product)

@router.post("/", response_model=Product)
async def create_product(
    product: ProductCreate,
    db: AsyncIOMotorDatabase = Depends(get_db),
    admin: dict = Depends(verify_admin_token)
):
    """Create a new product (Admin only)"""
    product_obj = Product(**product.dict())
    await db.products.insert_one(product_obj.dict())
    return product_obj

@router.put("/{product_id}", response_model=Product)
async def update_product(
    product_id: str,
    product_update: ProductUpdate,
    db: AsyncIOMotorDatabase = Depends(get_db),
    admin: dict = Depends(verify_admin_token)
):
    """Update a product (Admin only)"""
    existing_product = await db.products.find_one({"id": product_id})
    if not existing_product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    update_data = {k: v for k, v in product_update.dict().items() if v is not None}
    update_data["updatedAt"] = datetime.utcnow()
    
    await db.products.update_one(
        {"id": product_id},
        {"$set": update_data}
    )
    
    updated_product = await db.products.find_one({"id": product_id})
    return Product(**updated_product)

@router.delete("/{product_id}")
async def delete_product(
    product_id: str,
    db: AsyncIOMotorDatabase = Depends(get_db),
    admin: dict = Depends(verify_admin_token)
):
    """Delete a product (Admin only)"""
    result = await db.products.delete_one({"id": product_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")
    return {"message": "Product deleted successfully"}
