from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings

app = FastAPI(
    title=settings.PROJECT_NAME,
    version="0.1.0",
    openapi_url=f"{settings.API_V1_STR}/openapi.json"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Food Order App API"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

# Include routers
from app.api.v1.auth import router as auth_router
from app.api.v1.customer import router as customer_router
from app.api.v1.hotel_owner import router as hotel_owner_router
from app.api.v1.admin import router as admin_router

app.include_router(auth_router, prefix=f"{settings.API_V1_STR}/auth", tags=["auth"])
app.include_router(customer_router, prefix=f"{settings.API_V1_STR}/customer", tags=["customer"])
app.include_router(hotel_owner_router, prefix=f"{settings.API_V1_STR}/hotel-owner", tags=["hotel-owner"])
app.include_router(admin_router, prefix=f"{settings.API_V1_STR}/admin", tags=["admin"])

