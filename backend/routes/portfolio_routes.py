from fastapi import APIRouter, HTTPException, Depends, UploadFile, File
from typing import Optional
import os
from pathlib import Path
import shutil
import uuid
from datetime import datetime

router = APIRouter(prefix="/api/portfolio", tags=["portfolio"])

# This will be imported from server.py
db = None

def set_db(database):
    global db
    db = database

@router.get("/")
async def get_portfolio():
    """Get the current portfolio data"""
    portfolio = await db.portfolio.find_one({}, {"_id": 0})
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return portfolio

@router.put("/personal")
async def update_personal_info(data: dict):
    """Update personal information"""
    result = await db.portfolio.update_one(
        {},
        {"$set": {"personal": data, "updatedAt": datetime.utcnow()}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return {"message": "Personal info updated successfully"}

@router.put("/philosophy")
async def update_philosophy(data: dict):
    """Update design philosophy"""
    result = await db.portfolio.update_one(
        {},
        {"$set": {"philosophy": data, "updatedAt": datetime.utcnow()}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return {"message": "Philosophy updated successfully"}

@router.get("/projects")
async def get_projects():
    """Get all projects"""
    portfolio = await db.portfolio.find_one({}, {"_id": 0, "featuredProjects": 1})
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return portfolio.get("featuredProjects", [])

@router.get("/projects/{slug}")
async def get_project(slug: str):
    """Get a specific project by slug"""
    portfolio = await db.portfolio.find_one(
        {"featuredProjects.slug": slug},
        {"_id": 0, "featuredProjects.$": 1}
    )
    if not portfolio or not portfolio.get("featuredProjects"):
        raise HTTPException(status_code=404, detail="Project not found")
    return portfolio["featuredProjects"][0]

@router.put("/projects/{slug}")
async def update_project(slug: str, data: dict):
    """Update a specific project"""
    result = await db.portfolio.update_one(
        {"featuredProjects.slug": slug},
        {"$set": {"featuredProjects.$": data, "updatedAt": datetime.utcnow()}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Project not found")
    return {"message": "Project updated successfully"}

@router.post("/projects")
async def add_project(data: dict):
    """Add a new project"""
    result = await db.portfolio.update_one(
        {},
        {"$push": {"featuredProjects": data}, "$set": {"updatedAt": datetime.utcnow()}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return {"message": "Project added successfully"}

@router.delete("/projects/{slug}")
async def delete_project(slug: str):
    """Delete a project"""
    result = await db.portfolio.update_one(
        {},
        {"$pull": {"featuredProjects": {"slug": slug}}, "$set": {"updatedAt": datetime.utcnow()}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Project not found")
    return {"message": "Project deleted successfully"}

@router.put("/skills")
async def update_skills(data: dict):
    """Update skills"""
    result = await db.portfolio.update_one(
        {},
        {"$set": {"skills": data, "updatedAt": datetime.utcnow()}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return {"message": "Skills updated successfully"}

@router.put("/experience")
async def update_experience(data: list):
    """Update experience list"""
    result = await db.portfolio.update_one(
        {},
        {"$set": {"experience": data, "updatedAt": datetime.utcnow()}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return {"message": "Experience updated successfully"}

@router.put("/certifications")
async def update_certifications(data: list):
    """Update certifications"""
    result = await db.portfolio.update_one(
        {},
        {"$set": {"certifications": data, "updatedAt": datetime.utcnow()}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return {"message": "Certifications updated successfully"}

@router.put("/testimonials")
async def update_testimonials(data: list):
    """Update testimonials"""
    result = await db.portfolio.update_one(
        {},
        {"$set": {"testimonials": data, "updatedAt": datetime.utcnow()}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return {"message": "Testimonials updated successfully"}

@router.put("/design-process")
async def update_design_process(data: dict):
    """Update design process"""
    result = await db.portfolio.update_one(
        {},
        {"$set": {"designProcess": data, "updatedAt": datetime.utcnow()}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return {"message": "Design process updated successfully"}

@router.put("/colors")
async def update_color_scheme(data: dict):
    """Update color scheme"""
    result = await db.portfolio.update_one(
        {},
        {"$set": {"colorScheme": data, "updatedAt": datetime.utcnow()}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return {"message": "Color scheme updated successfully"}

@router.post("/upload-image")
async def upload_image(file: UploadFile = File(...)):
    """Upload an image and return the URL"""
    # Create uploads directory if it doesn't exist
    upload_dir = Path("/app/backend/uploads")
    upload_dir.mkdir(exist_ok=True)
    
    # Generate unique filename
    file_extension = file.filename.split(".")[-1]
    unique_filename = f"{uuid.uuid4()}.{file_extension}"
    file_path = upload_dir / unique_filename
    
    # Save file
    with file_path.open("wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    # Return URL (in production, this would be a CDN URL)
    file_url = f"/uploads/{unique_filename}"
    
    return {"url": file_url, "filename": unique_filename}

@router.post("/initialize")
async def initialize_portfolio(data: dict):
    """Initialize portfolio with default data (first time setup)"""
    existing = await db.portfolio.find_one({})
    if existing:
        raise HTTPException(status_code=400, detail="Portfolio already initialized")
    
    await db.portfolio.insert_one(data)
    return {"message": "Portfolio initialized successfully"}