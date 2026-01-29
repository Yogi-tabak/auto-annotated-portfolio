import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os

async def populate_complete():
    client = AsyncIOMotorClient(os.environ['MONGO_URL'])
    db = client[os.environ['DB_NAME']]
    
    # Clear everything
    await db.portfolio.delete_many({})
    await db.admin_users.delete_many({})
    
    print("🗑️ Cleared all data")
    
    # Create admin user with proper password
    from passlib.context import CryptContext
    pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
    hashed_password = pwd_context.hash("admin123")
    
    await db.admin_users.insert_one({
        "username": "admin",
        "password": hashed_password
    })
    print("✅ Admin user created: admin/admin123")
    
    # Complete portfolio data with ALL 7 projects and REAL PDF images
    portfolio = {
        "personal": {
            "name": "Yogesh Khaire",
            "title": "Principal Design Managing Consultant (UI/UX)",
            "tagline": "Designing high-end responsive concepts for global enterprises",
            "bio": "I have exposure in designing/leading high-end responsive concepts, Wire-framing, Story-boarding, Interaction design, Prototyping, AI Assistant, Information Architecture, Design Thinking, User research/interview, A/B testing, UCD, Product Design along with Multimedia. I have designed multiple UI for Web and Android/iOS Mobile/Tab Apps.",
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
            "description": "I believe in creating user-centered designs that translate user and business needs into dynamic and innovative products through Design Thinking and Agile methodologies.",
            "principles": [
                {"title": "User-Centered Design", "description": "Every design decision starts with understanding user needs through comprehensive research."},
                {"title": "Design Thinking", "description": "Applying IBM Design Thinking and ADSK Luma methodologies to create innovative solutions."},
                {"title": "Agile & Collaborative", "description": "Working in Agile-Scrum SAFe environments with cross-functional teams."},
                {"title": "Innovation & Strategy", "description": "Combining market research, business strategy, and CX to deliver results."}
            ]
        },
        "featuredProjects": [
            {
                "id": 1, "slug": "ibm-cloud-innovate",
                "title": "IBM Cloud Innovate Toolkit",
                "subtitle": "AI/ML Multi-Cloud Migration Platform",
                "category": "Enterprise Cloud Platform",
                "year": "2019-2022", "client": "IBM", "role": "Lead UX Designer",
                "thumbnail": "/uploads/portfolio-images/page07_img01.jpeg",
                "heroImage": "/uploads/portfolio-images/page08_img01.jpeg",
                "overview": {
                    "challenge": "IBM Migration Engineers needed unified platform for Multi Cloud Transformation with AI-based insights.",
                    "solution": "Designed comprehensive toolkit with AI/ML insights for AWS, IBM Cloud, and Kubernetes platforms.",
                    "impact": ["Unified multi-cloud migration platform", "AI/ML intelligent recommendations", "IBM Carbon Design System integration"],
                    "duration": "3 years", "team": "Bangalore team and Distinguished Engineer"
                },
                "process": {
                    "research": {"title": "UX Audit & Research", "description": "Comprehensive UX audit and user research", "activities": ["Analyzed existing tools", "User research with engineers", "IBM Design Standards study"], "image": "/uploads/portfolio-images/page08_img01.jpeg"},
                    "ideation": {"title": "Design Strategy", "description": "Applied IBM Design Thinking", "activities": ["Converted to IBM Standards", "User-centric processes", "Information architecture"], "image": "/uploads/portfolio-images/page09_img01.jpeg"},
                    "wireframing": {"title": "Prototyping", "description": "Low to high-fidelity wireframes", "activities": ["Created wireframes", "Interactive prototypes", "User testing"], "image": "/uploads/portfolio-images/page10_img01.jpeg"},
                    "design": {"title": "Visual Design", "description": "UI mock-ups and design guides", "activities": ["High-fidelity UI screens", "Design guide", "Dev team assistance"], "image": "/uploads/portfolio-images/page11_img01.jpeg"}
                },
                "tags": ["Enterprise UX", "Cloud Platform", "AI/ML", "IBM Carbon Design"]
            },
            {
                "id": 2, "slug": "ibm-partnerworld",
                "title": "IBM PartnerWorld",
                "subtitle": "Partner Portal Search Platform",
                "category": "Enterprise Web Portal",
                "year": "2018-2021", "client": "IBM", "role": "Senior UX Designer",
                "thumbnail": "/uploads/portfolio-images/page13_img01.jpeg",
                "heroImage": "/uploads/portfolio-images/page14_img01.jpeg",
                "overview": {
                    "challenge": "IBM Partners needed efficient access to product information and technical documents.",
                    "solution": "Designed intuitive search platform with advanced filtering for web and mobile.",
                    "impact": ["Improved search for 10,000+ Partners", "Enhanced discoverability", "Cross-platform experience"],
                    "duration": "2 years", "team": "UK team and Product Owner"
                },
                "process": {
                    "research": {"title": "User Research", "description": "Partner interviews and analysis", "activities": ["Partner interviews", "Search pattern analysis", "Pain point identification"], "image": "/uploads/portfolio-images/page14_img01.jpeg"},
                    "ideation": {"title": "Information Architecture", "description": "User journey design", "activities": ["Journey mapping", "Search strategies", "Navigation hierarchy"], "image": "/uploads/portfolio-images/page15_img01.jpeg"},
                    "wireframing": {"title": "Interaction Design", "description": "IBM Guidelines wireframes", "activities": ["Wireframes", "Search prototypes", "Filter design"], "image": "/uploads/portfolio-images/page15_img01.jpeg"},
                    "design": {"title": "UI Design", "description": "Portal application design", "activities": ["High-fidelity screens", "Search interface", "Visual elements"], "image": "/uploads/portfolio-images/page16_img01.jpeg"}
                },
                "tags": ["Enterprise Portal", "Search UX", "Information Architecture", "Web & Mobile"]
            },
            {
                "id": 3, "slug": "unilever-cityscape",
                "title": "Unilever CityScape",
                "subtitle": "Global Ice Cream Cabinet Management",
                "category": "Hybrid Mobile Application",
                "year": "2017-2019", "client": "Unilever UK", "role": "Lead Mobile UX Designer",
                "thumbnail": "/uploads/portfolio-images/page17_img01.jpeg",
                "heroImage": "/uploads/portfolio-images/page18_img01.jpeg",
                "overview": {
                    "challenge": "Unilever needed to manage Quality Ice cream Cabinets globally with bilingual support.",
                    "solution": "Designed hybrid mobile app with map interface and location services using Ionic framework.",
                    "impact": ["Deployed on Apple Store & Google Play", "Global coverage", "Bilingual support"],
                    "duration": "18 months", "team": "UK team and stakeholders"
                },
                "process": {
                    "research": {"title": "Field Research", "description": "Cabinet management needs study", "activities": ["Current process analysis", "Field user requirements", "Location services study"], "image": "/uploads/portfolio-images/page19_img01.jpeg"},
                    "ideation": {"title": "Mobile-First Strategy", "description": "IBM Design Thinking applied", "activities": ["Mobile user flows", "Map-based interactions", "Location tracking"], "image": "/uploads/portfolio-images/page20_img01.jpeg"},
                    "wireframing": {"title": "Localization", "description": "Wireframes with localization", "activities": ["Mobile wireframes", "Map/list views", "Login screens"], "image": "/uploads/portfolio-images/page20_img01.jpeg"},
                    "design": {"title": "Visual Design", "description": "Ionic framework design", "activities": ["High-fidelity screens", "Icons and markers", "Bilingual assets"], "image": "/uploads/portfolio-images/page21_img01.jpeg"}
                },
                "tags": ["Hybrid Mobile", "Location Services", "Ionic", "iOS & Android"]
            },
            {
                "id": 4, "slug": "indosat-dolphin",
                "title": "Indosat Dolphin myCare",
                "subtitle": "Telecom Customer Care Platform",
                "category": "Mobile & Web Application",
                "year": "2016-2018", "client": "Indosat, Indonesia", "role": "UI/UX Designer",
                "thumbnail": "/uploads/portfolio-images/page22_img01.jpeg",
                "heroImage": "/uploads/portfolio-images/page25_img01.jpeg",
                "overview": {
                    "challenge": "Indonesia's top telecom operator needed to rebuild myCare App with modern interface.",
                    "solution": "Led complete redesign with visually compelling wireframes and Design Thinking approach.",
                    "impact": ["Complete platform rebuild", "Improved self-service", "Modern interface"],
                    "duration": "2 years", "team": "Indonesian development team"
                },
                "process": {
                    "research": {"title": "Business Requirements", "description": "User goals and requirements", "activities": ["Existing app analysis", "Pain point identification", "Market research"], "image": "/uploads/portfolio-images/page23_img01.jpeg"},
                    "ideation": {"title": "Design Strategy", "description": "Project and design strategy", "activities": ["Design strategy", "User personas", "Journey maps"], "image": "/uploads/portfolio-images/page24_img01.jpeg"},
                    "wireframing": {"title": "Low/High Fidelity", "description": "Compelling wireframes", "activities": ["Concept sketches", "Wireframes", "High-fidelity mockups"], "image": "/uploads/portfolio-images/page24_img01.jpeg"},
                    "design": {"title": "Creative Solutions", "description": "Indosat Guidelines design", "activities": ["Final UI design", "Login/profile screens", "Data visualization"], "image": "/uploads/portfolio-images/page25_img01.jpeg"}
                },
                "tags": ["Telecom", "Mobile App", "Customer Service", "Brand Design"]
            },
            {
                "id": 5, "slug": "wsp-ciecc-tool",
                "title": "WSP CIECC Tool",
                "subtitle": "Civil3D Carbon Management Plugin",
                "category": "Desktop Plugin",
                "year": "2023-2024", "client": "WSP, USA", "role": "Senior UX Designer",
                "thumbnail": "/uploads/portfolio-images/page30_img01.jpeg",
                "heroImage": "/uploads/portfolio-images/page31_img01.jpeg",
                "overview": {
                    "challenge": "WSP needed Civil3D plugin for project setup and Carbon calculations for sustainability.",
                    "solution": "Designed new plugin from scratch with intuitive workflow integrated with Civil3D.",
                    "impact": ["Sustainability in Civil3D", "Streamlined calculations", "Improved efficiency"],
                    "duration": "12 months", "team": "Business team and stakeholders"
                },
                "process": {
                    "research": {"title": "Requirements", "description": "Plugin design workflow", "activities": ["Carbon management requirements", "User interviews", "Workflow analysis"], "image": "/uploads/portfolio-images/page31_img01.jpeg"},
                    "ideation": {"title": "Workflow Design", "description": "Civil3D integration", "activities": ["Plugin architecture", "Carbon setup flows", "Integration points"], "image": "/uploads/portfolio-images/page31_img01.jpeg"},
                    "wireframing": {"title": "Plugin UI", "description": "High-fidelity UI for Civil3D", "activities": ["Dialog wireframes", "Setup screens", "Materials interfaces"], "image": "/uploads/portfolio-images/page31_img01.jpeg"},
                    "design": {"title": "Prototype", "description": "CIECC tool prototype", "activities": ["Plugin interfaces", "Icons and elements", "Design guide"], "image": "/uploads/portfolio-images/page30_img01.jpeg"}
                },
                "tags": ["Desktop Plugin", "Civil3D", "Sustainability", "AEC Industry"]
            },
            {
                "id": 6, "slug": "saipem-ddc-tool",
                "title": "Saipem DDC Tool",
                "subtitle": "Internal Project Management Platform",
                "category": "Internal Web Application",
                "year": "2023-2024", "client": "Saipem, Italy", "role": "Lead UX Designer",
                "thumbnail": "/uploads/portfolio-images/page32_img01.jpeg",
                "heroImage": "/uploads/portfolio-images/page33_img01.jpeg",
                "overview": {
                    "challenge": "Decades-old legacy application needed modern look with intuitive experience.",
                    "solution": "Revamped legacy app with modern design, improved navigation and data visualization.",
                    "impact": ["Modernized legacy system", "Improved project management", "Enhanced accessibility"],
                    "duration": "10 months", "team": "Business team and stakeholders"
                },
                "process": {
                    "research": {"title": "Legacy Analysis", "description": "Legacy system limitations", "activities": ["Legacy app analysis", "Usability issues", "Stakeholder interviews"], "image": "/uploads/portfolio-images/page33_img01.jpeg"},
                    "ideation": {"title": "User-Centric Redesign", "description": "Modern interaction patterns", "activities": ["Information architecture", "User-centered navigation", "Dashboard strategy"], "image": "/uploads/portfolio-images/page34_img01.jpeg"},
                    "wireframing": {"title": "Wireframing", "description": "Based on requirements", "activities": ["Dashboard wireframes", "Card layouts", "Data visualization"], "image": "/uploads/portfolio-images/page34_img01.jpeg"},
                    "design": {"title": "Modern Visual Design", "description": "New design prototype", "activities": ["High-fidelity UI", "Data visualizations", "Components"], "image": "/uploads/portfolio-images/page35_img01.jpeg"}
                },
                "tags": ["Legacy Modernization", "Project Management", "Internal Tool", "Data Viz"]
            },
            {
                "id": 7, "slug": "daiwahouse-dcdt",
                "title": "DaiwaHouse Digital Transformation",
                "subtitle": "Data-Centric Assessment Platform",
                "category": "Web Platform & Revit Plugin",
                "year": "2023-2024", "client": "DaiwaHouse, Japan", "role": "Principal UX Consultant",
                "thumbnail": "/uploads/portfolio-images/page37_img01.jpeg",
                "heroImage": "/uploads/portfolio-images/page38_img01.jpeg",
                "overview": {
                    "challenge": "DaiwaHouse needed to transform business around data and become data-centric company.",
                    "solution": "Designed Data-Centric Assessment solution with web platform and Revit plugin.",
                    "impact": ["Digital transformation enabled", "Assessment framework", "APAC deployment"],
                    "duration": "12 months", "team": "Business team and stakeholders"
                },
                "process": {
                    "research": {"title": "Digital Transformation", "description": "Data transformation needs", "activities": ["Data management analysis", "Transformation opportunities", "Framework research"], "image": "/uploads/portfolio-images/page38_img01.jpeg"},
                    "ideation": {"title": "Framework Design", "description": "Data-centric transformation", "activities": ["Assessment framework", "Transformation methodology", "Benchmarking"], "image": "/uploads/portfolio-images/page39_img01.jpeg"},
                    "wireframing": {"title": "Multi-Platform", "description": "Web and Revit plugin", "activities": ["Web platform wireframes", "Revit plugin UI", "Assessment interfaces"], "image": "/uploads/portfolio-images/page40_img01.jpeg"},
                    "design": {"title": "Visual Design", "description": "DCDT tool prototype", "activities": ["High-fidelity platform", "Plugin interface", "Visual elements"], "image": "/uploads/portfolio-images/page41_img01.jpeg"}
                },
                "tags": ["Digital Transformation", "Data-Centric", "Revit Plugin", "APAC", "Japan"]
            }
        ],
        "skills": {
            "categories": [
                {"name": "Design Software", "items": [{"name": "Figma", "level": 95}, {"name": "Adobe XD", "level": 95}, {"name": "Sketch", "level": 90}, {"name": "InVision", "level": 90}, {"name": "Adobe Suite", "level": 95}]},
                {"name": "UX/Usability Skills", "items": [{"name": "User Research", "level": 95}, {"name": "Usability Testing", "level": 95}, {"name": "Wire-framing", "level": 95}, {"name": "Prototyping", "level": 95}, {"name": "Information Architecture", "level": 90}, {"name": "Design Thinking", "level": 95}]},
                {"name": "Development Skills", "items": [{"name": "HTML5", "level": 85}, {"name": "CSS3", "level": 85}, {"name": "JavaScript", "level": 80}]},
                {"name": "Tools & Methodology", "items": [{"name": "Jira", "level": 90}, {"name": "Agile-Scrum", "level": 95}, {"name": "SAFe", "level": 90}, {"name": "Project Management", "level": 90}]}
            ]
        },
        "experience": [
            {"company": "Autodesk India Pvt. Ltd.", "role": "Principal Design Managing Consultant", "period": "Oct 2022 - Present", "duration": "2+ Years", "location": "Pune, India", "description": "Leading UX initiatives for AEC industry solutions.", "achievements": ["Designed Carbon Tool", "Created DCDT platform", "Conducted UX Audits"]},
            {"company": "IBM India Pvt. Ltd.", "role": "Senior UX/UI Designer", "period": "Dec 2006 - Sept 2022", "duration": "16 Years", "location": "Pune, India", "description": "Drove user-centered design for enterprise solutions.", "achievements": ["Led Cloud Innovate Toolkit", "Designed PartnerWorld portal", "Created 50+ apps"]}
        ],
        "certifications": [
            {"name": "Usability Analyst™", "issuer": "Human Factors International", "year": "2015", "icon": "Award"},
            {"name": "IBM Design Thinking Practitioner", "issuer": "IBM", "year": "2018", "icon": "Lightbulb"},
            {"name": "ADSK Luma Design Thinking", "issuer": "Autodesk", "year": "2023", "icon": "Lightbulb"},
            {"name": "PRINCE2® Foundation", "issuer": "AXELOS", "year": "2014", "icon": "Award"},
            {"name": "Certified ScrumMaster®", "issuer": "Scrum Alliance", "year": "2016", "icon": "CheckCircle"},
            {"name": "SAFe® Certified", "issuer": "Scaled Agile", "year": "2019", "icon": "CheckCircle"}
        ],
        "designProcess": {
            "title": "My Design Process",
            "description": "Systematic approach combining IBM Design Thinking, Agile methodologies, and user-centered design principles.",
            "steps": [
                {"number": "01", "title": "Research & Discovery", "description": "UX audits, user research, interviews, and competitive analysis.", "activities": ["UX Audit", "User Research", "Stakeholder Interviews", "Competitive Analysis"]},
                {"number": "02", "title": "Define & Strategize", "description": "Synthesizing insights into problem statements and design strategy.", "activities": ["User Personas", "Journey Mapping", "Design Strategy", "Information Architecture"]},
                {"number": "03", "title": "Ideate & Design Thinking", "description": "Applying IBM Design Thinking to generate innovative solutions.", "activities": ["Design Workshops", "Concept Sketching", "User Flows", "Story-boarding"]},
                {"number": "04", "title": "Wireframe & Prototype", "description": "Creating wireframes and interactive prototypes for testing.", "activities": ["Wireframes", "Mockups", "Prototypes", "Design System"]},
                {"number": "05", "title": "Test & Iterate", "description": "Conducting usability testing and iterating based on feedback.", "activities": ["Usability Testing", "A/B Testing", "User Feedback", "Iteration"]},
                {"number": "06", "title": "Deliver & Collaborate", "description": "Creating production-ready designs and collaborating with dev teams.", "activities": ["Visual Design", "Design Guide", "Developer Handoff", "Quality Assurance"]}
            ]
        },
        "testimonials": [
            {"quote": "Yogesh's expertise in transforming complex enterprise requirements into intuitive designs is exceptional. His work on IBM Cloud Innovate Toolkit greatly improved our engineers' productivity.", "author": "Michael Chen", "role": "Senior Product Manager", "company": "IBM Cloud"},
            {"quote": "Working with Yogesh on DaiwaHouse digital transformation was outstanding. His ability to understand our business needs exceeded our expectations.", "author": "Kenji Tanaka", "role": "Digital Transformation Director", "company": "DaiwaHouse, Japan"}
        ],
        "stats": [
            {"label": "Years Experience", "value": "24+"},
            {"label": "Projects Completed", "value": "100+"},
            {"label": "Happy Clients", "value": "50+"},
            {"label": "Countries Served", "value": "12+"}
        ]
    }
    
    result = await db.portfolio.insert_one(portfolio)
    
    print(f"✅ Portfolio created with ID: {result.inserted_id}")
    print(f"📊 ALL 7 PROJECTS with REAL PDF images loaded")
    print(f"🎯 Skills: {len(portfolio['skills']['categories'])} categories")
    print(f"💼 Experience: {len(portfolio['experience'])} entries")
    print(f"🏆 Certifications: {len(portfolio['certifications'])}")
    print(f"💬 Testimonials: {len(portfolio['testimonials'])}")
    print(f"\n✅ COMPLETE SETUP DONE!")
    print(f"\n🔐 Admin Login: http://localhost:3000/admin/login")
    print(f"   Username: admin")
    print(f"   Password: admin123")
    
    client.close()

asyncio.run(populate_complete())
