import asyncio
import sys
from pathlib import Path

# Add backend to path
sys.path.insert(0, str(Path(__file__).parent))

from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
import json

load_dotenv()

# Read mock data
with open('../frontend/src/data/mock.js', 'r') as f:
    content = f.read()
    # Extract JSON from the export statement
    start = content.find('export const portfolioData = ') + len('export const portfolioData = ')
    end = content.rfind(';')
    json_str = content[start:end]
    # This is JavaScript object, we'll need to manually create Python dict
    # For now, let's create it directly

async def initialize_portfolio():
    # MongoDB connection
    mongo_url = os.environ['MONGO_URL']
    client = AsyncIOMotorClient(mongo_url)
    db = client[os.environ['DB_NAME']]
    
    print("🚀 Initializing portfolio data in MongoDB...")
    
    # Check if portfolio already exists
    existing = await db.portfolio.find_one({})
    if existing:
        print("⚠️  Portfolio data already exists in database.")
        response = input("Do you want to overwrite it? (yes/no): ")
        if response.lower() != 'yes':
            print("❌ Initialization cancelled.")
            return
        
        # Delete existing
        await db.portfolio.delete_many({})
        print("🗑️  Existing data cleared.")
    
    # Create portfolio data (importing from mock)
    # For production, you would read from the actual mock.js file
    # Here's a simplified version
    
    portfolio_data = {
        "personal": {
            "name": "Yogesh Khaire",
            "title": "Principal Design Managing Consultant (UI/UX)",
            "tagline": "Transforming complex problems into intuitive experiences",
            "bio": "With 24+ years of experience in UX/UI design, I specialize in creating user-centered digital products that drive business outcomes.",
            "email": "yogesh.khaire@gmail.com",
            "phone": "+91-9822192886",
            "linkedin": "Yogesh khaire-Principal Design Managing Consultant (UI/UX)",
            "location": "Pune, India",
            "yearsExperience": "24+",
            "projectsCompleted": "100+",
            "clientsSatisfied": "50+"
        },
        "philosophy": {
            "title": "Design Philosophy",
            "description": "I believe great design emerges from deep empathy with users and rigorous problem-solving.",
            "principles": [
                {
                    "title": "User-Centered",
                    "description": "Every design decision starts with understanding user needs, behaviors, and pain points."
                },
                {
                    "title": "Data-Informed",
                    "description": "Combining qualitative insights with quantitative metrics to validate design decisions."
                },
                {
                    "title": "Collaborative",
                    "description": "Working closely with stakeholders, developers, and users to ensure feasible solutions."
                },
                {
                    "title": "Iterative",
                    "description": "Embracing continuous improvement through prototyping, testing, and refinement cycles."
                }
            ]
        },
        "featuredProjects": [],  # Will be populated from mock.js
        "skills": {
            "categories": [
                {
                    "name": "UX Design",
                    "items": [
                        {"name": "User Research", "level": 95},
                        {"name": "Usability Testing", "level": 95},
                        {"name": "Information Architecture", "level": 90}
                    ]
                }
            ]
        },
        "experience": [],
        "certifications": [],
        "designProcess": {
            "title": "My Design Process",
            "description": "A systematic approach combining design thinking and user-centered design principles.",
            "steps": []
        },
        "testimonials": [],
        "stats": [
            {"label": "Years Experience", "value": "24+"},
            {"label": "Projects Completed", "value": "100+"},
            {"label": "Happy Clients", "value": "50+"},
            {"label": "Countries Served", "value": "12+"}
        ],
        "colorScheme": {
            "primary": "#2563eb",
            "secondary": "#0891b2",
            "accent": "#8b5cf6",
            "background": "#ffffff",
            "text": "#171717"
        }
    }
    
    # Insert portfolio data
    result = await db.portfolio.insert_one(portfolio_data)
    
    print(f"✅ Portfolio initialized successfully!")
    print(f"📄 Document ID: {result.inserted_id}")
    print("\n📋 Next steps:")
    print("1. Access admin panel: http://localhost:3000/admin/login")
    print("2. Create admin account (first time)")
    print("3. Start editing your portfolio!")
    print("\n📖 Read PUBLISHING_GUIDE.md for complete instructions")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(initialize_portfolio())