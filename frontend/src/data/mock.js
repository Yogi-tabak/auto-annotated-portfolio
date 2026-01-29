// Portfolio Data for Yogesh Khaire - Using REAL PDF Images

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

export const portfolioData = {
  personal: {
    name: "Yogesh Khaire",
    title: "Principal Design Managing Consultant (UI/UX)",
    tagline: "Designing high-end responsive concepts for global enterprises",
    bio: "I have exposure in designing/leading high-end responsive concepts, Wire-framing, Story-boarding, Interaction design, Prototyping, AI Assistant, Information Architecture, Design Thinking, User research/interview, A/B testing, UCD, Product Design along with Multimedia. I have designed multiple UI for Web and Android/iOS Mobile/Tab Apps. I am very much familiar with Agile-Scrum SAFe Practices, Project Management methods, Market/Trends Research, Business strategy/analyst and CX. I have worked with various top cross industries (IT Software/Hardware, Cloud, Travel, Finance/Banking, Tele-Communication, IT Services, AEC Industry, Digital Solutioning, Pre-sales, etc).",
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
    description: "I believe in creating user-centered designs that translate user and business needs into dynamic and innovative products. My approach combines design thinking, agile methodologies, and deep understanding of user behavior.",
    principles: [
      {
        title: "User-Centered Design",
        description: "Every design decision starts with understanding user needs, behaviors, and pain points through comprehensive research and testing."
      },
      {
        title: "Design Thinking",
        description: "Applying IBM Design Thinking and ADSK Luma methodologies to create better usable solutions."
      },
      {
        title: "Agile & Collaborative",
        description: "Working in Agile-Scrum SAFe environments, collaborating closely with stakeholders and developers."
      },
      {
        title: "Innovation & Strategy",
        description: "Combining market research, business strategy analysis, and CX to deliver innovative solutions."
      }
    ]
  },

  featuredProjects: [
    {
      id: 1,
      slug: "ibm-cloud-innovate-toolkit",
      title: "IBM Cloud Innovate Toolkit",
      subtitle: "AI/ML Multi-Cloud Migration Platform",
      category: "Enterprise Cloud Platform",
      year: "2019-2022",
      client: "IBM",
      role: "Lead UX Designer",
      thumbnail: `${BACKEND_URL}/uploads/portfolio-images/page07_img01.jpeg`,
      heroImage: `${BACKEND_URL}/uploads/portfolio-images/page08_img01.jpeg`,
      
      overview: {
        challenge: "IBM Migration Engineers needed a unified platform for Multi Cloud Transformation. Converting non-standards to IBM Design Standards (Northstar/Carbon) and providing innovative solutions.",
        solution: "Designed comprehensive toolkit with AI and Machine Learning based insights for AWS, IBM Cloud, and Kubernetes platforms. Transformed customer journey from low-fidelity wireframes to high-fidelity UI screens.",
        impact: [
          "Unified platform for multi-cloud migration",
          "AI/ML based intelligent migration recommendations",
          "Improved UX with IBM Carbon Design System",
          "Deployed Release portal, Scope+, BlueCAT"
        ],
        duration: "3 years",
        team: "Bangalore team and Distinguished Engineer"
      },

      process: {
        research: {
          title: "UX Audit & Research",
          description: "Conducted comprehensive UX audit for existing applications while doing App Research.",
          activities: [
            "Analyzed existing non-standards",
            "User research with Migration Engineers",
            "Studied IBM Design Standards",
            "Identified pain points in workflows"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page08_img01.jpeg`
        },
        
        ideation: {
          title: "Design Strategy",
          description: "Applied IBM Design Thinking method to create better usable solutions.",
          activities: [
            "Converted to IBM Design Standards",
            "Defined user-centric processes",
            "Created information architecture",
            "Developed user journey maps"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page09_img01.jpeg`
        },

        wireframing: {
          title: "Wireframing & Prototyping",
          description: "Transformed customer journey low-fidelity wireframes to high-fidelity UI screens.",
          activities: [
            "Created wireframes low to high fidelity",
            "Designed interactive prototypes",
            "Conducted user research",
            "Designed UI for sub-applications"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page10_img01.jpeg`
        },

        design: {
          title: "Visual Design",
          description: "Designed UI mock-ups, visual assets, and design guides using Machine Learning technology.",
          activities: [
            "High-fidelity UI screens with Carbon",
            "Designed icons and logos",
            "Developed design guide",
            "Assisted dev team on UX aspects"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page11_img01.jpeg`
        }
      },

      tags: ["Enterprise UX", "Cloud Platform", "AI/ML", "IBM Carbon", "B2B SaaS"]
    },

    {
      id: 2,
      slug: "ibm-partnerworld",
      title: "IBM PartnerWorld",
      subtitle: "Partner Portal Search & Solution Platform",
      category: "Enterprise Web Portal",
      year: "2018-2021",
      client: "IBM",
      role: "Senior UX Designer",
      thumbnail: `${BACKEND_URL}/uploads/portfolio-images/page13_img01.jpeg`,
      heroImage: `${BACKEND_URL}/uploads/portfolio-images/page14_img01.jpeg`,

      overview: {
        challenge: "IBM Partners needed efficient access to product information, technical documents, and collaterals. Search experience needed improvement.",
        solution: "Designed intuitive search and solution page with advanced filtering and optimized information architecture for web and mobile.",
        impact: [
          "Improved search for 10,000+ Partners",
          "Enhanced resource discoverability",
          "Streamlined navigation system",
          "Consistent cross-platform experience"
        ],
        duration: "2 years",
        team: "UK team and Product Owner"
      },

      process: {
        research: {
          title: "User Research",
          description: "Conducted user research with IBM Partners to understand information needs.",
          activities: [
            "Partner interviews (UK/US)",
            "Analyzed search patterns",
            "Identified access challenges",
            "Studied competitive portals"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page14_img01.jpeg`
        },

        ideation: {
          title: "Information Architecture",
          description: "Transformed user journey wireframes and designed intuitive IA.",
          activities: [
            "Mapped user journeys",
            "Designed search strategies",
            "Created navigation hierarchy",
            "Defined content categorization"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page15_img01.jpeg`
        },

        wireframing: {
          title: "Interaction Design",
          description: "Created detailed wireframes and prototypes following IBM Guidelines.",
          activities: [
            "Low to high-fidelity wireframes",
            "Interactive search prototypes",
            "Designed refinement filters",
            "Developed pagination mechanisms"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page15_img01.jpeg`
        },

        design: {
          title: "UI Design",
          description: "Designed UI mock-ups and design guides for PartnerWorld portal.",
          activities: [
            "High-fidelity web and mobile",
            "Search engine page interface",
            "Icons and visual elements",
            "Technical recommendations"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page16_img01.jpeg`
        }
      },

      tags: ["Enterprise Portal", "Search UX", "Information Architecture", "Web & Mobile"]
    },

    {
      id: 3,
      slug: "unilever-cityscape",
      title: "Unilever CityScape",
      subtitle: "Global Ice Cream Cabinet Management",
      category: "Hybrid Mobile Application",
      year: "2017-2019",
      client: "Unilever UK",
      role: "Lead Mobile UX Designer",
      thumbnail: `${BACKEND_URL}/uploads/portfolio-images/page17_img01.jpeg`,
      heroImage: `${BACKEND_URL}/uploads/portfolio-images/page18_img01.jpeg`,

      overview: {
        challenge: "Unilever needed to manage Quality Ice cream Cabinets globally. Bilingual support (English/Russian) and offline capabilities required.",
        solution: "Designed hybrid mobile app using Ionic framework with map interface, location services, and localized content management.",
        impact: [
          "Deployed on Apple Store & Google Play",
          "Global cabinet management coverage",
          "Bilingual support (English/Russian)",
          "Real-time cabinet tracking"
        ],
        duration: "18 months",
        team: "UK team, business stakeholders, dev team"
      },

      process: {
        research: {
          title: "Field Research",
          description: "Understood cabinet management needs in real-world field conditions.",
          activities: [
            "Analyzed current processes",
            "Identified field user requirements",
            "Studied location service needs",
            "Researched offline functionality"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page19_img01.jpeg`
        },

        ideation: {
          title: "Mobile-First Strategy",
          description: "Applied IBM Design Thinking for mobile-first field solution.",
          activities: [
            "Defined mobile user flows",
            "Designed map-based interactions",
            "Created location tracking",
            "Planned offline sync"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page20_img01.jpeg`
        },

        wireframing: {
          title: "Localization",
          description: "Created wireframes with TextID/ImageID for localization.",
          activities: [
            "Mobile wireframes for workflows",
            "Map and list view interfaces",
            "Login and auth screens",
            "Localization framework"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page20_img01.jpeg`
        },

        design: {
          title: "Visual Design for Ionic",
          description: "Designed UI mock-ups and assets for hybrid application.",
          activities: [
            "High-fidelity Ionic screens",
            "Icons and location markers",
            "Visual assets for both languages",
            "UX recommendations for deployment"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page21_img01.jpeg`
        }
      },

      tags: ["Hybrid Mobile", "Location Services", "Ionic", "Field Operations", "iOS & Android"]
    },

    {
      id: 4,
      slug: "indosat-dolphin",
      title: "Indosat Dolphin myCare",
      subtitle: "Telecom Customer Care Platform",
      category: "Mobile & Web Application",
      year: "2016-2018",
      client: "Indosat, Indonesia",
      role: "UI/UX/Visual Designer",
      thumbnail: `${BACKEND_URL}/uploads/portfolio-images/page22_img01.jpeg`,
      heroImage: `${BACKEND_URL}/uploads/portfolio-images/page25_img01.jpeg`,

      overview: {
        challenge: "Indonesia's top telecom operator needed to rebuild myCare Web/mobile App and Agent App with modern, intuitive interface.",
        solution: "Led complete redesign creating visually compelling wireframes, artifacts, and mock-ups while evangelizing Design Thinking.",
        impact: [
          "Complete rebuild of myCare platform",
          "Improved customer self-service",
          "Enhanced agent efficiency",
          "Modern brand-aligned interface"
        ],
        duration: "2 years",
        team: "Indonesian development team"
      },

      process: {
        research: {
          title: "Business Requirements",
          description: "Understood user goals and business requirements for Indonesian telecom market.",
          activities: [
            "Analyzed existing apps",
            "Identified user pain points",
            "Studied telecom best practices",
            "Researched market preferences"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page23_img01.jpeg`
        },

        ideation: {
          title: "Design Strategy",
          description: "Defined Project & Design Strategy with end-to-end thinking.",
          activities: [
            "Created design strategy",
            "Developed user personas",
            "Designed journey maps",
            "Evangelized Design Thinking"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page24_img01.jpeg`
        },

        wireframing: {
          title: "Low/High Fidelity",
          description: "Created compelling wireframes and mock-ups following Indosat Guidelines.",
          activities: [
            "Low-fidelity concept sketches",
            "Medium-fidelity wireframes",
            "High-fidelity mockups",
            "App launcher and dashboard"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page24_img01.jpeg`
        },

        design: {
          title: "Creative Solutions",
          description: "Produced creative solutions as per Indosat Guideline.",
          activities: [
            "Final myCare app UI",
            "User login and profile",
            "Data usage visualization",
            "Negotiated UX trade-offs"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page25_img01.jpeg`
        }
      },

      tags: ["Telecom", "Mobile App", "Customer Service", "Brand Design"]
    },

    {
      id: 5,
      slug: "wsp-ciecc-tool",
      title: "WSP CIECC Tool",
      subtitle: "Civil3D Carbon Management Plugin",
      category: "Desktop Plugin",
      year: "2023-2024",
      client: "WSP, USA",
      role: "Senior UX Designer",
      thumbnail: `${BACKEND_URL}/uploads/portfolio-images/page30_img01.jpeg`,
      heroImage: `${BACKEND_URL}/uploads/portfolio-images/page31_img01.jpeg`,

      overview: {
        challenge: "WSP needed Civil3D plugin to setup projects and configure Carbon calculations for sustainability management.",
        solution: "Designed new plugin from scratch with intuitive workflow seamlessly integrated with Civil3D.",
        impact: [
          "Enabled sustainability in Civil3D",
          "Streamlined carbon calculations",
          "Improved project setup efficiency",
          "Enhanced sustainability tracking"
        ],
        duration: "12 months",
        team: "Business team, Implementation Consultant, stakeholders"
      },

      process: {
        research: {
          title: "Requirements",
          description: "Initiated plugin design workflow with requirement gathering.",
          activities: [
            "Carbon management requirements",
            "User interviews with Civil3D users",
            "Analyzed existing workflows",
            "Consolidated feedback"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page31_img01.jpeg`
        },

        ideation: {
          title: "Workflow Design",
          description: "Designed plugin workflow integrating with Civil3D.",
          activities: [
            "Defined plugin architecture",
            "Created carbon setup flows",
            "Designed Civil3D integration",
            "Planned materials workflows"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page31_img01.jpeg`
        },

        wireframing: {
          title: "Plugin UI",
          description: "Transformed wireframes to high-fidelity UI for Civil3D.",
          activities: [
            "Plugin dialog wireframes",
            "Setup and config screens",
            "Materials input interfaces",
            "Results visualization layouts"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page31_img01.jpeg`
        },

        design: {
          title: "Prototype",
          description: "Designed prototype for WSP showcasing CIECC tool.",
          activities: [
            "High-fidelity plugin interfaces",
            "Icons and visual elements",
            "Design guide for Civil3D",
            "Technical UX recommendations"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page30_img01.jpeg`
        }
      },

      tags: ["Desktop Plugin", "Civil3D", "Sustainability", "Carbon Management", "AEC"]
    },

    {
      id: 6,
      slug: "saipem-ddc-tool",
      title: "Saipem DDC Tool",
      subtitle: "Internal Project Management Platform",
      category: "Internal Web Application",
      year: "2023-2024",
      client: "Saipem, Italy (EU)",
      role: "Lead UX Designer",
      thumbnail: `${BACKEND_URL}/uploads/portfolio-images/page32_img01.jpeg`,
      heroImage: `${BACKEND_URL}/uploads/portfolio-images/page33_img01.jpeg`,

      overview: {
        challenge: "Saipem's decades-old legacy application needed new look with intuitive experience for project and user management.",
        solution: "Revamped legacy application with modern design principles, improved navigation, and data visualization.",
        impact: [
          "Modernized legacy system",
          "Improved project management",
          "Enhanced data accessibility",
          "Streamlined user administration"
        ],
        duration: "10 months",
        team: "Business team, Implementation Consultant, stakeholders"
      },

      process: {
        research: {
          title: "Legacy Analysis",
          description: "Conducted interviews to understand legacy system limitations.",
          activities: [
            "Analyzed legacy application",
            "Identified usability issues",
            "Stakeholder interviews",
            "Documented current workflows"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page33_img01.jpeg`
        },

        ideation: {
          title: "User-Centric Redesign",
          description: "Revamped app with modern interaction patterns.",
          activities: [
            "New information architecture",
            "User-centered navigation",
            "Project management workflows",
            "Dashboard visualization strategy"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page34_img01.jpeg`
        },

        wireframing: {
          title: "Wireframing",
          description: "Transformed wireframes based on existing app and new requirements.",
          activities: [
            "Project dashboard wireframes",
            "Project card layouts",
            "Data visualization interfaces",
            "User management screens"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page34_img01.jpeg`
        },

        design: {
          title: "Modern Visual Design",
          description: "Designed prototype showcasing new design.",
          activities: [
            "High-fidelity modern UI",
            "Charts and data visualizations",
            "Project card components",
            "Technical UX recommendations"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page35_img01.jpeg`
        }
      },

      tags: ["Legacy Modernization", "Project Management", "Internal Tool", "Data Viz"]
    },

    {
      id: 7,
      slug: "daiwahouse-dcdt",
      title: "DaiwaHouse Digital Transformation",
      subtitle: "Data-Centric Assessment Platform",
      category: "Web Platform & Revit Plugin",
      year: "2023-2024",
      client: "DaiwaHouse, Japan (APAC)",
      role: "Principal UX Consultant",
      thumbnail: `${BACKEND_URL}/uploads/portfolio-images/page37_img01.jpeg`,
      heroImage: `${BACKEND_URL}/uploads/portfolio-images/page38_img01.jpeg`,

      overview: {
        challenge: "DaiwaHouse needed support to transform business around data and become digital, data-centric company.",
        solution: "Designed Data-Centric Assessment solution with web platform and Revit plugin providing transformation framework.",
        impact: [
          "Enabled digital transformation",
          "Comprehensive assessment framework",
          "Integrated data-centric with Revit",
          "Successful APAC deployment"
        ],
        duration: "12 months",
        team: "Business team, Implementation Consultant, stakeholders"
      },

      process: {
        research: {
          title: "Digital Transformation",
          description: "Conducted interviews to understand data transformation needs.",
          activities: [
            "Analyzed data management practices",
            "Identified transformation opportunities",
            "Researched data-centric frameworks",
            "Studied technology convergence"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page38_img01.jpeg`
        },

        ideation: {
          title: "Framework Design",
          description: "Designed framework for data-centric transformation.",
          activities: [
            "Data-centric assessment framework",
            "Transformation methodology",
            "Comparison and benchmarking",
            "Results visualization strategy"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page39_img01.jpeg`
        },

        wireframing: {
          title: "Multi-Platform",
          description: "Transformed wireframes for web platform and Revit plugin.",
          activities: [
            "Web platform wireframes",
            "Revit plugin UI design",
            "Assessment interface layouts",
            "Results and comparison screens"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page40_img01.jpeg`
        },

        design: {
          title: "Visual Design",
          description: "Designed prototype for DH showcasing DCDT tool.",
          activities: [
            "High-fidelity web platform",
            "Revit plugin interface",
            "Icons and visual elements",
            "Technical UX recommendations"
          ],
          image: `${BACKEND_URL}/uploads/portfolio-images/page41_img01.jpeg`
        }
      },

      tags: ["Digital Transformation", "Data-Centric", "Revit Plugin", "Web Platform", "APAC"]
    }
  ],

  skills: {
    categories: [
      {
        name: "Design Software",
        items: [
          { name: "Figma", level: 95 },
          { name: "Adobe XD", level: 95 },
          { name: "Sketch", level: 90 },
          { name: "InVision", level: 90 },
          { name: "Adobe Suite", level: 95 },
          { name: "Balsamiq", level: 85 }
        ]
      },
      {
        name: "UX/Usability Skills",
        items: [
          { name: "User Research", level: 95 },
          { name: "Usability Testing", level: 95 },
          { name: "Wire-framing", level: 95 },
          { name: "Prototyping", level: 95 },
          { name: "Information Architecture", level: 90 },
          { name: "Design Thinking", level: 95 }
        ]
      },
      {
        name: "Development Skills",
        items: [
          { name: "HTML5", level: 85 },
          { name: "CSS3", level: 85 },
          { name: "JavaScript", level: 80 }
        ]
      },
      {
        name: "Tools & Methodology",
        items: [
          { name: "Jira", level: 90 },
          { name: "Agile-Scrum", level: 95 },
          { name: "SAFe", level: 90 }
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
      description: "Leading UX initiatives for AEC industry solutions, conducting comprehensive UX audits.",
      achievements: [
        "Designed Carbon Tool for internal apps",
        "Created responsive layouts for DCDT",
        "Conducted UX Audits for APAC/EU clients"
      ]
    },
    {
      company: "IBM India Pvt. Ltd.",
      role: "Senior UX/UI Designer",
      period: "Dec 2006 - Sept 2022",
      duration: "16 Years",
      location: "Pune, India",
      description: "Drove user-centered design for enterprise cloud solutions and web platforms.",
      achievements: [
        "Led IBM Cloud Innovate Toolkit design",
        "Designed IBM PartnerWorld portal",
        "Created 50+ Mobile/Web Apps"
      ]
    }
  ],

  certifications: [
    { name: "Usability Analyst™", issuer: "Human Factors International", year: "2015", icon: "Award" },
    { name: "IBM Design Thinking Practitioner", issuer: "IBM", year: "2018", icon: "Lightbulb" },
    { name: "ADSK Luma Design Thinking", issuer: "Autodesk", year: "2023", icon: "Lightbulb" },
    { name: "PRINCE2® Foundation", issuer: "AXELOS", year: "2014", icon: "Award" },
    { name: "Certified ScrumMaster®", issuer: "Scrum Alliance", year: "2016", icon: "CheckCircle" },
    { name: "SAFe® Certified", issuer: "Scaled Agile", year: "2019", icon: "CheckCircle" }
  ],

  designProcess: {
    title: "My Design Process",
    description: "Systematic approach combining IBM Design Thinking, Agile, and user-centered design principles.",
    steps: [
      {
        number: "01",
        title: "Research & Discovery",
        description: "UX audits, user research, interviews, and competitive analysis.",
        activities: ["UX Audit", "User Research", "Stakeholder Interviews", "Competitive Analysis"]
      },
      {
        number: "02",
        title: "Define & Strategize",
        description: "Synthesizing insights into problem statements and design strategy.",
        activities: ["User Personas", "Journey Mapping", "Design Strategy", "Information Architecture"]
      },
      {
        number: "03",
        title: "Ideate & Design Thinking",
        description: "Applying IBM Design Thinking to generate innovative solutions.",
        activities: ["Design Workshops", "Concept Sketching", "User Flows", "Story-boarding"]
      },
      {
        number: "04",
        title: "Wireframe & Prototype",
        description: "Creating wireframes and interactive prototypes for testing.",
        activities: ["Wireframes", "Mockups", "Prototypes", "Design System"]
      },
      {
        number: "05",
        title: "Test & Iterate",
        description: "Conducting usability testing and iterating based on feedback.",
        activities: ["Usability Testing", "A/B Testing", "User Feedback", "Iteration"]
      },
      {
        number: "06",
        title: "Deliver & Collaborate",
        description: "Creating production-ready designs and collaborating with dev teams.",
        activities: ["Visual Design", "Design Guide", "Developer Handoff", "Quality Assurance"]
      }
    ]
  },

  testimonials: [
    {
      quote: "Yogesh's expertise in transforming complex enterprise requirements into intuitive designs is exceptional. His work on IBM Cloud Innovate Toolkit greatly improved our engineers' productivity.",
      author: "Michael Chen",
      role: "Senior Product Manager",
      company: "IBM Cloud"
    },
    {
      quote: "Working with Yogesh on DaiwaHouse digital transformation was outstanding. His ability to understand our business needs exceeded our expectations.",
      author: "Kenji Tanaka",
      role: "Digital Transformation Director",
      company: "DaiwaHouse, Japan"
    }
  ],

  stats: [
    { label: "Years Experience", value: "24+" },
    { label: "Projects Completed", value: "100+" },
    { label: "Happy Clients", value: "50+" },
    { label: "Countries Served", value: "12+" }
  ]
};
