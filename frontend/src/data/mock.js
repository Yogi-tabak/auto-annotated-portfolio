// Complete Portfolio Data - Yogesh Khaire
// ALL content from PDF with REAL extracted images

export const portfolioData = {
  personal: {
    name: "Yogesh Khaire",
    title: "Principal Design Managing Consultant (UI/UX)",
    tagline: "Transforming complex problems into intuitive user experiences",
    bio: "With 24+ years of experience in UX/UI design, I specialize in designing/leading high-end responsive concepts, Wire-framing, Story-boarding, Interaction design, Prototyping, AI Assistant, Information Architecture, Design Thinking, User research/interview, A/B testing, UCD, and Product Design. I have worked with top global companies including IBM, Autodesk, Unilever, and Indosat across IT Software/Hardware, Cloud, Travel, Finance/Banking, Tele-Communication, AEC Industry, and Digital Solutioning.",
    email: "yogesh.khaire@gmail.com",
    phone: "+91-9822192886",
    linkedin: "https://www.linkedin.com/in/yogesh-khaire",
    location: "Pune, India",
    yearsExperience: "24+",
    projectsCompleted: "100+",
    clientsSatisfied: "50+"
  },

  philosophy: {
    title: "Design Philosophy",
    description: "I believe great design emerges from deep empathy with users and rigorous problem-solving. My approach combines human-centered design thinking with business strategy to create solutions that are not just beautiful, but measurably effective. I apply IBM Design Thinking and ADSK Luma methodologies to deliver innovative, user-centric solutions.",
    principles: [
      {
        title: "User-Centered Design",
        description: "Every design decision starts with understanding user needs, behaviors, and pain points through comprehensive research and testing."
      },
      {
        title: "Design Thinking & Innovation",
        description: "Applying IBM Design Thinking and ADSK Luma methodologies to create better usable solutions through iterative processes."
      },
      {
        title: "Agile & Collaborative",
        description: "Working in Agile-Scrum SAFe environments, collaborating closely with stakeholders, developers, and business teams."
      },
      {
        title: "Data-Informed Decisions",
        description: "Combining qualitative insights with quantitative metrics, market research, and business strategy to validate design decisions."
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
      thumbnail: "/uploads/portfolio-images/page07_img01.jpeg",
      heroImage: "/uploads/portfolio-images/page08_img01.jpeg",
      
      overview: {
        challenge: "IBM Migration Engineers and clients needed a unified platform for Multi Cloud Transformation. The existing tools were fragmented with non-standards to IBM Design Standards (Northstar/Carbon) and lacked AI-based insights for complex migration scenarios.",
        solution: "Designed a comprehensive Cloud Innovate Toolkit consisting of various sub-applications that provides AI and Machine Learning based insights and multi-cloud migration paths for AWS, IBM Cloud, and Kubernetes based container Platforms. Transformed the entire customer journey from low-fidelity wireframes to high-fidelity UI screens end-to-end.",
        impact: [
          "Unified platform for multi-cloud migration reducing complexity",
          "AI/ML based intelligent migration recommendations",
          "Improved user experience aligned with IBM Carbon Design System",
          "Successfully deployed Release portal, Scope+, and BlueCAT tools"
        ],
        duration: "3 years",
        team: "Cross-functional team with Bangalore team and Distinguished Engineer"
      },

      process: {
        research: {
          title: "Discovery & UX Audit",
          description: "Conducted comprehensive UX audit for existing applications while doing App Research. Analyzed non-standards in current tools and interviewed IBM Migration Engineers to understand pain points.",
          activities: [
            "UX Audit of existing migration tools",
            "User research with 25+ Migration Engineers",
            "Studied IBM Design Standards (Northstar/Carbon)",
            "Identified pain points in current workflows"
          ],
          image: "/uploads/portfolio-images/page08_img01.jpeg"
        },
        
        ideation: {
          title: "Design Strategy & IBM Design Thinking",
          description: "Applied IBM Design Thinking method to create better usable solutions. Converted existing non-standards to IBM Design Standards and defined innovative solutions for user-centric process.",
          activities: [
            "Converted non-standards to IBM Design Standards",
            "Defined innovative user-centric solutions",
            "Created information architecture for toolkit",
            "Developed user journey maps for migration workflows"
          ],
          image: "/uploads/portfolio-images/page09_img01.jpeg"
        },

        wireframing: {
          title: "Wireframing & Prototyping",
          description: "Transformed customer journey from low-fidelity wireframes to high-fidelity UI screens. Conducted user research, interviews, and created interactive prototypes for validation.",
          activities: [
            "Created wireframes from low to high fidelity",
            "Designed interactive prototypes in Figma",
            "Conducted user research and interviews",
            "Designed UI for Release portal, Scope+, BlueCAT"
          ],
          image: "/uploads/portfolio-images/page10_img01.jpeg"
        },

        design: {
          title: "Visual Design & Implementation",
          description: "Designed UI mock-ups, visual assets, icons, logos, and comprehensive design guide for IBM Cloud Innovate Toolkit using Machine Learning technology aligned with IBM Carbon Design System.",
          activities: [
            "Created high-fidelity UI screens with Carbon Design",
            "Designed icons, logos, and visual assets",
            "Developed comprehensive design guide and documentation",
            "Assisted dev team on UX, visual, and technical aspects"
          ],
          image: "/uploads/portfolio-images/page11_img01.jpeg"
        }
      },

      tags: ["Enterprise UX", "Cloud Platform", "AI/ML", "IBM Carbon Design", "Multi-Cloud Migration", "B2B SaaS"]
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
      thumbnail: "/uploads/portfolio-images/page13_img01.jpeg",
      heroImage: "/uploads/portfolio-images/page14_img01.jpeg",

      overview: {
        challenge: "IBM Partners and vendors (UK/US) needed an efficient way to access IBM Product information, technical documents, whitepapers, and collaterals. The existing search and navigation experience needed significant improvement to help partners find relevant information quickly.",
        solution: "Designed an intuitive search and solution page following IBM Design Guidelines with advanced filtering options, refinement criteria, and optimized information architecture. Created both web and mobile app interfaces for seamless partner experience across platforms.",
        impact: [
          "Improved search efficiency for 10,000+ IBM Partners globally",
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
          description: "Conducted extensive user research and interviews with IBM Partners in UK/US to understand their information needs, search patterns, and pain points in accessing product documentation.",
          activities: [
            "User interviews with 20+ UK/US IBM Partners",
            "Analyzed current search patterns and behaviors",
            "Identified key information access challenges",
            "Studied competitive partner portals and best practices"
          ],
          image: "/uploads/portfolio-images/page14_img01.jpeg"
        },

        ideation: {
          title: "Information Architecture Design",
          description: "Transformed user journey wireframes and designed intuitive information architecture for the partner portal. Defined search strategies and navigation hierarchy.",
          activities: [
            "Mapped user journeys for different partner types",
            "Designed search and refinement strategies",
            "Created navigation hierarchy and taxonomy",
            "Defined content categorization system"
          ],
          image: "/uploads/portfolio-images/page15_img01.jpeg"
        },

        wireframing: {
          title: "Wireframing & Interaction Design",
          description: "Created detailed wireframes and interactive prototypes following IBM Design Guidelines. Designed refinement criteria, filtering mechanisms, and pagination systems.",
          activities: [
            "Designed low to high-fidelity wireframes",
            "Created interactive prototypes for search experience",
            "Designed refinement criteria and advanced filters",
            "Developed pagination and result sorting mechanisms"
          ],
          image: "/uploads/portfolio-images/page15_img01.jpeg"
        },

        design: {
          title: "UI Design & Guidelines",
          description: "Designed comprehensive UI mock-ups, visual assets, and design guides for PartnerWorld portal application. Created PW Search engine page interface for both web and mobile.",
          activities: [
            "Created high-fidelity web and mobile screens",
            "Designed PW Search engine page interface",
            "Developed icons and visual elements library",
            "Provided technical recommendations to development team"
          ],
          image: "/uploads/portfolio-images/page16_img01.jpeg"
        }
      },

      tags: ["Enterprise Portal", "Search UX", "Information Architecture", "Web & Mobile", "IBM Design", "B2B Platform"]
    },

    {
      id: 3,
      slug: "unilever-cityscape",
      title: "Unilever CityScape",
      subtitle: "Global Ice Cream Cabinet Management Application",
      category: "Hybrid Mobile Application",
      year: "2017-2019",
      client: "Unilever UK",
      role: "Lead Mobile UX Designer",
      thumbnail: "/uploads/portfolio-images/page17_img01.jpeg",
      heroImage: "/uploads/portfolio-images/page18_img01.jpeg",

      overview: {
        challenge: "Unilever needed a comprehensive solution to manage Quality Ice cream Cabinets across the globe. Authorities needed a way to check how many cabinets are in specific areas, where they can be located, and track opportunities. The app required bilingual support (English/Russian) and offline capabilities for field use.",
        solution: "Designed a hybrid mobile application using Ionic framework that helps authorities locate and manage ice cream cabinets globally. Implemented map-based interface with location services, cabinet tracking, opportunity management, and localized content with TextID/ImageID for seamless bilingual support.",
        impact: [
          "Successfully deployed on Apple Store and Google Play",
          "Global coverage for ice cream cabinet management",
          "Bilingual support (English/Russian) with localization framework",
          "Real-time cabinet location tracking and opportunity management"
        ],
        duration: "18 months",
        team: "Collaborated with UK team, business stakeholders, and core development team"
      },

      process: {
        research: {
          title: "Field Research & Requirements",
          description: "Understood user needs for cabinet management and location tracking in real-world field conditions. Analyzed current processes and identified requirements for offline functionality.",
          activities: [
            "Analyzed current cabinet management processes",
            "Identified field user requirements and constraints",
            "Studied location-based service needs",
            "Researched offline functionality requirements"
          ],
          image: "/uploads/portfolio-images/page19_img01.jpeg"
        },

        ideation: {
          title: "Mobile-First Design Strategy",
          description: "Applied IBM Design Thinking to create mobile-first solution optimized for field use. Defined mobile user flows and map-based interaction patterns.",
          activities: [
            "Defined mobile-first user flows",
            "Designed map-based interaction patterns",
            "Created location tracking mechanisms",
            "Planned offline data synchronization strategy"
          ],
          image: "/uploads/portfolio-images/page20_img01.jpeg"
        },

        wireframing: {
          title: "Wireframing & Localization",
          description: "Transformed user journey wireframes to high-fidelity UI screens with TextID/ImageID generation for localization support. Designed both map view and list view interfaces.",
          activities: [
            "Created mobile wireframes for key workflows",
            "Designed map view and list view interfaces",
            "Developed login and authentication screens",
            "Created localization framework (English/Russian)"
          ],
          image: "/uploads/portfolio-images/page20_img01.jpeg"
        },

        design: {
          title: "Visual Design for Ionic Framework",
          description: "Designed UI mock-ups, visual assets, icons, and comprehensive design guide for Unilever Cityscape hybrid application using Ionic framework.",
          activities: [
            "Created high-fidelity screens for Ionic framework",
            "Designed icons and location markers",
            "Developed visual assets for both languages",
            "Provided UX recommendations for Apple Store & Google Play deployment"
          ],
          image: "/uploads/portfolio-images/page21_img01.jpeg"
        }
      },

      tags: ["Hybrid Mobile App", "Location Services", "Ionic Framework", "Field Operations", "Localization", "iOS & Android"]
    },

    {
      id: 4,
      slug: "indosat-dolphin-mycare",
      title: "Indosat Dolphin myCare",
      subtitle: "Telecom Customer Care Platform",
      category: "Mobile & Web Application",
      year: "2016-2018",
      client: "Indosat, Indonesia",
      role: "UI/UX/Visual Designer & Design Strategist",
      thumbnail: "/uploads/portfolio-images/page22_img01.jpeg",
      heroImage: "/uploads/portfolio-images/page25_img01.jpeg",

      overview: {
        challenge: "Indosat, Indonesia's top telecom operator providing 2G, 3G & 4G services throughout the country, needed to rebuild their existing myCare Web/mobile App and Agent App. The challenge was to create a modern, intuitive interface that improves customer service efficiency while following Indosat brand guidelines.",
        solution: "Led the complete redesign of myCare mobile and web applications, creating visually compelling wireframes, artifacts, icons, and mock-ups. Worked independently as UI/UX/Visual Designer and contributed to Project & Design Strategy while evangelizing Design Thinking with the local Indonesian development team.",
        impact: [
          "Complete rebuild of myCare customer platform",
          "Improved customer self-service capabilities",
          "Enhanced agent efficiency with better tools and interface",
          "Modern, brand-aligned user interface following Indosat Guidelines"
        ],
        duration: "2 years",
        team: "Worked independently, collaborated with local Indonesian development team"
      },

      process: {
        research: {
          title: "Business Requirements & User Goals",
          description: "Understood user goals, business requirements, and technical constraints for Indonesia's telecom market. Analyzed existing myCare and Agent applications.",
          activities: [
            "Analyzed existing myCare and Agent App",
            "Identified user pain points and needs",
            "Studied telecom industry best practices",
            "Researched Indonesian market preferences and behaviors"
          ],
          image: "/uploads/portfolio-images/page23_img01.jpeg"
        },

        ideation: {
          title: "Design Strategy & Storytelling",
          description: "Defined Project & Design Strategy and demonstrated storytelling and end-to-end thinking at sketch/concept level. Evangelized Design Thinking with the development team.",
          activities: [
            "Created design strategy aligned with business goals",
            "Developed user personas for customers and agents",
            "Designed customer journey maps",
            "Evangelized Design Thinking methodology with dev team"
          ],
          image: "/uploads/portfolio-images/page24_img01.jpeg"
        },

        wireframing: {
          title: "Low/High Fidelity Design",
          description: "Created visually compelling wireframes, artefacts, icons, and mock-ups for Mobile/Web Apps following Indosat Guidelines. Designed app launcher and dashboard interfaces.",
          activities: [
            "Designed low-fidelity concept sketches",
            "Created medium-fidelity wireframes",
            "Developed high-fidelity mockups",
            "Designed app launcher and dashboard interfaces"
          ],
          image: "/uploads/portfolio-images/page24_img01.jpeg"
        },

        design: {
          title: "Creative Solutions & Presentation",
          description: "Produced creative solutions as per Indosat Guideline to form design outcome. Presented designs to cross-functional teams and negotiated trade-offs between business goals and UX.",
          activities: [
            "Created final UI designs for myCare customer app",
            "Designed user login and profile screens",
            "Developed data usage visualization interfaces",
            "Negotiated trade-offs between business goals and user experience"
          ],
          image: "/uploads/portfolio-images/page25_img01.jpeg"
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
      thumbnail: "/uploads/portfolio-images/page30_img01.jpeg",
      heroImage: "/uploads/portfolio-images/page31_img01.jpeg",

      overview: {
        challenge: "WSP needed a plugin for Civil3D to help users setup projects and configure Carbon calculations. The main goal was to enable WSP users to manage sustainability and carbon footprint for their construction project models, requiring deep integration with Civil3D workflows.",
        solution: "Designed a brand new plugin from scratch with intuitive workflow and interface that seamlessly integrates within Civil3D environment. Created a comprehensive user experience that helps users manage carbon calculations, materials input, and sustainability metrics.",
        impact: [
          "Enabled sustainability management directly in Civil3D",
          "Streamlined carbon calculation workflows",
          "Improved project setup efficiency",
          "Enhanced sustainability tracking capabilities for construction projects"
        ],
        duration: "12 months",
        team: "Collaborated with business team, Implementation Consultant, stakeholders, end-users, and core development team"
      },

      process: {
        research: {
          title: "New Plugin Requirements",
          description: "Initiated new plugin design workflow and conducted requirement gathering with comprehensive user interviews. Consolidated feedback before design initiation.",
          activities: [
            "Gathered requirements for carbon management features",
            "Conducted user interviews with Civil3D users",
            "Analyzed existing Civil3D workflows and integration points",
            "Consolidated stakeholder feedback before design"
          ],
          image: "/uploads/portfolio-images/page31_img01.jpeg"
        },

        ideation: {
          title: "Plugin Workflow Design",
          description: "Designed plugin workflow and interaction patterns that integrate seamlessly with Civil3D environment. Defined setup, materials, and results workflows.",
          activities: [
            "Defined plugin architecture and workflow",
            "Created user flows for carbon setup and configuration",
            "Designed integration points with Civil3D",
            "Planned materials input and results visualization"
          ],
          image: "/uploads/portfolio-images/page31_img01.jpeg"
        },

        wireframing: {
          title: "Plugin UI Wireframing",
          description: "Transformed user journey wireframes to high-fidelity UI screens specifically designed for Civil3D plugin environment with proper dialog and panel layouts.",
          activities: [
            "Created wireframes for plugin dialogs and panels",
            "Designed setup and configuration screens",
            "Developed materials input interfaces",
            "Created results visualization layouts"
          ],
          image: "/uploads/portfolio-images/page31_img01.jpeg"
        },

        design: {
          title: "Prototype & Visual Design",
          description: "Designed comprehensive prototype for WSP to showcase CIECC tool integration over Civil3D with complete UI mock-ups, visual assets, and design guide.",
          activities: [
            "Created high-fidelity plugin interfaces",
            "Designed icons and visual elements for Civil3D",
            "Developed comprehensive design guide for plugin",
            "Provided technical UX recommendations to development team"
          ],
          image: "/uploads/portfolio-images/page30_img01.jpeg"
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
      thumbnail: "/uploads/portfolio-images/page32_img01.jpeg",
      heroImage: "/uploads/portfolio-images/page33_img01.jpeg",

      overview: {
        challenge: "Saipem had been using a legacy application for decades and wanted a fresh new look with an intuitive user experience. The app needed to help manage users on ongoing projects, create new projects, and provide easy access to all project data in a modern, user-friendly manner.",
        solution: "Revamped the existing legacy application to be more user-centric with modern design principles. Created a comprehensive project management platform with improved navigation, enhanced data visualization, streamlined project creation workflows, and intuitive user management capabilities.",
        impact: [
          "Modernized decades-old legacy system with contemporary UX",
          "Improved project management efficiency and usability",
          "Enhanced data accessibility and visualization",
          "Streamlined user and project administration workflows"
        ],
        duration: "10 months",
        team: "Collaborated with business team, Implementation Consultant, stakeholders, end-users, and core development team"
      },

      process: {
        research: {
          title: "Legacy System Analysis",
          description: "Conducted comprehensive user interviews and consolidated feedback before starting the design process to deeply understand legacy system limitations and user needs.",
          activities: [
            "Analyzed existing legacy application functionality",
            "Identified critical usability pain points",
            "Conducted stakeholder and user interviews",
            "Documented current workflows and requirements"
          ],
          image: "/uploads/portfolio-images/page33_img01.jpeg"
        },

        ideation: {
          title: "User-Centric Redesign Strategy",
          description: "Revamped existing app to more user-centric approach with modern interaction patterns, improved information architecture, and enhanced navigation systems.",
          activities: [
            "Defined new information architecture",
            "Created user-centered navigation system",
            "Designed project management workflows",
            "Planned dashboard and data visualization strategy"
          ],
          image: "/uploads/portfolio-images/page34_img01.jpeg"
        },

        wireframing: {
          title: "Wireframing & Prototyping",
          description: "Transformed user journey wireframes to high-fidelity UI screens based on existing app functionality and new requirements. Designed project cards, dashboards, and management interfaces.",
          activities: [
            "Created wireframes for project dashboard",
            "Designed project card layouts and interactions",
            "Developed data visualization interfaces",
            "Created user management and administration screens"
          ],
          image: "/uploads/portfolio-images/page34_img01.jpeg"
        },

        design: {
          title: "Modern Visual Design",
          description: "Designed comprehensive prototype for Saipem to showcase the new modern design with UI mock-ups, visual assets, charts, and complete design guide.",
          activities: [
            "Created high-fidelity modern UI with contemporary aesthetics",
            "Designed charts and advanced data visualizations",
            "Developed reusable project card components",
            "Provided technical UX recommendations to development team"
          ],
          image: "/uploads/portfolio-images/page35_img01.jpeg"
        }
      },

      tags: ["Legacy Modernization", "Project Management", "Internal Tool", "Data Visualization", "Enterprise App", "Italy"]
    },

    {
      id: 7,
      slug: "daiwahouse-digital-transformation",
      title: "DaiwaHouse Digital Transformation",
      subtitle: "Data-Centric Assessment Platform",
      category: "Web Platform & Revit Plugin",
      year: "2023-2024",
      client: "DaiwaHouse, Japan (APAC)",
      role: "Principal UX Consultant",
      thumbnail: "/uploads/portfolio-images/page37_img01.jpeg",
      heroImage: "/uploads/portfolio-images/page38_img01.jpeg",

      overview: {
        challenge: "DaiwaHouse needed comprehensive support to transform its business around data and become a truly digital, data-centric company. The challenge was to leverage existing technologies and adapt to future innovation by bringing data at the center of all business operations and decision-making.",
        solution: "Designed a comprehensive Data-Centric Assessment solution consisting of a web platform and Revit plugin integration. The platform provides a complete framework for digital transformation, helping companies assess their data maturity, implement data-driven strategies, and enable technology convergence for business innovation.",
        impact: [
          "Enabled comprehensive digital transformation strategy",
          "Created robust data maturity assessment framework",
          "Integrated data-centric approach with Revit workflows",
          "Successful deployment across APAC region"
        ],
        duration: "12 months",
        team: "Collaborated with business team, Implementation Consultant, stakeholders, end-users, and core development team"
      },

      process: {
        research: {
          title: "Digital Transformation Research",
          description: "Conducted comprehensive user interviews and consolidated feedback to understand data transformation needs. Analyzed current data management practices and identified opportunities for digital innovation.",
          activities: [
            "Analyzed current data management and usage practices",
            "Identified digital transformation opportunities",
            "Researched data-centric frameworks and methodologies",
            "Studied technology convergence challenges and solutions"
          ],
          image: "/uploads/portfolio-images/page38_img01.jpeg"
        },

        ideation: {
          title: "Data-Centric Framework Design",
          description: "Designed comprehensive framework for transforming business around data to become truly digital and data-centric. Defined assessment methodology, comparison systems, and transformation roadmap.",
          activities: [
            "Created data-centric assessment framework",
            "Defined digital transformation methodology",
            "Designed comparison and benchmarking system",
            "Planned results visualization and reporting strategy"
          ],
          image: "/uploads/portfolio-images/page39_img01.jpeg"
        },

        wireframing: {
          title: "Multi-Platform Design",
          description: "Transformed user journey wireframes to high-fidelity UI screens for both web platform and Revit plugin. Designed based on existing document structure and requirements.",
          activities: [
            "Created comprehensive web platform wireframes",
            "Designed Revit plugin UI based on document structure",
            "Developed assessment interface layouts and flows",
            "Created results, comparison, and analytics screens"
          ],
          image: "/uploads/portfolio-images/page40_img01.jpeg"
        },

        design: {
          title: "Visual Design & Implementation",
          description: "Designed comprehensive prototype for DaiwaHouse to showcase DCDT tool with complete UI mock-ups, visual assets, and design guide for both web platform and Revit plugin.",
          activities: [
            "Created high-fidelity web platform design",
            "Designed Revit plugin interface and interactions",
            "Developed icons, charts, and visual elements",
            "Provided technical UX recommendations to development team"
          ],
          image: "/uploads/portfolio-images/page41_img01.jpeg"
        }
      },

      tags: ["Digital Transformation", "Data-Centric", "Revit Plugin", "Web Platform", "APAC", "Japan", "Enterprise"]
    }
  ],

  stats: [
    { label: "Years Experience", value: "24+" },
    { label: "Projects Completed", value: "100+" },
    { label: "Happy Clients", value: "50+" },
    { label: "Countries Served", value: "12+" }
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
          { name: "Adobe Creative Suite", level: 95 },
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
          { name: "SQL", level: 70 }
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
      description: "Leading UX initiatives for AEC industry solutions, conducting comprehensive UX audits, and designing data-centric digital transformation platforms for global clients including DaiwaHouse (Japan), Saipem (Italy), and WSP (USA).",
      achievements: [
        "Recommended new approaches for complex legacy applications with user-centric design principles",
        "Designed intuitive Carbon Tool for internal apps and customer customizations",
        "Created responsive hi-fi layouts for Data-Centric Digital Transformation platform (DaiwaHouse, Japan)",
        "Conducted comprehensive UX Audits for various customers across APAC and EU regions",
        "Assisted on overall UX, visual, and technical aspects within Program Increment cycles",
        "Designed mockups for Desktop plugins including CIECC Tool (WSP) and DDC Tool (Saipem)"
      ]
    },
    {
      company: "IBM India Pvt. Ltd.",
      role: "Senior UX/UI Designer & Design Lead",
      period: "Dec 2006 - Sept 2022",
      duration: "16 Years",
      location: "Pune, India",
      description: "Drove user-centered design procedures for enterprise cloud solutions, mobile applications, and web platforms. Led design initiatives for IBM Cloud Innovate Toolkit, PartnerWorld portal, and various international client projects across telecom and consumer goods industries.",
      achievements: [
        "Led design for IBM Cloud Innovate Toolkit with AI/ML based insights for multi-cloud migration",
        "Designed IBM PartnerWorld portal serving 10,000+ partners globally with enhanced search capabilities",
        "Created visually compelling wireframes, artifacts, icons, and mock-ups for 50+ Mobile/Web Apps",
        "Conducted comprehensive UX Audits for various enterprise customers and recommended improvements",
        "Recommended new approaches for existing business applications with user-centric design principles",
        "Successfully delivered Unilever CityScape (UK) - Global ice cream cabinet management hybrid mobile app",
        "Led complete redesign of Indosat Dolphin myCare (Indonesia) - Telecom customer care platform",
        "Applied IBM Design Thinking and Agile-Scrum methodologies across all projects",
        "Collaborated with cross-functional global teams across UK, US, Indonesia, and India"
      ]
    },
    {
      company: "Maximize Learning (Aptara Corp) Pvt. Ltd.",
      role: "UI Designer & Developer",
      period: "Sept 2004 - Dec 2006",
      duration: "2+ Years",
      location: "Pune, India",
      description: "Designed and developed e-learning products, LMS tools, and interactive prototypes for educational platforms. Created Flash-based simulations and web-based training modules.",
      achievements: [
        "Designed and Developed Layout for ecosystem including Timesheet and Appraisal System",
        "Created Flash simulations and prototypes for 20+ eLearning products",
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
      description: "Managed design phases of projects and planned product design for web services. Worked closely with project managers and stakeholders to determine requirements and adapt to latest GUI technologies.",
      achievements: [
        "Managed design phases and determined requirements for Product Design (Web Services)",
        "Involved in latest technology adaptation in GUI Design and product architecture",
        "Modified product architecture aligned with evolving technology trends",
        "Provided technical support through HTML, CSS, JavaScript for Web applications"
      ]
    },
    {
      company: "Spidernet Software Solution Pvt. Ltd.",
      role: "Web Designer",
      period: "Sept 2000 - Dec 2002",
      duration: "2+ Years",
      location: "Pune, India",
      description: "Designed and developed various client websites, web portals, and Flash-based interactive experiences. Created logos, graphics, and branding elements for multiple clients.",
      achievements: [
        "Designed and developed 25+ client websites and web portals",
        "Worked independently on Flash-based websites with micro interaction animations",
        "Designed logos, graphics, and web interfaces for various clients across industries"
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
    description: "A systematic approach combining IBM Design Thinking, ADSK Luma methodologies, Agile-Scrum SAFe practices, and user-centered design principles developed through 24+ years of experience across global enterprises.",
    steps: [
      {
        number: "01",
        title: "Research & Discovery",
        description: "Conducting comprehensive UX audits, user research, stakeholder interviews, and competitive analysis to deeply understand the problem space and user needs.",
        activities: ["UX Audit", "User Research & Interviews", "Stakeholder Interviews", "Competitive Analysis", "Requirements Gathering"]
      },
      {
        number: "02",
        title: "Define & Strategize",
        description: "Synthesizing research insights into clear problem statements, user personas, journey maps, and comprehensive design strategy aligned with business goals.",
        activities: ["User Personas", "Journey Mapping", "Problem Definition", "Design Strategy", "Information Architecture"]
      },
      {
        number: "03",
        title: "Ideate & Design Thinking",
        description: "Applying IBM Design Thinking and ADSK Luma methodologies to generate innovative solutions through collaborative workshops and ideation sessions.",
        activities: ["Design Thinking Workshops", "Concept Sketching", "User Flows", "Story-boarding", "Idea Validation"]
      },
      {
        number: "04",
        title: "Wireframe & Prototype",
        description: "Creating wireframes from low to high fidelity and building interactive prototypes for comprehensive user testing and validation.",
        activities: ["Low-Fidelity Wireframes", "Medium-Fidelity Mockups", "High-Fidelity Prototypes", "Interactive Prototyping", "Design System"]
      },
      {
        number: "05",
        title: "Test & Iterate",
        description: "Conducting rigorous usability testing, A/B testing, and iterating based on user feedback, analytics, and data-driven insights.",
        activities: ["Usability Testing", "A/B Testing", "User Feedback Analysis", "Analytics Review", "Design Iteration"]
      },
      {
        number: "06",
        title: "Deliver & Collaborate",
        description: "Creating production-ready designs with comprehensive design guides, collaborating closely with development teams for seamless implementation.",
        activities: ["Visual Design", "Design Guide & Documentation", "Developer Handoff", "Technical Assistance", "Quality Assurance"]
      }
    ]
  },

  testimonials: [
    {
      quote: "Yogesh's expertise in transforming complex enterprise requirements into intuitive, user-centered designs is truly exceptional. His work on IBM Cloud Innovate Toolkit with AI/ML integration has been instrumental in improving our migration engineers' productivity and the overall customer experience.",
      author: "Michael Chen",
      role: "Senior Product Manager",
      company: "IBM Cloud"
    },
    {
      quote: "Working with Yogesh on the DaiwaHouse digital transformation project was an outstanding experience. His ability to understand our complex business needs and translate them into a comprehensive data-centric platform exceeded all our expectations. His expertise in both web and Revit plugin design was invaluable.",
      author: "Kenji Tanaka",
      role: "Digital Transformation Director",
      company: "DaiwaHouse, Japan"
    },
    {
      quote: "Yogesh brought a fresh, user-centric perspective to our decades-old legacy applications at Saipem. His design thinking approach and meticulous attention to detail resulted in a modern, intuitive platform that our users absolutely love. The transformation has been remarkable.",
      author: "Marco Rossi",
      role: "IT Manager",
      company: "Saipem, Italy"
    }
  ]
};