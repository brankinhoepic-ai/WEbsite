from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Define Models
class Product(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    name_pt: str
    description: str
    description_pt: str
    price: float
    original_price: Optional[float] = None
    category: str
    image_url: str
    gender: str  # "male", "female", "unisex"
    is_featured: bool = False
    is_new: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Category(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    name: str
    name_pt: str
    image_url: str
    product_count: int = 0

# Sample product data
SAMPLE_PRODUCTS = [
    {
        "id": "1",
        "name": "Classic Leather Wallet",
        "name_pt": "Carteira de Couro Clássica",
        "description": "Premium Italian leather bifold wallet with RFID protection",
        "description_pt": "Carteira bifold de couro italiano premium com proteção RFID",
        "price": 289.90,
        "original_price": 349.90,
        "category": "wallet_men",
        "image_url": "https://images.unsplash.com/photo-1632274472865-015a1de0ddd0?w=600",
        "gender": "male",
        "is_featured": True,
        "is_new": False
    },
    {
        "id": "2",
        "name": "Executive Card Holder",
        "name_pt": "Porta Cartão Executivo",
        "description": "Slim leather card holder with magnetic closure",
        "description_pt": "Porta cartão slim de couro com fechamento magnético",
        "price": 149.90,
        "category": "card_holder",
        "image_url": "https://images.unsplash.com/photo-1632274472670-ff46dbd6d6fd?w=600",
        "gender": "unisex",
        "is_featured": True,
        "is_new": True
    },
    {
        "id": "3",
        "name": "Orient Automatic Watch",
        "name_pt": "Relógio Orient Automático",
        "description": "Japanese automatic movement with sapphire crystal",
        "description_pt": "Movimento automático japonês com cristal de safira",
        "price": 1299.90,
        "original_price": 1599.90,
        "category": "watch",
        "image_url": "https://images.unsplash.com/photo-1609629854007-f4322b442ee9?w=600",
        "gender": "male",
        "is_featured": True,
        "is_new": False
    },
    {
        "id": "4",
        "name": "Elegant Handbag",
        "name_pt": "Bolsa de Mão Elegante",
        "description": "Sophisticated leather handbag with gold accents",
        "description_pt": "Bolsa de couro sofisticada com detalhes dourados",
        "price": 899.90,
        "category": "handbag",
        "image_url": "https://images.unsplash.com/photo-1708944343429-8cff1da66744?w=600",
        "gender": "female",
        "is_featured": True,
        "is_new": True
    },
    {
        "id": "5",
        "name": "Gold Chain Bracelet",
        "name_pt": "Pulseira Corrente Dourada",
        "description": "18k gold plated stainless steel bracelet",
        "description_pt": "Pulseira de aço inoxidável banhada a ouro 18k",
        "price": 399.90,
        "category": "bracelet",
        "image_url": "https://images.unsplash.com/photo-1648370419255-b265731f6450?w=600",
        "gender": "unisex",
        "is_featured": True,
        "is_new": False
    },
    {
        "id": "6",
        "name": "Premium Women's Wallet",
        "name_pt": "Carteira Feminina Premium",
        "description": "Large capacity leather wallet with zipper compartment",
        "description_pt": "Carteira de couro com grande capacidade e compartimento com zíper",
        "price": 329.90,
        "original_price": 399.90,
        "category": "wallet_women",
        "image_url": "https://images.unsplash.com/photo-1608828201319-75b57bafab5a?w=600",
        "gender": "female",
        "is_featured": False,
        "is_new": True
    },
    {
        "id": "7",
        "name": "Minimalist Card Case",
        "name_pt": "Porta Cartão Minimalista",
        "description": "Ultra slim design for modern professionals",
        "description_pt": "Design ultra slim para profissionais modernos",
        "price": 129.90,
        "category": "card_holder",
        "image_url": "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
        "gender": "unisex",
        "is_featured": False,
        "is_new": False
    },
    {
        "id": "8",
        "name": "Orient Chronograph",
        "name_pt": "Relógio Orient Cronógrafo",
        "description": "Sport chronograph with leather strap",
        "description_pt": "Cronógrafo esportivo com pulseira de couro",
        "price": 1499.90,
        "category": "watch",
        "image_url": "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600",
        "gender": "male",
        "is_featured": False,
        "is_new": True
    },
    {
        "id": "9",
        "name": "Leather Shoulder Bag",
        "name_pt": "Bolsa de Ombro Couro",
        "description": "Versatile shoulder bag with adjustable strap",
        "description_pt": "Bolsa de ombro versátil com alça ajustável",
        "price": 749.90,
        "category": "handbag",
        "image_url": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
        "gender": "female",
        "is_featured": False,
        "is_new": False
    },
    {
        "id": "10",
        "name": "Leather Bracelet Set",
        "name_pt": "Kit Pulseiras de Couro",
        "description": "Set of 3 braided leather bracelets",
        "description_pt": "Kit com 3 pulseiras de couro trançado",
        "price": 199.90,
        "category": "bracelet",
        "image_url": "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600",
        "gender": "male",
        "is_featured": False,
        "is_new": False
    },
    {
        "id": "11",
        "name": "Compact Women's Wallet",
        "name_pt": "Carteira Feminina Compacta",
        "description": "Small elegant wallet for daily use",
        "description_pt": "Carteira pequena e elegante para uso diário",
        "price": 249.90,
        "category": "wallet_women",
        "image_url": "https://images.unsplash.com/photo-1606890658317-7d14490b76fd?w=600",
        "gender": "female",
        "is_featured": False,
        "is_new": False
    },
    {
        "id": "12",
        "name": "Executive Men's Wallet",
        "name_pt": "Carteira Masculina Executiva",
        "description": "Full grain leather wallet with coin pocket",
        "description_pt": "Carteira de couro legítimo com porta moedas",
        "price": 349.90,
        "category": "wallet_men",
        "image_url": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
        "gender": "male",
        "is_featured": False,
        "is_new": True
    }
]

CATEGORIES = [
    {
        "id": "wallet_men",
        "name": "Men's Wallets",
        "name_pt": "Carteiras Masculinas",
        "image_url": "https://images.unsplash.com/photo-1632274472865-015a1de0ddd0?w=600",
        "product_count": 2
    },
    {
        "id": "wallet_women",
        "name": "Women's Wallets",
        "name_pt": "Carteiras Femininas",
        "image_url": "https://images.unsplash.com/photo-1608828201319-75b57bafab5a?w=600",
        "product_count": 2
    },
    {
        "id": "card_holder",
        "name": "Card Holders",
        "name_pt": "Porta Cartões",
        "image_url": "https://images.unsplash.com/photo-1632274472670-ff46dbd6d6fd?w=600",
        "product_count": 2
    },
    {
        "id": "watch",
        "name": "Watches",
        "name_pt": "Relógios",
        "image_url": "https://images.unsplash.com/photo-1609629854007-f4322b442ee9?w=600",
        "product_count": 2
    },
    {
        "id": "handbag",
        "name": "Handbags",
        "name_pt": "Bolsas",
        "image_url": "https://images.unsplash.com/photo-1708944343429-8cff1da66744?w=600",
        "product_count": 2
    },
    {
        "id": "bracelet",
        "name": "Bracelets",
        "name_pt": "Pulseiras",
        "image_url": "https://images.unsplash.com/photo-1648370419255-b265731f6450?w=600",
        "product_count": 2
    }
]

# Routes
@api_router.get("/")
async def root():
    return {"message": "King & Queen API"}

@api_router.get("/products", response_model=List[dict])
async def get_products(
    category: Optional[str] = None,
    gender: Optional[str] = None,
    featured: Optional[bool] = None,
    new_arrivals: Optional[bool] = None
):
    products = SAMPLE_PRODUCTS.copy()
    
    if category:
        products = [p for p in products if p["category"] == category]
    if gender:
        products = [p for p in products if p["gender"] == gender or p["gender"] == "unisex"]
    if featured:
        products = [p for p in products if p.get("is_featured")]
    if new_arrivals:
        products = [p for p in products if p.get("is_new")]
    
    return products

@api_router.get("/products/{product_id}")
async def get_product(product_id: str):
    product = next((p for p in SAMPLE_PRODUCTS if p["id"] == product_id), None)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product

@api_router.get("/categories", response_model=List[dict])
async def get_categories():
    return CATEGORIES

@api_router.get("/featured-products", response_model=List[dict])
async def get_featured_products():
    return [p for p in SAMPLE_PRODUCTS if p.get("is_featured")]

@api_router.get("/new-arrivals", response_model=List[dict])
async def get_new_arrivals():
    return [p for p in SAMPLE_PRODUCTS if p.get("is_new")]

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
