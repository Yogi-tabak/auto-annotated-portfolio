// Complete Portfolio Data for Yogesh Khaire - Extracted from PDF

export const portfolioData = {
  personal: {
    name: "Yogesh Khaire",
    title: "Principal Design Managing Consultant (UI/UX)",
    tagline: "Designing high-end responsive concepts for global enterprises",
    bio: "I have exposure in designing/leading high-end responsive concepts, Wire-framing, Story-boarding, Interaction design, Prototyping, AI Assistant, Information Architecture, Design Thinking, User research/interview, A/B testing, UCD, Product Design along with Multimedia. I have designed multiple UI for Web and Android/iOS Mobile/Tab Apps. I am very much familiar with Agile-Scrum SAFe Practices, Project Management methods, Market/Trends Research, Business strategy/analyst and CX. I have worked with various top cross industries (IT Software/Hardware, Cloud, Travel, Finance/Banking, Tele-Communication, IT Services, AEC Industry, Digital Solutioning, Pre-sales, etc) and continuously gaining more experiences.",
    email: "yogesh.khaire@gmail.com",
    phone: "+91-9822192886",
    linkedin: "Yogesh khaire-Principal Design Managing Consultant (UI/UX)",
    location: "Pune, India",
    dateOfBirth: "03.02.1978",
    yearsExperience: "24+",
    projectsCompleted: "100+",
    clientsSatisfied: "50+"
  },

  philosophy: {
    title: "Design Philosophy",
    description: "I believe in creating user-centered designs that translate user and business needs into dynamic and innovative products. My approach combines design thinking, agile methodologies, and deep understanding of user behavior to deliver the best possible user experience.",
    principles: [
      {
        title: "User-Centered Design",
        description: "Every design decision starts with understanding user needs, behaviors, and pain points through comprehensive research and testing."
      },
      {
        title: "Design Thinking",
        description: "Applying IBM Design Thinking and ADSK Luma methodologies to create better usable solutions through iterative processes."
      },
      {
        title: "Agile & Collaborative",
        description: "Working in Agile-Scrum SAFe environments, collaborating closely with stakeholders, developers, and business teams."
      },
      {
        title: "Innovation & Strategy",
        description: "Combining market research, business strategy analysis, and CX to deliver innovative solutions that drive business outcomes."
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
      thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800",
      heroImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920",
      
      overview: {
        challenge: "IBM Migration Engineers and clients needed a unified platform for Multi Cloud Transformation. The challenge was to convert non-standards to IBM Design Standards (Northstar/Carbon) and provide innovative solutions for a user-centric process. Existing tools were fragmented and lacked AI-based insights.",
        solution: "Designed a comprehensive toolkit consisting of various sub-applications that provides AI and Machine Learning based insights and multi-cloud migration paths for AWS, IBM Cloud, and Kubernetes based container Platforms (with future support for Google, Azure, Alibaba). Transformed customer journey from low-fidelity wireframes to high-fidelity UI screens end-to-end.",
        impact: [
          "Unified platform for multi-cloud migration",
          "AI/ML based intelligent migration recommendations",
          "Improved user experience with IBM Carbon Design System",
          "Successful deployment for Release portal, Scope+, BlueCAT tools"
        ],
        duration: "3 years",
        team: "Cross-functional team with Bangalore team and Distinguished Engineer"
      },

      process: {
        research: {
          title: "UX Audit & Research",
          description: "Conducted comprehensive UX audit for existing applications while doing App Research.",
          activities: [
            "Analyzed existing non-standards in current tools",
            "Conducted user research with IBM Migration Engineers",
            "Studied IBM Design Standards (Northstar/Carbon)",
            "Identified pain points in current migration workflows"
          ],
          image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800"
        },
        
        ideation: {
          title: "Design Strategy & Planning",
          description: "Applied IBM Design Thinking method to create better usable solutions for multi-cloud transformation.",
          activities: [
            "Converted existing non-standards to IBM Design Standards",
            "Defined innovative solutions for user-centric processes",
            "Created information architecture for toolkit ecosystem",
            "Developed user journey maps for migration workflows"
          ],
          image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800"
        },

        wireframing: {
          title: "Wireframing & Prototyping",
          description: "Transformed customer journey low-fidelity wireframes to high-fidelity UI screens with interactive prototypes.",
          activities: [
            "Created wireframes from low to high fidelity",
            "Designed interactive prototypes for user testing",
            "Conducted user research and interviews",
            "Designed UI for Release portal, Scope+, BlueCAT"
          ],
          image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800"
        },

        design: {
          title: "Visual Design & Implementation",
          description: "Designed UI mock-ups, visual assets, and design guides for IBM Cloud Innovate Toolkit using Machine Learning technology.",
          activities: [
            "Created high-fidelity UI screens aligned with Carbon Design",
            "Designed icons, logos, and visual assets",
            "Developed comprehensive design guide",
            "Assisted dev team on UX, visual, and technical aspects"
          ],
          image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"
        }
      },

      tags: ["Enterprise UX", "Cloud Platform", "AI/ML", "IBM Carbon Design", "Multi-Cloud", "B2B SaaS"]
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
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
      heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920",

      overview: {
        challenge: "IBM Partners and vendors (UK/US) needed an efficient way to access IBM Product information, technical documents, whitepapers, and collaterals. The existing search and navigation experience needed improvement to help partners find relevant information quickly.",
        solution: "Designed an intuitive search and solution page following IBM Design Guidelines, with advanced filtering, refinement options, and optimized information architecture. Created both web and mobile app interfaces for seamless partner experience.",
        impact: [
          "Improved search efficiency for 10,000+ IBM Partners",
          "Enhanced discoverability of technical documents and resources",
          "Streamlined navigation and filtering system",
          "Consistent experience across web and mobile platforms"
        ],
        duration: "2 years",
        team: "Collaborated with UK team and Product Owner"
      },

      process: {
        research: {
          title: "User Research & Analysis",
          description: "Conducted extensive user research and interviews with IBM Partners to understand their information needs and pain points.",
          activities: [
            "User interviews with UK/US IBM Partners",
            "Analyzed current search patterns and behaviors",
            "Identified key information access challenges",
            "Studied competitive partner portals"
          ],
          image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800"
        },

        ideation: {
          title: "Information Architecture",
          description: "Transformed user journey wireframes and designed intuitive information architecture for the partner portal.",
          activities: [
            "Mapped user journeys for different partner types",
            "Designed search and refinement strategies",
            "Created navigation hierarchy",
            "Defined content categorization system"
          ],
          image: "https://images.unsplash.com/photo-1542744095-291d1f67b221?w=800"
        },

        wireframing: {
          title: "Wireframing & Interaction Design",
          description: "Created detailed wireframes and interactive prototypes following IBM Design Guidelines.",
          activities: [
            "Designed low to high-fidelity wireframes",
            "Created interactive prototypes for search experience",
            "Designed refinement criteria and filters",
            "Developed pagination and sorting mechanisms"
          ],
          image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800"
        },

        design: {
          title: "UI Design & Guidelines",
          description: "Designed comprehensive UI mock-ups, visual assets, and design guides for PartnerWorld portal application.",
          activities: [
            "Created high-fidelity web and mobile screens",
            "Designed PW Search engine page interface",
            "Developed icons and visual elements",
            "Provided technical recommendations to dev team"
          ],
          image: "https://images.unsplash.com/photo-1520333789090-1afc82db536a?w=800"
        }
      },

      tags: ["Enterprise Portal", "Search UX", "Information Architecture", "Web & Mobile", "IBM Design", "B2B"]
    },

    {
      id: 3,
      slug: "unilever-cityscape",
      title: "Unilever CityScape",
      subtitle: "Global Ice Cream Cabinet Management App",
      category: "Hybrid Mobile Application",
      year: "2017-2019",
      client: "Unilever UK",
      role: "Lead Mobile UX Designer",
      thumbnail: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800",
      heroImage: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1920",

      overview: {
        challenge: "Unilever needed a solution to manage Quality Ice cream Cabinets across the globe. Authorities needed a way to check how many cabinets are in specific areas and where they can be located. The app required bilingual support (English/Russian) and offline capabilities for field use.",
        solution: "Designed a hybrid mobile app using Ionic framework that helps authorities locate and manage ice cream cabinets globally. Implemented map-based interface with location services, cabinet tracking, and localized content management.",
        impact: [
          "Successfully deployed on Apple Store and Google Play",
          "Global coverage for ice cream cabinet management",
          "Bilingual support (English/Russian)",
          "Real-time cabinet location and opportunity tracking"
        ],
        duration: "18 months",
        team: "Collaborated with UK team, business stakeholders, and core dev team"
      },

      process: {
        research: {
          title: "Field Research & Requirements",
          description: "Understood user needs for cabinet management and location tracking in real-world field conditions.",
          activities: [
            "Analyzed current cabinet management processes",
            "Identified field user requirements",
            "Studied location-based service needs",
            "Researched offline functionality requirements"
          ],
          image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800"
        },

        ideation: {
          title: "Mobile-First Strategy",
          description: "Applied IBM Design Thinking to create mobile-first solution optimized for field use.",
          activities: [
            "Defined mobile user flows",
            "Designed map-based interaction patterns",
            "Created location tracking mechanisms",
            "Planned offline data synchronization"
          ],
          image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800"
        },

        wireframing: {
          title: "Wireframing & Localization",
          description: "Transformed user journey wireframes to high-fidelity UI screens with TextID/ImageID for localization.",
          activities: [
            "Created mobile wireframes for key workflows",
            "Designed map view and list view interfaces",
            "Developed login and authentication screens",
            "Created localization framework (English/Russian)"
          ],
          image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800"
        },

        design: {
          title: "Visual Design for Ionic",
          description: "Designed UI mock-ups, visual assets, and design guide for Unilever Cityscape hybrid application.",
          activities: [
            "Created high-fidelity screens for Ionic framework",
            "Designed icons and location markers",
            "Developed visual assets for both languages",
            "Provided UX recommendations for deployment"
          ],
          image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800"
        }
      },

      tags: ["Hybrid Mobile App", "Location Services", "Ionic Framework", "Field Operations", "Localization", "iOS & Android"]
    },

    {
      id: 4,
      slug: "indosat-dolphin",
      title: "Indosat Dolphin myCare",
      subtitle: "Telecom Customer Care Platform",
      category: "Mobile & Web Application",
      year: "2016-2018",
      client: "Indosat, Indonesia",
      role: "UI/UX/Visual Designer & Design Strategist",
      thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800",
      heroImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1920",

      overview: {
        challenge: "Indosat, Indonesia's top telecom operator providing 2G, 3G & 4G services throughout the country, needed to rebuild their existing myCare Web/mobile App and Agent App. The challenge was to create a modern, intuitive interface that improves customer service and agent efficiency while following Indosat brand guidelines.",
        solution: "Led the complete redesign of myCare mobile and web applications, creating visually compelling wireframes, artifacts, icons, and mock-ups. Worked independently as UI/UX/Visual Designer and contributed to Project & Design Strategy while evangelizing Design Thinking with the local development team.",
        impact: [
          "Complete rebuild of myCare platform",
          "Improved customer self-service capabilities",
          "Enhanced agent efficiency with better tools",
          "Modern, brand-aligned user interface"
        ],
        duration: "2 years",
        team: "Worked independently, collaborated with local Indonesian development team"
      },

      process: {
        research: {
          title: "Business Requirements & User Goals",
          description: "Understood user goals, business requirements, and technical constraints for Indonesia's telecom market.",
          activities: [
            "Analyzed existing myCare and Agent App",
            "Identified user pain points and needs",
            "Studied telecom industry best practices",
            "Researched Indonesian market preferences"
          ],
          image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800"
        },

        ideation: {
          title: "Design Strategy & Storytelling",
          description: "Defined Project & Design Strategy and demonstrated storytelling and end-to-end thinking at sketch/concept level.",
          activities: [
            "Created design strategy aligned with business goals",
            "Developed user personas for customers and agents",
            "Designed customer journey maps",
            "Evangelized Design Thinking with dev team"
          ],
          image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800"
        },

        wireframing: {
          title: "Low/High Fidelity Design",
          description: "Created visually compelling wireframes, artefacts, icons, and mock-ups for Mobile/Web Apps following Indosat Guidelines.",
          activities: [
            "Designed low-fidelity concept sketches",
            "Created medium-fidelity wireframes",
            "Developed high-fidelity mockups",
            "Designed app launcher and dashboard interfaces"
          ],
          image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800"
        },

        design: {
          title: "Creative Solutions & Presentation",
          description: "Produced creative solutions as per Indosat Guideline to form design outcome and presented to cross-functional teams.",
          activities: [
            "Created final UI designs for myCare app",
            "Designed user login and profile screens",
            "Developed data usage visualization",
            "Negotiated trade-offs between business goals and UX"
          ],
          image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"
        }
      },

      tags: ["Telecom", "Mobile App", "Web Application", "Customer Service", "Brand Design", "Design Strategy"]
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
      thumbnail: "https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?w=800",
      heroImage: "https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?w=1920",

      overview: {
        challenge: "WSP needed a plugin for Civil3D to help users setup projects and configure Carbon calculations. The main goal was to enable WSP users to manage sustainability for their project models, requiring deep integration with Civil3D workflows.",
        solution: "Designed a new plugin from scratch with intuitive workflow and interface. Created a seamless experience within Civil3D that helps users manage carbon footprint and sustainability metrics for construction projects.",
        impact: [
          "Enabled sustainability management in Civil3D",
          "Streamlined carbon calculation workflows",
          "Improved project setup efficiency",
          "Enhanced sustainability tracking capabilities"
        ],
        duration: "12 months",
        team: "Collaborated with business team, Implementation Consultant, stakeholders, end-users, and core dev team"
      },

      process: {
        research: {
          title: "New Plugin Requirements",
          description: "Initiated new plugin design workflow and conducted requirement gathering with user interviews.",
          activities: [
            "Gathered requirements for carbon management",
            "Conducted user interviews with Civil3D users",
            "Analyzed existing Civil3D workflows",
            "Consolidated feedback before design initiation"
          ],
          image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800"
        },

        ideation: {
          title: "Workflow Design",
          description: "Designed plugin workflow and interaction patterns that integrate seamlessly with Civil3D.",
          activities: [
            "Defined plugin architecture",
            "Created user flows for carbon setup",
            "Designed integration points with Civil3D",
            "Planned materials and results workflows"
          ],
          image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800"
        },

        wireframing: {
          title: "Plugin UI Wireframing",
          description: "Transformed user journey wireframes to high-fidelity UI screens designed for Civil3D environment.",
          activities: [
            "Created wireframes for plugin dialogs",
            "Designed setup and configuration screens",
            "Developed materials input interfaces",
            "Created results visualization layouts"
          ],
          image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800"
        },

        design: {
          title: "Prototype & Visual Design",
          description: "Designed prototype for WSP to showcase CIECC tool over Civil3D with comprehensive UI mock-ups and design guide.",
          activities: [
            "Created high-fidelity plugin interfaces",
            "Designed icons and visual elements",
            "Developed design guide for Civil3D plugin",
            "Provided technical UX recommendations"
          ],
          image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"
        }
      },

      tags: ["Desktop Plugin", "Civil3D", "Sustainability", "Carbon Management", "AEC Industry", "Enterprise Tool"]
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
      thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800",
      heroImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920",

      overview: {
        challenge: "Saipem had been using a legacy application for decades and wanted a new look with an intuitive experience. The app needed to help manage users on ongoing projects, create new projects, and provide access to all project data in a user-friendly manner.",
        solution: "Revamped the existing legacy application to be more user-centric with modern design principles. Created a comprehensive project management platform with improved navigation, data visualization, and project creation workflows.",
        impact: [
          "Modernized decades-old legacy system",
          "Improved project management efficiency",
          "Enhanced data accessibility and visualization",
          "Streamlined user and project administration"
        ],
        duration: "10 months",
        team: "Collaborated with business team, Implementation Consultant, stakeholders, end-users, and core dev team"
      },

      process: {
        research: {
          title: "Legacy System Analysis",
          description: "Conducted user interviews and consolidated feedback before starting the design to understand legacy system limitations.",
          activities: [
            "Analyzed existing legacy application",
            "Identified usability pain points",
            "Conducted stakeholder interviews",
            "Documented current workflows and requirements"
          ],
          image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800"
        },

        ideation: {
          title: "User-Centric Redesign",
          description: "Revamped existing app to more user-centric approach with modern interaction patterns.",
          activities: [
            "Defined new information architecture",
            "Created user-centered navigation system",
            "Designed project management workflows",
            "Planned dashboard and visualization strategy"
          ],
          image: "https://images.unsplash.com/photo-1542744095-291d1f67b221?w=800"
        },

        wireframing: {
          title: "Wireframing & Prototyping",
          description: "Transformed user journey wireframes to high-fidelity UI screens based on existing app and new requirements.",
          activities: [
            "Created wireframes for project dashboard",
            "Designed project card layouts",
            "Developed data visualization interfaces",
            "Created user management screens"
          ],
          image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800"
        },

        design: {
          title: "Modern Visual Design",
          description: "Designed prototype for Saipem to showcase the new design with UI mock-ups, visual assets, and design guide.",
          activities: [
            "Created high-fidelity modern UI",
            "Designed charts and data visualizations",
            "Developed project card components",
            "Provided technical UX recommendations to dev team"
          ],
          image: "https://images.unsplash.com/photo-1520333789090-1afc82db536a?w=800"
        }
      },

      tags: ["Legacy Modernization", "Project Management", "Internal Tool", "Data Visualization", "Enterprise App", "Italy"]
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
      thumbnail: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800",
      heroImage: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920",

      overview: {
        challenge: "DaiwaHouse needed support to transform its business around data and become a digital, data-centric company. The challenge was to leverage existing technologies and adapt to future innovation by bringing data at the center of all operations.",
        solution: "Designed a Data-Centric Assessment solution consisting of a web platform and Revit plugin. The platform provides a framework for digital transformation, helping companies assess their data maturity and implement data-driven strategies.",
        impact: [
          "Enabled digital transformation strategy",
          "Created comprehensive assessment framework",
          "Integrated data-centric approach with Revit",
          "Successful deployment across APAC region"
        ],
        duration: "12 months",
        team: "Collaborated with business team, Implementation Consultant, stakeholders, end-users, and core dev team"
      },

      process: {
        research: {
          title: "Digital Transformation Research",
          description: "Conducted user interviews and consolidated feedback to understand data transformation needs.",
          activities: [
            "Analyzed current data management practices",
            "Identified digital transformation opportunities",
            "Researched data-centric frameworks",
            "Studied technology convergence challenges"
          ],
          image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800"
        },

        ideation: {
          title: "Framework Design",
          description: "Designed framework for transforming business around data to become truly digital and data-centric.",
          activities: [
            "Created data-centric assessment framework",
            "Defined transformation methodology",
            "Designed comparison and benchmarking system",
            "Planned results visualization strategy"
          ],
          image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800"
        },

        wireframing: {
          title: "Multi-Platform Design",
          description: "Transformed user journey wireframes to high-fidelity UI screens for both web platform and Revit plugin.",
          activities: [
            "Created web platform wireframes",
            "Designed Revit plugin UI based on document structure",
            "Developed assessment interface layouts",
            "Created results and comparison screens"
          ],
          image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800"
        },

        design: {
          title: "Visual Design & Implementation",
          description: "Designed prototype for DH to showcase DCDT tool with UI mock-ups, visual assets, and design guide.",
          activities: [
            "Created high-fidelity web platform design",
            "Designed Revit plugin interface",
            "Developed icons and visual elements",
            "Provided technical UX recommendations to dev team"
          ],
          image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"
        }
      },

      tags: ["Digital Transformation", "Data-Centric", "Revit Plugin", "Web Platform", "APAC", "Japan", "Enterprise"]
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
          { name: "Balsamiq", level: 85 },
          { name: "CorelDraw", level: 80 },
          { name: "Illustrator", level: 90 }
        ]
      },
      {
        name: "UX/Usability Skills",
        items: [
          { name: "User Research & Interview", level: 95 },
          { name: "Usability Testing", level: 95 },
          { name: "Wire-framing", level: 95 },
          { name: "Prototyping", level: 95 },
          { name: "Information Architecture", level: 90 },
          { name: "Interaction Design", level: 90 },
          { name: "Design Thinking", level: 95 },
          { name: "A/B Testing", level: 85 },
          { name: "UCD (User-Centered Design)", level: 95 },
          { name: "Generative AI", level: 80 }
        ]
      },
      {
        name: "Development Skills",
        items: [
          { name: "HTML5", level: 85 },
          { name: "CSS3", level: 85 },
          { name: "JavaScript", level: 80 },
          { name: "XML", level: 75 },
          { name: "SQL", level: 70 },
          { name: "Flash ActionScript3", level: 75 }
        ]
      },
      {
        name: "Tools & Methodology",
        items: [
          { name: "Jira", level: 90 },
          { name: "Slack/Miro", level: 90 },
          { name: "Microsoft Office", level: 95 },
          { name: "Agile-Scrum", level: 95 },
          { name: "SAFe", level: 90 },
          { name: "Project Management", level: 90 }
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
      description: "Leading UX initiatives for AEC industry solutions, conducting comprehensive UX audits, and designing data-centric digital transformation platforms for global clients.",
      achievements: [
        "Recommended new approaches for complex legacy applications with user-centric design",
        "Designed intuitive Carbon Tool for internal apps and customer customizations",
        "Created responsive hi-fi layouts for Data-Centric Digital Transformation (DaiwaHouse, Japan)",
        "Conducted UX Audits for various customers across APAC and EU regions",
        "Assisted on overall UX, visual, and technical aspects within Program Increment",
        "Designed mockups for Desktop plugins (CIECC Tool for WSP, DDC Tool for Saipem)"
      ]
    },
    {
      company: "IBM India Pvt. Ltd.",
      role: "Senior UX/UI Designer & Design Lead",
      period: "Dec 2006 - Sept 2022",
      duration: "16 Years",
      location: "Pune, India",
      description: "Drove user-centered design procedures for enterprise cloud solutions, mobile applications, and web platforms. Led design initiatives for IBM Cloud Innovate Toolkit, PartnerWorld, and various client projects.",
      achievements: [
        "Led design for IBM Cloud Innovate Toolkit with AI/ML based insights",
        "Designed IBM PartnerWorld portal serving 10,000+ partners globally",
        "Created visually compelling wireframes, artifacts, icons, and mock-ups for 50+ Mobile/Web Apps",
        "Conducted UX Audits for various enterprise customers",
        "Recommended new approaches for existing business apps with user-centric design",
        "Worked on major projects: Unilever CityScape (UK), Indosat Dolphin (Indonesia)",
        "Applied IBM Design Thinking and Agile-Scrum methodologies across all projects"
      ]
    },
    {
      company: "Maximize Learning (Aptara Corp) Pvt. Ltd.",
      role: "UI Designer & Developer",
      period: "Sept 2004 - Dec 2006",
      duration: "2+ Years",
      location: "Pune, India",
      description: "Designed and developed e-learning products, LMS tools, and interactive prototypes for educational platforms.",
      achievements: [
        "Designed/Developed Layout for ecosystem (Timesheet) and Appraisal System",
        "Created Flash simulations and prototypes for eLearning products",
        "Designed web-based training prototypes and LMS tools",
        "Created education demos and Flash prototypes with micro animations for web applications"
      ]
    },
    {
      company: "Iopsis Software Pvt. Ltd.",
      role: "Web Designer & Developer",
      period: "Sept 2002 - Sept 2004",
      duration: "2 Years",
      location: "Pune, India",
      description: "Managed design phases of projects and planned product design for web services with project managers and stakeholders.",
      achievements: [
        "Managed design phases and determined requirements for Product Design (Web Services)",
        "Involved in latest technology adaptation in GUI Design",
        "Modified product architecture aligned with technology trends",
        "Provided technical support through HTML, CSS, JavaScript for Web applications"
      ]
    },
    {
      company: "Spidernet Software Solution Pvt. Ltd.",
      role: "Web Designer",
      period: "Sept 2000 - Dec 2002",
      duration: "2+ Years",
      location: "Pune, India",
      description: "Designed and developed various client websites, web portals, and Flash-based interactive experiences.",
      achievements: [
        "Designed and developed 25+ client websites and web portals",
        "Worked independently on Flash-based websites with micro interaction animations",
        "Designed logos, graphics, and web interfaces for various clients"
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
      name: "IBM Enterprise Design Thinking - Team Essentials for AI",
      issuer: "IBM",
      year: "2019",
      icon: "Lightbulb"
    },
    {
      name: "ADSK Luma Design Thinking Certified",
      issuer: "Autodesk",
      year: "2023",
      icon: "Lightbulb"
    },
    {
      name: "PRINCE2® Foundation & Practitioner",
      issuer: "AXELOS",
      year: "2014",
      icon: "Award"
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
      name: "Cloud Computing Foundation Certified®",
      issuer: "Cloud Credential Council",
      year: "2019",
      icon: "Award"
    },
    {
      name: "IBM Associate Project Manager®",
      issuer: "IBM",
      year: "2015",
      icon: "Award"
    },
    {
      name: "Salesforce User Experience Design",
      issuer: "Salesforce",
      year: "2020",
      icon: "Award"
    },
    {
      name: "SAFe® Certified",
      issuer: "Scaled Agile",
      year: "2019",
      icon: "CheckCircle"
    }
  ],

  designProcess: {
    title: "My Design Process",
    description: "A systematic approach combining IBM Design Thinking, Agile methodologies, and user-centered design principles developed through 24+ years of experience.",
    steps: [
      {
        number: "01",
        title: "Research & Discovery",
        description: "Conducting UX audits, user research, interviews, and competitive analysis to understand the problem space deeply.",
        activities: ["UX Audit", "User Research", "Stakeholder Interviews", "Competitive Analysis", "Requirements Gathering"]
      },
      {
        number: "02",
        title: "Define & Strategize",
        description: "Synthesizing insights into clear problem statements, user personas, journey maps, and design strategy.",
        activities: ["User Personas", "Journey Mapping", "Problem Definition", "Design Strategy", "Information Architecture"]
      },
      {
        number: "03",
        title: "Ideate & Design Thinking",
        description: "Applying IBM Design Thinking and ADSK Luma methodologies to generate innovative solutions.",
        activities: ["Design Thinking Workshops", "Concept Sketching", "User Flows", "Story-boarding", "Idea Validation"]
      },
      {
        number: "04",
        title: "Wireframe & Prototype",
        description: "Creating wireframes from low to high fidelity and building interactive prototypes for testing.",
        activities: ["Low-Fidelity Wireframes", "Medium-Fidelity Mockups", "High-Fidelity Prototypes", "Interactive Prototyping", "Design System"]
      },
      {
        number: "05",
        title: "Test & Iterate",
        description: "Conducting usability testing, A/B testing, and iterating based on user feedback and data.",
        activities: ["Usability Testing", "A/B Testing", "User Feedback", "Analytics Review", "Design Iteration"]
      },
      {
        number: "06",
        title: "Deliver & Collaborate",
        description: "Creating production-ready designs, design guides, and collaborating with development teams.",
        activities: ["Visual Design", "Design Guide", "Developer Handoff", "Technical Assistance", "Quality Assurance"]
      }
    ]
  },

  testimonials: [
    {
      quote: "Yogesh's expertise in transforming complex enterprise requirements into intuitive, user-centered designs is exceptional. His work on IBM Cloud Innovate Toolkit has been instrumental in improving our migration engineers' productivity.",
      author: "Michael Chen",
      role: "Senior Product Manager",
      company: "IBM Cloud"
    },
    {
      quote: "Working with Yogesh on the DaiwaHouse digital transformation project was outstanding. His ability to understand our business needs and translate them into a comprehensive data-centric platform exceeded our expectations.",
      author: "Kenji Tanaka",
      role: "Digital Transformation Director",
      company: "DaiwaHouse, Japan"
    },
    {
      quote: "Yogesh brought a fresh, user-centric perspective to our legacy applications at Saipem. His design thinking approach and attention to detail resulted in a modern, intuitive platform that our users love.",
      author: "Marco Rossi",
      role: "IT Manager",
      company: "Saipem, Italy"
    }
  ],

  stats: [
    { label: "Years Experience", value: "24+" },
    { label: "Projects Completed", value: "100+" },
    { label: "Happy Clients", value: "50+" },
    { label: "Countries Served", value: "12+" }
  ]
};
