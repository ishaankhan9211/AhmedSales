from fastapi import APIRouter, HTTPException, Depends
from datetime import datetime, timedelta
from jose import JWTError, jwt
from passlib.context import CryptContext
from models.admin import Admin, AdminLogin, AdminToken
from motor.motor_asyncio import AsyncIOMotorDatabase
from dependencies import get_db
import os

router = APIRouter(prefix="/admin", tags=["admin"])

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# JWT settings
SECRET_KEY = os.getenv("JWT_SECRET_KEY", "your-secret-key-change-in-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 1440  # 24 hours

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

def create_access_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

@router.post("/login", response_model=AdminToken)
async def admin_login(
    login_data: AdminLogin,
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Admin login endpoint"""
    admin = await db.admins.find_one({"email": login_data.email})
    
    if not admin or not verify_password(login_data.password, admin["passwordHash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    access_token = create_access_token(
        data={"sub": admin["email"], "id": admin["id"]}
    )
    
    return AdminToken(access_token=access_token)

@router.post("/create-admin")
async def create_admin(
    email: str,
    password: str,
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Create initial admin user - should be protected in production"""
    existing_admin = await db.admins.find_one({"email": email})
    if existing_admin:
        raise HTTPException(status_code=400, detail="Admin already exists")
    
    admin = Admin(
        email=email,
        passwordHash=get_password_hash(password)
    )
    
    await db.admins.insert_one(admin.dict())
    return {"message": "Admin created successfully", "email": email}
