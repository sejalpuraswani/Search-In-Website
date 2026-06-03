from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="Search-In API")
api_router = APIRouter(prefix="/api")


# ------------------------- Models -------------------------
class ContactInquiryCreate(BaseModel):
    full_name: str = Field(..., min_length=1, max_length=120)
    work_email: EmailStr
    phone: Optional[str] = Field(default=None, max_length=40)
    company: Optional[str] = Field(default=None, max_length=160)
    service_interested: str = Field(..., min_length=1, max_length=80)
    project_budget: Optional[str] = Field(default=None, max_length=40)
    message: str = Field(..., min_length=10, max_length=4000)


class ContactInquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    full_name: str
    work_email: str
    phone: Optional[str] = None
    company: Optional[str] = None
    service_interested: str
    project_budget: Optional[str] = None
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# ------------------------- Routes -------------------------
@api_router.get("/")
async def root():
    return {"message": "Search-In API is running", "service": "search-in"}


@api_router.get("/health")
async def health():
    return {"status": "ok", "time": datetime.now(timezone.utc).isoformat()}


@api_router.post("/contact", response_model=ContactInquiry, status_code=201)
async def create_contact_inquiry(payload: ContactInquiryCreate):
    inquiry = ContactInquiry(**payload.model_dump())
    doc = inquiry.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    try:
        await db.contact_inquiries.insert_one(doc)
    except Exception:
        logging.exception("Failed to save contact inquiry")
        raise HTTPException(status_code=500, detail="Could not save inquiry. Please try again later.")
    return inquiry


@api_router.get("/contact", response_model=List[ContactInquiry])
async def list_contact_inquiries(limit: int = 100):
    cursor = db.contact_inquiries.find({}, {"_id": 0}).sort("created_at", -1).limit(min(limit, 500))
    items = await cursor.to_list(length=limit)
    for it in items:
        if isinstance(it.get("created_at"), str):
            try:
                it["created_at"] = datetime.fromisoformat(it["created_at"])
            except Exception:
                pass
    return items


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
