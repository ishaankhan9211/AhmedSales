from fastapi import APIRouter, HTTPException, Depends, BackgroundTasks
from typing import List
from models.inquiry import Inquiry, InquiryCreate, InquiryStatusUpdate
from motor.motor_asyncio import AsyncIOMotorDatabase
from dependencies import get_db, verify_admin_token
from utils.email_service import send_inquiry_email

router = APIRouter(prefix="/inquiries", tags=["inquiries"])

@router.post("/", response_model=Inquiry)
async def create_inquiry(
    inquiry: InquiryCreate,
    background_tasks: BackgroundTasks,
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Submit a new inquiry - sends email notification"""
    inquiry_obj = Inquiry(**inquiry.dict())
    await db.inquiries.insert_one(inquiry_obj.dict())
    
    # Send email notification in background
    background_tasks.add_task(
        send_inquiry_email,
        inquiry_obj.dict()
    )
    
    return inquiry_obj

@router.get("/", response_model=List[Inquiry])
async def get_all_inquiries(
    db: AsyncIOMotorDatabase = Depends(get_db),
    admin: dict = Depends(verify_admin_token)
):
    """Get all inquiries (Admin only)"""
    inquiries = await db.inquiries.find().sort("createdAt", -1).to_list(1000)
    return [Inquiry(**inquiry) for inquiry in inquiries]

@router.get("/{inquiry_id}", response_model=Inquiry)
async def get_inquiry(
    inquiry_id: str,
    db: AsyncIOMotorDatabase = Depends(get_db),
    admin: dict = Depends(verify_admin_token)
):
    """Get a single inquiry (Admin only)"""
    inquiry = await db.inquiries.find_one({"id": inquiry_id})
    if not inquiry:
        raise HTTPException(status_code=404, detail="Inquiry not found")
    return Inquiry(**inquiry)

@router.put("/{inquiry_id}/status", response_model=Inquiry)
async def update_inquiry_status(
    inquiry_id: str,
    status_update: InquiryStatusUpdate,
    db: AsyncIOMotorDatabase = Depends(get_db),
    admin: dict = Depends(verify_admin_token)
):
    """Update inquiry status (Admin only)"""
    if status_update.status not in ["pending", "contacted", "completed"]:
        raise HTTPException(status_code=400, detail="Invalid status")
    
    result = await db.inquiries.update_one(
        {"id": inquiry_id},
        {"$set": {"status": status_update.status}}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Inquiry not found")
    
    updated_inquiry = await db.inquiries.find_one({"id": inquiry_id})
    return Inquiry(**updated_inquiry)
