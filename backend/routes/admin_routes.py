from fastapi import APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBasic, HTTPBasicCredentials
from passlib.context import CryptContext
import secrets
from datetime import datetime, timedelta
from typing import Optional
import jwt
import os

router = APIRouter(prefix="/api/admin", tags=["admin"])
security = HTTPBasic()
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# This will be imported from server.py
db = None

def set_db(database):
    global db
    db = database

# Secret key for JWT (in production, use environment variable)
SECRET_KEY = os.environ.get("JWT_SECRET", "your-secret-key-change-in-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24  # 24 hours

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

@router.post("/setup")
async def setup_admin(username: str, password: str):
    """First-time admin setup"""
    # Check if admin already exists
    existing_admin = await db.admin_users.find_one({})
    if existing_admin:
        raise HTTPException(status_code=400, detail="Admin already exists")
    
    # Create admin user
    hashed_password = get_password_hash(password)
    admin_user = {
        "username": username,
        "password": hashed_password,
        "createdAt": datetime.utcnow()
    }
    
    await db.admin_users.insert_one(admin_user)
    
    return {"message": "Admin user created successfully"}

@router.post("/login")
async def login(credentials: HTTPBasicCredentials = Depends(security)):
    """Admin login"""
    admin = await db.admin_users.find_one({"username": credentials.username})
    
    if not admin or not verify_password(credentials.password, admin["password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Basic"},
        )
    
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": credentials.username}, expires_delta=access_token_expires
    )
    
    return {"access_token": access_token, "token_type": "bearer"}

@router.post("/change-password")
async def change_password(username: str, old_password: str, new_password: str):
    """Change admin password"""
    admin = await db.admin_users.find_one({"username": username})
    
    if not admin or not verify_password(old_password, admin["password"]):
        raise HTTPException(status_code=400, detail="Invalid credentials")
    
    new_hashed_password = get_password_hash(new_password)
    
    await db.admin_users.update_one(
        {"username": username},
        {"$set": {"password": new_hashed_password}}
    )
    
    return {"message": "Password changed successfully"}

@router.get("/check-setup")
async def check_admin_setup():
    """Check if admin user exists"""
    admin = await db.admin_users.find_one({})
    return {"setupComplete": admin is not None}