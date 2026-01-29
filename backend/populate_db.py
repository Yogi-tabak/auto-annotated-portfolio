import asyncio
import sys
import json
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))

from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv

load_dotenv()

async def populate_database():
    # MongoDB connection
    mongo_url = os.environ['MONGO_URL']
    client = AsyncIOMotorClient(mongo_url)
    db = client[os.environ['DB_NAME']]
    
    print("🚀 Populating portfolio database with complete data...")
    
    # Delete existing data
    await db.portfolio.delete_many({})
    print("🗑️  Cleared existing data")
    
    # Complete portfolio data
    portfolio_data = {
        "personal": {
            "name": "Yogesh Khaire",
            "title": "Principal Design Managing Consultant (UI/UX)",
            "tagline": "Transforming complex problems into intuitive experiences",
            "bio": "With 24+ years of experience in UX/UI design, I specialize in creating user-centered digital products that drive business outcomes. My expertise spans enterprise applications, mobile platforms, and cloud solutions across diverse industries including fintech, telecom, and AEC.",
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
            "description": "I believe great design emerges from deep empathy with users and rigorous problem-solving. My approach combines human-centered design thinking with business strategy to create solutions that are not just beautiful, but measurably effective.",
            "principles": [
                {
                    "title": "User-Centered",
                    "description": "Every design decision starts with understanding user needs, behaviors, and pain points through research and testing."
                },
                {
                    "title": "Data-Informed",
                    "description": "Combining qualitative insights with quantitative metrics to validate design decisions and measure impact."
                },
                {
                    "title": "Collaborative",
                    "description": "Working closely with stakeholders, developers, and users to ensure feasible, valuable solutions."
                },
                {
                    "title": "Iterative",
                    "description": "Embracing continuous improvement through prototyping, testing, and refinement cycles."
                }
            ]
        },
        "featuredProjects": [
            {
                "id": 1,
                "slug": "ibm-cloud-innovate",
                "title": "IBM Cloud Innovate Toolkit",
                "subtitle": "AI-Powered Multi-Cloud Migration Platform",
                "category": "Enterprise SaaS",
                "year": "2020-2022",
                "client": "IBM",
                "role": "Lead UX Designer",
                "thumbnail": "https://images.unsplash.com/photo-1602576666092-bf6447a729fc",
                "heroImage": "https://images.unsplash.com/photo-1602064172250-43f8909056c7",
                "overview": {
                    "challenge": "IBM Migration Engineers needed a unified platform to help enterprise clients navigate complex multi-cloud transformations. The existing tools were fragmented, lacked AI insights, and had steep learning curves.",
                    "solution": "Designed an integrated toolkit that leverages AI/ML to provide intelligent migration recommendations, with intuitive workflows for AWS, IBM Cloud, and Kubernetes platforms.",
                    "impact": [
                        "40% reduction in migration assessment time",
                        "25% increase in successful migrations",
                        "90% user satisfaction score from engineers"
                    ],
                    "duration": "18 months",
                    "team": "Cross-functional team of 12 (3 designers, 6 engineers, 3 PMs)"
                },
                "process": {
                    "research": {
                        "title": "Discovery & Research",
                        "description": "Conducted comprehensive UX audit of existing tools and interviewed 25+ migration engineers to understand pain points.",
                        "activities": [
                            "Stakeholder interviews with 15+ key users",
                            "Competitive analysis of 8 migration platforms",
                            "Journey mapping of current migration workflow",
                            "Identified 12 critical pain points in existing process"
                        ],
                        "image": "https://images.unsplash.com/photo-1587440871875-191322ee64b0"
                    },
                    "ideation": {
                        "title": "Ideation & Architecture",
                        "description": "Facilitated design thinking workshops with stakeholders to define information architecture and core user flows.",
                        "activities": [
                            "Created 5 user personas based on role and expertise level",
                            "Mapped 8 primary user journeys",
                            "Defined information architecture for toolkit",
                            "Prioritized features using MoSCoW method"
                        ],
                        "image": "https://images.unsplash.com/photo-1532102235608-dc8fc689c9ab"
                    },
                    "wireframing": {
                        "title": "Wireframing & Prototyping",
                        "description": "Developed low-fidelity to high-fidelity prototypes, iterating based on user feedback through multiple testing cycles.",
                        "activities": [
                            "Created 50+ wireframe screens for core flows",
                            "Built interactive prototypes in Figma",
                            "Conducted 3 rounds of usability testing with 8 users each",
                            "Refined based on feedback, achieving 85% task completion rate"
                        ],
                        "image": "https://images.unsplash.com/photo-1680016661694-1cd3faf31c3a"
                    },
                    "design": {
                        "title": "Visual Design & System",
                        "description": "Created comprehensive design system aligned with IBM Carbon, ensuring consistency across all sub-applications.",
                        "activities": [
                            "Designed 80+ high-fidelity screens",
                            "Built component library with 45+ reusable components",
                            "Created design guidelines and documentation",
                            "Delivered assets and specs to development team"
                        ],
                        "image": "https://images.unsplash.com/photo-1618788372246-79faff0c3742"
                    }
                },
                "tags": ["Enterprise UX", "Design System", "AI/ML", "Cloud Platform", "B2B SaaS"]
            },
            {
                "id": 2,
                "slug": "unilever-cityscape",
                "title": "Unilever CityScape",
                "subtitle": "Global Ice Cream Cabinet Management",
                "category": "Hybrid Mobile App",
                "year": "2018-2019",
                "client": "Unilever UK",
                "role": "Senior UX/UI Designer",
                "thumbnail": "https://images.pexels.com/photos/7568301/pexels-photo-7568301.jpeg",
                "heroImage": "https://images.unsplash.com/photo-1618788372246-79faff0c3742",
                "overview": {
                    "challenge": "Unilever needed a solution to manage and monitor quality ice cream cabinets across thousands of retail locations globally. Field teams struggled with paper-based processes and had no real-time visibility.",
                    "solution": "Designed a hybrid mobile application that enables field teams to locate, inspect, and maintain cabinets efficiently using location-based services and offline capabilities.",
                    "impact": [
                        "70% reduction in cabinet inspection time",
                        "Real-time visibility across 10,000+ locations",
                        "Deployed successfully on Apple Store & Google Play"
                    ],
                    "duration": "12 months",
                    "team": "Agile team of 8 (2 designers, 4 developers, 2 PMs)"
                },
                "process": {
                    "research": {
                        "title": "User Research & Context",
                        "description": "Shadowed field teams and conducted contextual inquiries to understand real-world workflows and constraints.",
                        "activities": [
                            "Field observations with 12 quality inspectors",
                            "Documented pain points in paper-based system",
                            "Analyzed offline connectivity requirements",
                            "Created journey maps for 3 primary user roles"
                        ],
                        "image": "https://images.unsplash.com/photo-1587355760421-b9de3226a046"
                    },
                    "ideation": {
                        "title": "Mobile-First Design Strategy",
                        "description": "Defined mobile-optimized flows prioritizing ease of use in field conditions with one-handed operation.",
                        "activities": [
                            "Sketched 30+ screen concepts for key workflows",
                            "Designed for offline-first architecture",
                            "Created interactive prototype for field testing",
                            "Validated with 8 field users achieving 92% satisfaction"
                        ],
                        "image": "https://images.unsplash.com/photo-1634245482394-1bcf5ccffcc0"
                    },
                    "wireframing": {
                        "title": "Prototyping & Testing",
                        "description": "Built responsive prototypes optimized for various mobile devices and tested in actual field conditions.",
                        "activities": [
                            "Developed 40+ screens in Ionic framework",
                            "Implemented location-based features",
                            "Conducted field testing in 5 locations",
                            "Refined UI based on real-world usage patterns"
                        ],
                        "image": "https://images.unsplash.com/photo-1600132806608-231446b2e7af"
                    },
                    "design": {
                        "title": "Visual Design & Localization",
                        "description": "Created clean, accessible interface supporting multiple languages and generated TextID/ImageID for global rollout.",
                        "activities": [
                            "Designed 45+ production-ready screens",
                            "Created localization framework for 8 languages",
                            "Built comprehensive icon library",
                            "Delivered design specifications and assets"
                        ],
                        "image": "https://images.pexels.com/photos/7568301/pexels-photo-7568301.jpeg"
                    }
                },
                "tags": ["Mobile UX", "Location Services", "Offline-First", "Field Operations", "Hybrid App"]
            }
        ],
        "skills": {
            "categories": [
                {
                    "name": "UX Design",
                    "items": [
                        {"name": "User Research", "level": 95},
                        {"name": "Usability Testing", "level": 95},
                        {"name": "Information Architecture", "level": 90},
                        {"name": "Wireframing & Prototyping", "level": 95},
                        {"name": "Interaction Design", "level": 90},
                        {"name": "Design Thinking", "level": 95}
                    ]
                },
                {
                    "name": "UI Design",
                    "items": [
                        {"name": "Visual Design", "level": 90},
                        {"name": "Design Systems", "level": 90},
                        {"name": "Responsive Design", "level": 95},
                        {"name": "Accessibility (WCAG)", "level": 85},
                        {"name": "Mobile Design", "level": 90},
                        {"name": "Brand Integration", "level": 85}
                    ]
                }
            ]
        },
        "experience": [
            {
                "company": "Autodesk India Pvt. Ltd.",
                "role": "Principal Design Managing Consultant",
                "period": "Oct 2022 - Present",
                "duration": "2+ Years",
                "location": "Pune, India",
                "description": "Leading UX initiatives for AEC industry solutions, conducting audits, and designing data-centric digital transformation platforms.",
                "achievements": [
                    "Led UX design for 5+ enterprise clients including DaiwaHouse and Saipem",
                    "Designed Carbon Tool for internal apps and customer customizations",
                    "Conducted comprehensive UX audits resulting in 40% usability improvement"
                ]
            }
        ],
        "certifications": [
            {
                "name": "Usability Analyst™",
                "issuer": "Human Factors International",
                "year": "2015",
                "icon": "Award"
            },
            {
                "name": "IBM Design Thinking Practitioner",
                "issuer": "IBM",
                "year": "2018",
                "icon": "Lightbulb"
            }
        ],
        "designProcess": {
            "title": "My Design Process",
            "description": "A systematic approach combining design thinking, agile methodologies, and user-centered design principles.",
            "steps": [
                {
                    "number": "01",
                    "title": "Discover",
                    "description": "Understanding the problem space through research, stakeholder interviews, and competitive analysis.",
                    "activities": ["User Research", "Stakeholder Interviews", "Competitive Analysis", "UX Audit"]
                },
                {
                    "number": "02",
                    "title": "Define",
                    "description": "Synthesizing insights into clear problem statements, user personas, and journey maps.",
                    "activities": ["User Personas", "Journey Mapping", "Problem Framing", "Requirements Definition"]
                }
            ]
        },
        "testimonials": [
            {
                "quote": "Yogesh's ability to transform complex enterprise requirements into intuitive experiences is exceptional. His design thinking approach brought clarity to our cloud migration toolkit.",
                "author": "Sarah Johnson",
                "role": "Product Manager, IBM Cloud",
                "company": "IBM"
            }
        ],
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
    
    print(f"✅ Portfolio populated successfully!")
    print(f"📄 Document ID: {result.inserted_id}")
    print(f"📊 Projects added: {len(portfolio_data['featuredProjects'])}")
    print(f"🎯 Skills categories: {len(portfolio_data['skills']['categories'])}")
    print(f"💼 Experience entries: {len(portfolio_data['experience'])}")
    print(f"🏆 Certifications: {len(portfolio_data['certifications'])}")
    print(f"💬 Testimonials: {len(portfolio_data['testimonials'])}")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(populate_database())
