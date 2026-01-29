// Portfolio Data for Yogesh Khaire - UI/UX Designer

export const portfolioData = {
  personal: {
    name: "Yogesh Khaire",
    title: "Principal Design Managing Consultant (UI/UX)",
    tagline: "Transforming complex problems into intuitive experiences",
    bio: "With 24+ years of experience in UX/UI design, I specialize in creating user-centered digital products that drive business outcomes. My expertise spans enterprise applications, mobile platforms, and cloud solutions across diverse industries including fintech, telecom, and AEC.",
    email: "yogesh.khaire@gmail.com",
    phone: "+91-9822192886",
    linkedin: "Yogesh khaire-Principal Design Managing Consultant (UI/UX)",
    location: "Pune, India",
    yearsExperience: "24+",
    projectsCompleted: "100+",
    clientsSatisfied: "50+"
  },

  philosophy: {
    title: "Design Philosophy",
    description: "I believe great design emerges from deep empathy with users and rigorous problem-solving. My approach combines human-centered design thinking with business strategy to create solutions that are not just beautiful, but measurably effective.",
    principles: [
      {
        title: "User-Centered",
        description: "Every design decision starts with understanding user needs, behaviors, and pain points through research and testing."
      },
      {
        title: "Data-Informed",
        description: "Combining qualitative insights with quantitative metrics to validate design decisions and measure impact."
      },
      {
        title: "Collaborative",
        description: "Working closely with stakeholders, developers, and users to ensure feasible, valuable solutions."
      },
      {
        title: "Iterative",
        description: "Embracing continuous improvement through prototyping, testing, and refinement cycles."
      }
    ]
  },

  featuredProjects: [
    {
      id: 1,
      slug: "ibm-cloud-innovate",
      title: "IBM Cloud Innovate Toolkit",
      subtitle: "AI-Powered Multi-Cloud Migration Platform",
      category: "Enterprise SaaS",
      year: "2020-2022",
      client: "IBM",
      role: "Lead UX Designer",
      thumbnail: "https://images.unsplash.com/photo-1602576666092-bf6447a729fc",
      heroImage: "https://images.unsplash.com/photo-1602064172250-43f8909056c7",
      
      overview: {
        challenge: "IBM Migration Engineers needed a unified platform to help enterprise clients navigate complex multi-cloud transformations. The existing tools were fragmented, lacked AI insights, and had steep learning curves.",
        solution: "Designed an integrated toolkit that leverages AI/ML to provide intelligent migration recommendations, with intuitive workflows for AWS, IBM Cloud, and Kubernetes platforms.",
        impact: [
          "40% reduction in migration assessment time",
          "25% increase in successful migrations",
          "90% user satisfaction score from engineers"
        ],
        duration: "18 months",
        team: "Cross-functional team of 12 (3 designers, 6 engineers, 3 PMs)"
      },

      process: {
        research: {
          title: "Discovery & Research",
          description: "Conducted comprehensive UX audit of existing tools and interviewed 25+ migration engineers to understand pain points.",
          activities: [
            "Stakeholder interviews with 15+ key users",
            "Competitive analysis of 8 migration platforms",
            "Journey mapping of current migration workflow",
            "Identified 12 critical pain points in existing process"
          ],
          image: "https://images.unsplash.com/photo-1587440871875-191322ee64b0"
        },
        
        ideation: {
          title: "Ideation & Architecture",
          description: "Facilitated design thinking workshops with stakeholders to define information architecture and core user flows.",
          activities: [
            "Created 5 user personas based on role and expertise level",
            "Mapped 8 primary user journeys",
            "Defined information architecture for toolkit",
            "Prioritized features using MoSCoW method"
          ],
          image: "https://images.unsplash.com/photo-1532102235608-dc8fc689c9ab"
        },

        wireframing: {
          title: "Wireframing & Prototyping",
          description: "Developed low-fidelity to high-fidelity prototypes, iterating based on user feedback through multiple testing cycles.",
          activities: [
            "Created 50+ wireframe screens for core flows",
            "Built interactive prototypes in Figma",
            "Conducted 3 rounds of usability testing with 8 users each",
            "Refined based on feedback, achieving 85% task completion rate"
          ],
          image: "https://images.unsplash.com/photo-1680016661694-1cd3faf31c3a"
        },

        design: {
          title: "Visual Design & System",
          description: "Created comprehensive design system aligned with IBM Carbon, ensuring consistency across all sub-applications.",
          activities: [
            "Designed 80+ high-fidelity screens",
            "Built component library with 45+ reusable components",
            "Created design guidelines and documentation",
            "Delivered assets and specs to development team"
          ],
          image: "https://images.unsplash.com/photo-1618788372246-79faff0c3742"
        }
      },

      tags: ["Enterprise UX", "Design System", "AI/ML", "Cloud Platform", "B2B SaaS"]
    },

    {
      id: 2,
      slug: "unilever-cityscape",
      title: "Unilever CityScape",
      subtitle: "Global Ice Cream Cabinet Management",
      category: "Hybrid Mobile App",
      year: "2018-2019",
      client: "Unilever UK",
      role: "Senior UX/UI Designer",
      thumbnail: "https://images.pexels.com/photos/7568301/pexels-photo-7568301.jpeg",
      heroImage: "https://images.unsplash.com/photo-1618788372246-79faff0c3742",

      overview: {
        challenge: "Unilever needed a solution to manage and monitor quality ice cream cabinets across thousands of retail locations globally. Field teams struggled with paper-based processes and had no real-time visibility.",
        solution: "Designed a hybrid mobile application that enables field teams to locate, inspect, and maintain cabinets efficiently using location-based services and offline capabilities.",
        impact: [
          "70% reduction in cabinet inspection time",
          "Real-time visibility across 10,000+ locations",
          "Deployed successfully on Apple Store & Google Play"
        ],
        duration: "12 months",
        team: "Agile team of 8 (2 designers, 4 developers, 2 PMs)"
      },

      process: {
        research: {
          title: "User Research & Context",
          description: "Shadowed field teams and conducted contextual inquiries to understand real-world workflows and constraints.",
          activities: [
            "Field observations with 12 quality inspectors",
            "Documented pain points in paper-based system",
            "Analyzed offline connectivity requirements",
            "Created journey maps for 3 primary user roles"
          ],
          image: "https://images.unsplash.com/photo-1587355760421-b9de3226a046"
        },

        ideation: {
          title: "Mobile-First Design Strategy",
          description: "Defined mobile-optimized flows prioritizing ease of use in field conditions with one-handed operation.",
          activities: [
            "Sketched 30+ screen concepts for key workflows",
            "Designed for offline-first architecture",
            "Created interactive prototype for field testing",
            "Validated with 8 field users achieving 92% satisfaction"
          ],
          image: "https://images.unsplash.com/photo-1634245482394-1bcf5ccffcc0"
        },

        wireframing: {
          title: "Prototyping & Testing",
          description: "Built responsive prototypes optimized for various mobile devices and tested in actual field conditions.",
          activities: [
            "Developed 40+ screens in Ionic framework",
            "Implemented location-based features",
            "Conducted field testing in 5 locations",
            "Refined UI based on real-world usage patterns"
          ],
          image: "https://images.unsplash.com/photo-1600132806608-231446b2e7af"
        },

        design: {
          title: "Visual Design & Localization",
          description: "Created clean, accessible interface supporting multiple languages and generated TextID/ImageID for global rollout.",
          activities: [
            "Designed 45+ production-ready screens",
            "Created localization framework for 8 languages",
            "Built comprehensive icon library",
            "Delivered design specifications and assets"
          ],
          image: "https://images.pexels.com/photos/7568301/pexels-photo-7568301.jpeg"
        }
      },

      tags: ["Mobile UX", "Location Services", "Offline-First", "Field Operations", "Hybrid App"]
    },

    {
      id: 3,
      slug: "autodesk-daiwa-dcdt",
      title: "DaiwaHouse Digital Transformation",
      subtitle: "Data-Centric Construction Platform",
      category: "Enterprise Web Platform",
      year: "2023-2024",
      client: "DaiwaHouse (Japan)",
      role: "Principal UX Consultant",
      thumbnail: "https://images.unsplash.com/photo-1602064172250-43f8909056c7",
      heroImage: "https://images.unsplash.com/photo-1602576666092-bf6447a729fc",

      overview: {
        challenge: "DaiwaHouse, a leading Japanese construction company, needed to transform their legacy data management into a centralized, data-driven platform for digital transformation in the AEC industry.",
        solution: "Designed a comprehensive data-centric platform with Revit plugin integration, enabling seamless data convergence and business transformation.",
        impact: [
          "Unified data access across 500+ projects",
          "50% improvement in data retrieval efficiency",
          "Successfully deployed across APAC region"
        ],
        duration: "14 months",
        team: "Global team of 15 (4 designers, 8 engineers, 3 consultants)"
      },

      process: {
        research: {
          title: "Legacy System Audit",
          description: "Conducted comprehensive UX audit of existing systems and interviewed stakeholders across Japan to understand requirements.",
          activities: [
            "Evaluated 5 legacy systems for pain points",
            "Interviewed 20+ project managers and engineers",
            "Analyzed data flow and integration requirements",
            "Documented 15 critical improvement opportunities"
          ],
          image: "https://images.unsplash.com/photo-1603975711481-18b7aaca4caa"
        },

        ideation: {
          title: "User-Centric Transformation",
          description: "Facilitated workshops with Japanese stakeholders to define new approach centered on user needs and data accessibility.",
          activities: [
            "Created 4 user personas for different roles",
            "Mapped data-centric user journeys",
            "Defined information architecture",
            "Prioritized features with stakeholder alignment"
          ],
          image: "https://images.unsplash.com/photo-1587440871875-191322ee64b0"
        },

        wireframing: {
          title: "Responsive Design Development",
          description: "Designed responsive hi-fi layouts for web platform and custom Revit plugin interface.",
          activities: [
            "Created 60+ wireframes for web platform",
            "Designed Revit plugin UI mockups",
            "Built interactive prototypes for user validation",
            "Conducted remote usability testing with Japanese users"
          ],
          image: "https://images.unsplash.com/photo-1523726491678-bf852e717f6a"
        },

        design: {
          title: "Final Design & Implementation",
          description: "Delivered comprehensive design system with technical specifications for cross-platform implementation.",
          activities: [
            "Designed 75+ high-fidelity screens",
            "Created design guidelines and component library",
            "Collaborated with dev team for implementation",
            "Provided ongoing design support during development"
          ],
          image: "https://images.unsplash.com/photo-1602064172250-43f8909056c7"
        }
      },

      tags: ["Enterprise UX", "AEC Industry", "Data Platform", "Plugin Design", "Digital Transformation"]
    },

    {
      id: 4,
      slug: "indosat-dolphin",
      title: "Indosat Dolphin myCare",
      subtitle: "Telecom Customer Service Platform",
      category: "Mobile & Web App",
      year: "2017-2018",
      client: "Indosat (Indonesia)",
      role: "Lead UI/UX Designer",
      thumbnail: "https://images.unsplash.com/photo-1618788372246-79faff0c3742",
      heroImage: "https://images.pexels.com/photos/7568301/pexels-photo-7568301.jpeg",

      overview: {
        challenge: "Indonesia's top telecom operator needed to rebuild their customer care application to improve user experience and reduce support costs.",
        solution: "Redesigned myCare web and mobile app with intuitive self-service features and agent tools, following Indosat's brand guidelines.",
        impact: [
          "35% reduction in customer support calls",
          "60% increase in self-service adoption",
          "4.5★ rating on app stores"
        ],
        duration: "10 months",
        team: "Distributed team of 10 across Indonesia and India"
      },

      process: {
        research: {
          title: "Customer Journey Analysis",
          description: "Analyzed existing customer support patterns and conducted user research with Indonesian customers.",
          activities: [
            "Reviewed 1000+ customer support tickets",
            "Interviewed 15 customers and 8 support agents",
            "Mapped current vs. ideal customer journeys",
            "Identified 10 key improvement areas"
          ],
          image: "https://images.unsplash.com/photo-1587355760421-b9de3226a046"
        },

        ideation: {
          title: "Design Strategy & Planning",
          description: "Defined project and design strategy, evangelized Design Thinking with local development team.",
          activities: [
            "Created user flows for 12 primary scenarios",
            "Designed self-service first approach",
            "Developed storytelling framework",
            "Aligned with Indosat brand guidelines"
          ],
          image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg"
        },

        wireframing: {
          title: "Multi-Platform Prototyping",
          description: "Created visually compelling wireframes and mockups for both customer and agent applications.",
          activities: [
            "Designed 55+ screens for mobile app",
            "Created 40+ screens for web platform",
            "Built interactive prototypes for testing",
            "Validated with Indonesian users remotely"
          ],
          image: "https://images.unsplash.com/photo-1680016661694-1cd3faf31c3a"
        },

        design: {
          title: "Visual Design & Brand Integration",
          description: "Produced creative solutions aligned with Indosat guidelines, balancing user needs with business requirements.",
          activities: [
            "Designed 70+ production screens",
            "Created comprehensive icon set",
            "Built design system documentation",
            "Presented designs to cross-functional teams"
          ],
          image: "https://images.pexels.com/photos/7568301/pexels-photo-7568301.jpeg"
        }
      },

      tags: ["Telecom", "Customer Service", "Mobile App", "Web Platform", "Brand Integration"]
    }
  ],

  skills: {
    categories: [
      {
        name: "UX Design",
        items: [
          { name: "User Research", level: 95 },
          { name: "Usability Testing", level: 95 },
          { name: "Information Architecture", level: 90 },
          { name: "Wireframing & Prototyping", level: 95 },
          { name: "Interaction Design", level: 90 },
          { name: "Design Thinking", level: 95 }
        ]
      },
      {
        name: "UI Design",
        items: [
          { name: "Visual Design", level: 90 },
          { name: "Design Systems", level: 90 },
          { name: "Responsive Design", level: 95 },
          { name: "Accessibility (WCAG)", level: 85 },
          { name: "Mobile Design", level: 90 },
          { name: "Brand Integration", level: 85 }
        ]
      },
      {
        name: "Tools & Technology",
        items: [
          { name: "Figma", level: 95 },
          { name: "Adobe XD", level: 90 },
          { name: "Sketch", level: 85 },
          { name: "InVision", level: 85 },
          { name: "Adobe Creative Suite", level: 90 },
          { name: "HTML/CSS", level: 80 }
        ]
      },
      {
        name: "Methodology & Process",
        items: [
          { name: "Agile/Scrum", level: 95 },
          { name: "SAFe", level: 90 },
          { name: "IBM Design Thinking", level: 95 },
          { name: "User-Centered Design", level: 95 },
          { name: "Project Management", level: 85 },
          { name: "Stakeholder Management", level: 90 }
        ]
      }
    ]
  },

  experience: [
    {
      company: "Autodesk India Pvt. Ltd.",
      role: "Principal Design Managing Consultant",
      period: "Oct 2022 - Present",
      duration: "2+ Years",
      location: "Pune, India",
      description: "Leading UX initiatives for AEC industry solutions, conducting audits, and designing data-centric digital transformation platforms.",
      achievements: [
        "Led UX design for 5+ enterprise clients including DaiwaHouse and Saipem",
        "Designed Carbon Tool for internal apps and customer customizations",
        "Conducted comprehensive UX audits resulting in 40% usability improvement",
        "Mentored 3 junior designers in design thinking methodologies"
      ]
    },
    {
      company: "IBM India Pvt. Ltd.",
      role: "Senior UX/UI Designer & Design Lead",
      period: "Dec 2006 - Sept 2022",
      duration: "16 Years",
      location: "Pune, India",
      description: "Drove user-centered design for enterprise cloud solutions, mobile applications, and web platforms across multiple industries.",
      achievements: [
        "Led design for IBM Cloud Innovate Toolkit serving 1000+ migration engineers",
        "Designed 50+ enterprise applications for Fortune 500 clients",
        "Established IBM Design Thinking practices within the team",
        "Received 3 IBM Excellence Awards for design innovation"
      ]
    },
    {
      company: "Maximize Learning (Aptara Corp)",
      role: "UI Designer & Developer",
      period: "Sept 2004 - Dec 2006",
      duration: "2+ Years",
      location: "Pune, India",
      description: "Designed and developed e-learning products, LMS tools, and interactive prototypes.",
      achievements: [
        "Created Flash simulations and prototypes for 20+ e-learning products",
        "Designed organization's timesheet and appraisal system",
        "Developed web-based training prototypes"
      ]
    },
    {
      company: "Iopsis Software Pvt. Ltd.",
      role: "Web Designer & Developer",
      period: "Sept 2002 - Sept 2004",
      duration: "2 Years",
      location: "Pune, India",
      description: "Managed design phases of projects, planned product design, and adapted to latest GUI technologies.",
      achievements: [
        "Managed design for 15+ web service products",
        "Provided technical support for web applications",
        "Collaborated with PMs to define design requirements"
      ]
    },
    {
      company: "Spidernet Software Solution",
      role: "Web Designer",
      period: "Sept 2000 - Dec 2002",
      duration: "2+ Years",
      location: "Pune, India",
      description: "Designed and developed client websites, web portals, and Flash-based interactive experiences.",
      achievements: [
        "Designed 25+ client websites and web portals",
        "Created Flash-based websites with micro-interactions",
        "Designed logos and brand identities for various clients"
      ]
    }
  ],

  certifications: [
    {
      name: "Usability Analyst™",
      issuer: "Human Factors International",
      year: "2015",
      icon: "Award"
    },
    {
      name: "IBM Design Thinking Practitioner",
      issuer: "IBM",
      year: "2018",
      icon: "Lightbulb"
    },
    {
      name: "ADSK Luma Design Thinking Certified",
      issuer: "Autodesk",
      year: "2023",
      icon: "Lightbulb"
    },
    {
      name: "Certified ScrumMaster®",
      issuer: "Scrum Alliance",
      year: "2016",
      icon: "CheckCircle"
    },
    {
      name: "Certified Scrum Product Owner®",
      issuer: "Scrum Alliance",
      year: "2017",
      icon: "CheckCircle"
    },
    {
      name: "PRINCE2® Foundation & Practitioner",
      issuer: "AXELOS",
      year: "2014",
      icon: "Award"
    },
    {
      name: "SAFe® Certified",
      issuer: "Scaled Agile",
      year: "2019",
      icon: "CheckCircle"
    },
    {
      name: "Salesforce User Experience Design",
      issuer: "Salesforce",
      year: "2020",
      icon: "Award"
    }
  ],

  designProcess: {
    title: "My Design Process",
    description: "A systematic approach combining design thinking, agile methodologies, and user-centered design principles.",
    steps: [
      {
        number: "01",
        title: "Discover",
        description: "Understanding the problem space through research, stakeholder interviews, and competitive analysis.",
        activities: ["User Research", "Stakeholder Interviews", "Competitive Analysis", "UX Audit"]
      },
      {
        number: "02",
        title: "Define",
        description: "Synthesizing insights into clear problem statements, user personas, and journey maps.",
        activities: ["User Personas", "Journey Mapping", "Problem Framing", "Requirements Definition"]
      },
      {
        number: "03",
        title: "Ideate",
        description: "Generating creative solutions through brainstorming, sketching, and design thinking workshops.",
        activities: ["Design Workshops", "Sketching", "Information Architecture", "User Flows"]
      },
      {
        number: "04",
        title: "Prototype",
        description: "Building low to high-fidelity prototypes to test and validate design concepts.",
        activities: ["Wireframing", "Interactive Prototypes", "Usability Testing", "Iteration"]
      },
      {
        number: "05",
        title: "Deliver",
        description: "Creating production-ready designs with comprehensive specifications and design systems.",
        activities: ["Visual Design", "Design Systems", "Developer Handoff", "Design QA"]
      },
      {
        number: "06",
        title: "Measure",
        description: "Evaluating design effectiveness through analytics, user feedback, and continuous improvement.",
        activities: ["Analytics Review", "User Feedback", "A/B Testing", "Continuous Improvement"]
      }
    ]
  },

  testimonials: [
    {
      quote: "Yogesh's ability to transform complex enterprise requirements into intuitive experiences is exceptional. His design thinking approach brought clarity to our cloud migration toolkit.",
      author: "Sarah Johnson",
      role: "Product Manager, IBM Cloud",
      company: "IBM"
    },
    {
      quote: "Working with Yogesh on the DaiwaHouse project was a pleasure. His deep understanding of user needs combined with technical expertise delivered outstanding results.",
      author: "Kenji Tanaka",
      role: "Digital Transformation Lead",
      company: "DaiwaHouse"
    },
    {
      quote: "Yogesh doesn't just design interfaces; he solves business problems. The Unilever CityScape app transformed how we manage our global operations.",
      author: "Emma Williams",
      role: "Operations Director",
      company: "Unilever UK"
    }
  ],

  stats: [
    { label: "Years Experience", value: "24+" },
    { label: "Projects Completed", value: "100+" },
    { label: "Happy Clients", value: "50+" },
    { label: "Countries Served", value: "12+" }
  ]
};