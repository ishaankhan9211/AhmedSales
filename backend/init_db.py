"""
Database initialization script
Populates database with initial products and creates admin user
"""
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from passlib.context import CryptContext
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Products data
WHOLESALE_PRODUCTS = [
    {
        "id": "salai-001",
        "name": "Salai (Indian Frankincense)",
        "category": "Resin",
        "description": "Premium quality Salai Guggul, also known as Indian Frankincense or Boswellia Serrata. Sourced from pristine forests, ideal for wholesale and export.",
        "displayImage": "https://images.unsplash.com/photo-1759065157550-fb1ea752584b",
        "realImages": [
            "https://images.unsplash.com/photo-1759065157550-fb1ea752584b",
            "https://images.unsplash.com/photo-1697684682406-7b91f30d62e8"
        ],
        "minOrder": "50 kg",
        "packaging": "Bulk packaging available",
        "uses": "Ayurvedic medicine, incense, aromatherapy",
        "isRetail": False,
        "available": True
    },
    {
        "id": "gond-002",
        "name": "Gond (Edible Gum)",
        "category": "Gum",
        "description": "Pure natural Gond (Gum Arabic) extracted from Acacia trees. High-quality edible gum suitable for food industry and traditional medicine.",
        "displayImage": "https://images.unsplash.com/photo-1751956542262-6b65367cca39",
        "realImages": [
            "https://images.unsplash.com/photo-1751956542262-6b65367cca39",
            "https://images.pexels.com/photos/28193191/pexels-photo-28193191.jpeg"
        ],
        "minOrder": "25 kg",
        "packaging": "Available in 25kg, 50kg bags",
        "uses": "Traditional sweets, ladoos, health supplements",
        "isRetail": False,
        "available": True
    },
    {
        "id": "gugle-003",
        "name": "Guggul (Commiphora Mukul)",
        "category": "Resin",
        "description": "Authentic Guggul resin from certified sources. Known for its medicinal properties and used extensively in Ayurvedic formulations.",
        "displayImage": "https://images.unsplash.com/photo-1667904498869-933d459ddb1f",
        "realImages": [
            "https://images.unsplash.com/photo-1667904498869-933d459ddb1f",
            "https://images.unsplash.com/photo-1730977806307-3351cb73a9b9"
        ],
        "minOrder": "10 kg",
        "packaging": "Sealed bags, custom packaging available",
        "uses": "Ayurvedic medicine, cholesterol management, weight loss formulations",
        "isRetail": False,
        "available": True
    },
    {
        "id": "honey-004",
        "name": "Pure Forest Honey",
        "category": "Honey",
        "description": "Raw, unprocessed forest honey collected from deep forest areas. 100% natural with no additives, rich in nutrients and minerals.",
        "displayImage": "https://images.unsplash.com/photo-1587049352851-8d4e89133924",
        "realImages": [
            "https://images.unsplash.com/photo-1587049352851-8d4e89133924",
            "https://images.unsplash.com/photo-1471943311424-646960669fbc"
        ],
        "minOrder": "20 kg",
        "packaging": "Bulk drums, bottles available",
        "uses": "Direct consumption, health supplements, natural sweetener",
        "isRetail": False,
        "available": True
    },
    {
        "id": "musli-005",
        "name": "Safed Musli",
        "category": "Herbs",
        "description": "Premium grade Safed Musli (Chlorophytum Borivilianum) roots. Highly valued in Ayurveda for its rejuvenating properties.",
        "displayImage": "https://images.unsplash.com/photo-1545840716-c82e9eec6930",
        "realImages": [
            "https://images.unsplash.com/photo-1545840716-c82e9eec6930",
            "https://images.unsplash.com/photo-1581600140682-d4e68c8cde32"
        ],
        "minOrder": "5 kg",
        "packaging": "Vacuum sealed bags",
        "uses": "Ayurvedic formulations, health supplements, vitality enhancement",
        "isRetail": False,
        "available": True
    }
]

RETAIL_PRODUCTS = [
    {
        "id": "retail-honey-001",
        "name": "Pure Forest Honey (500g)",
        "category": "Retail Honey",
        "description": "Premium packaged forest honey in convenient 500g bottle",
        "displayImage": "https://images.unsplash.com/photo-1605880980331-20a711b27338",
        "realImages": ["https://images.unsplash.com/photo-1605880980331-20a711b27338"],
        "minOrder": "1 bottle",
        "packaging": "Glass bottle",
        "uses": "Direct consumption, health benefits",
        "isRetail": True,
        "price": 450.0,
        "available": True
    },
    {
        "id": "retail-gond-002",
        "name": "Gond Ladoo Mix (250g)",
        "category": "Retail Gum",
        "description": "Ready-to-use Gond mix for making traditional ladoos",
        "displayImage": "https://images.pexels.com/photos/28193191/pexels-photo-28193191.jpeg",
        "realImages": ["https://images.pexels.com/photos/28193191/pexels-photo-28193191.jpeg"],
        "minOrder": "1 pack",
        "packaging": "Sealed packet",
        "uses": "Traditional ladoo preparation",
        "isRetail": True,
        "price": 320.0,
        "available": True
    },
    {
        "id": "retail-honey-002",
        "name": "Organic Honey Gift Pack (1kg)",
        "category": "Retail Honey",
        "description": "Premium gift packaging - perfect for special occasions",
        "displayImage": "https://images.unsplash.com/photo-1629240830845-e4a550a6bbde",
        "realImages": ["https://images.unsplash.com/photo-1629240830845-e4a550a6bbde"],
        "minOrder": "1 pack",
        "packaging": "Premium gift box",
        "uses": "Gifting, personal consumption",
        "isRetail": True,
        "price": 850.0,
        "available": True
    }
]

async def init_database():
    """Initialize database with products and admin user"""
    mongo_url = os.environ['MONGO_URL']
    client = AsyncIOMotorClient(mongo_url)
    db = client[os.environ['DB_NAME']]
    
    print("🔄 Initializing Ahmed Sales Database...")
    
    # Check if products already exist
    existing_products = await db.products.count_documents({})
    if existing_products > 0:
        print(f"⚠️  Database already has {existing_products} products. Skipping product initialization.")
    else:
        # Insert wholesale products
        print("📦 Adding wholesale products...")
        all_products = WHOLESALE_PRODUCTS + RETAIL_PRODUCTS
        result = await db.products.insert_many(all_products)
        print(f"✅ Added {len(result.inserted_ids)} products")
    
    # Check if admin exists
    existing_admin = await db.admins.find_one({"email": "admin@ahmedsales.com"})
    if existing_admin:
        print("⚠️  Admin user already exists. Skipping admin creation.")
    else:
        # Create default admin user
        print("👤 Creating default admin user...")
        admin_password = "admin123"  # Change this in production!
        admin_user = {
            "id": "admin-001",
            "email": "admin@ahmedsales.com",
            "passwordHash": pwd_context.hash(admin_password),
            "role": "admin"
        }
        await db.admins.insert_one(admin_user)
        print("✅ Admin user created")
        print(f"   Email: admin@ahmedsales.com")
        print(f"   Password: {admin_password}")
        print("   ⚠️  IMPORTANT: Change this password after first login!")
    
    client.close()
    print("\n✨ Database initialization complete!")
    print("\nAPI Endpoints Available:")
    print("  GET  /api/products          - Get all products")
    print("  GET  /api/products/wholesale - Get wholesale products")
    print("  GET  /api/products/retail   - Get retail products")
    print("  POST /api/inquiries         - Submit inquiry")
    print("  POST /api/admin/login       - Admin login")

if __name__ == "__main__":
    asyncio.run(init_database())
