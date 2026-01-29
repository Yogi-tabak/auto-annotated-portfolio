from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime

class PersonalInfo(BaseModel):
    name: str
    title: str
    tagline: str
    bio: str
    email: str
    phone: str
    linkedin: str
    location: str
    yearsExperience: str
    projectsCompleted: str
    clientsSatisfied: str

class PhilosophyPrinciple(BaseModel):
    title: str
    description: str

class Philosophy(BaseModel):
    title: str
    description: str
    principles: List[PhilosophyPrinciple]

class ProjectProcess(BaseModel):
    title: str
    description: str
    activities: List[str]
    image: str

class ProjectOverview(BaseModel):
    challenge: str
    solution: str
    impact: List[str]
    duration: str
    team: str

class FullProcess(BaseModel):
    research: ProjectProcess
    ideation: ProjectProcess
    wireframing: ProjectProcess
    design: ProjectProcess

class Project(BaseModel):
    id: int
    slug: str
    title: str
    subtitle: str
    category: str
    year: str
    client: str
    role: str
    thumbnail: str
    heroImage: str
    overview: ProjectOverview
    process: FullProcess
    tags: List[str]

class Skill(BaseModel):
    name: str
    level: int

class SkillCategory(BaseModel):
    name: str
    items: List[Skill]

class Skills(BaseModel):
    categories: List[SkillCategory]

class Experience(BaseModel):
    company: str
    role: str
    period: str
    duration: str
    location: str
    description: str
    achievements: List[str]

class Certification(BaseModel):
    name: str
    issuer: str
    year: str
    icon: str

class ProcessStep(BaseModel):
    number: str
    title: str
    description: str
    activities: List[str]

class DesignProcess(BaseModel):
    title: str
    description: str
    steps: List[ProcessStep]

class Testimonial(BaseModel):
    quote: str
    author: str
    role: str
    company: str

class Stat(BaseModel):
    label: str
    value: str

class ColorScheme(BaseModel):
    primary: str = "#2563eb"  # blue-600
    secondary: str = "#0891b2"  # cyan-600
    accent: str = "#8b5cf6"  # violet-600
    background: str = "#ffffff"
    text: str = "#171717"  # neutral-900

class PortfolioData(BaseModel):
    personal: PersonalInfo
    philosophy: Philosophy
    featuredProjects: List[Project]
    skills: Skills
    experience: List[Experience]
    certifications: List[Certification]
    designProcess: DesignProcess
    testimonials: List[Testimonial]
    stats: List[Stat]
    colorScheme: Optional[ColorScheme] = ColorScheme()
    createdAt: Optional[datetime] = Field(default_factory=datetime.utcnow)
    updatedAt: Optional[datetime] = Field(default_factory=datetime.utcnow)

class AdminUser(BaseModel):
    username: str
    password: str  # This will be hashed
    createdAt: Optional[datetime] = Field(default_factory=datetime.utcnow)