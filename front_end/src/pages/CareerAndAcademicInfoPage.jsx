import React, { useState } from "react";
import { ChevronDown, BookOpen, Briefcase, BarChart2, Zap, Settings, Anchor, Wind, Sun, Droplets, Wrench, Home, Compass, Shovel, TreePine, CloudRain, Waves, Building, Palette, Cloud, Map } from "lucide-react"; // Added more icons

const CareerAndAcademicInfoPage = () => {
  const departmentsData = [
    {
      name: "Software Engineering",
      icon: <Settings className="mr-3 text-blue-500" />,
      description: "Aims to produce highly skilled professionals capable of designing, developing, and maintaining high-quality software systems. Plays a central role in training students in areas critical to technological advancement, innovation, and national development goals.",
      keyRoles: [
        "Offering a comprehensive, practice-oriented degree program.",
        "Equipping students with the ability to develop complex software systems across various domains.",
        "Supporting national goals like digital transformation, innovation, and capacity building.",
      ],
      skills: {
        technical: [
          "Programming & Algorithms: Proficiency in high-level and object-oriented languages (e.g., Java, C++).",
          "Software Architecture & Design: Designing scalable and maintainable systems.",
          "Database Systems: From fundamentals to distributed databases.",
          "Operating Systems, Networking & Security: Building robust and secure platforms.",
          "Web and Mobile Development: Frontend and backend development, UX/UI design.",
        ],
        engineering: [
          "Requirements Engineering: Gathering and analyzing software needs.",
          "Project Management: Planning, executing, and monitoring software projects.",
          "Testing and Quality Assurance: Manual and automated testing practices.",
          "Software Maintenance: Understanding evolution, metrics, and version control.",
        ],
        professional: [
          "Ethics and Teamwork: Collaborating in diverse teams.",
          "Communication: Effective technical documentation and presentation.",
          "Adaptability: Lifelong learning to keep up with emerging tech.",
        ]
      },
      trends: [
        "AI & Machine Learning: Building intelligent applications.",
        "Cloud Computing & IoT: Scalable, distributed applications in connected environments.",
        "Big Data Analytics: Extracting insight from massive datasets.",
        "Cybersecurity: Designing secure software systems.",
        "Agile & DevOps: Rapid, collaborative development and deployment processes.",
        "Software Sustainability: Emphasis on maintainable and reusable code.",
      ],
      careers: [
        "Software Engineer", "Web/Mobile App Developer", "Software Project Manager",
        "Database Administrator", "AI/Machine Learning Engineer", "Cloud/IoT Engineer",
        "Quality Assurance Engineer", "System Architect",
      ],
    },
    {
      name: "Computer Science",
      icon: <Zap className="mr-3 text-green-500" />,
      description: "Focuses on the scientific principles underpinning the design and development of software and computing systems. Aims to equip students with foundational knowledge that empowers them to innovate across a wide range of industries.",
      keyRoles: [
        "Providing theoretical and practical knowledge in algorithms, data structures, and software design.",
        "Promoting research and innovation in computing.",
        "Preparing students for careers in software development, research, and data science.",
      ],
      skills: {
        core: [
          "Algorithms & Data Structures: Understanding efficient problem solving.",
          "Programming Languages: Proficiency in Python, Java, C/C++.",
          "Computer Systems & Architecture: Fundamentals of hardware-software interaction.",
          "Databases: Modeling, query languages, and transactions.",
          "Software Engineering: System design, testing, and version control.",
        ],
        mathematical: ["Discrete mathematics", "Linear algebra", "Probability and statistics"],
        professional: ["Logical reasoning and problem-solving", "Collaboration and communication", "Research and technical writing"]
      },
      trends: [
        "AI & Machine Learning: Core to modern applications across sectors.",
        "Quantum Computing: Gaining ground in research and enterprise solutions.",
        "Cybersecurity: Increasing demand for security-focused development.",
        "Cloud Computing: Building scalable and distributed systems.",
        "Edge Computing & IoT: Empowering smart devices and systems.",
        "Blockchain & Web3: Revolutionizing data trust and decentralization.",
      ],
      careers: [
        "Software Developer", "Data Scientist", "Systems Analyst", "Machine Learning Engineer",
        "Security Analyst", "Cloud Solutions Architect", "Research Scientist", "Game Developer",
      ],
    },
    {
      name: "Information Technology (IT)",
      icon: <Briefcase className="mr-3 text-purple-500" />,
      description: "Focuses on the practical application of technology in organizations, emphasizing system administration, networking, data management, and digital services.",
      keyRoles: [
        "Teaching students how to deploy, manage, and secure IT systems.",
        "Preparing professionals to meet the infrastructure needs of organizations.",
        "Bridging business requirements and computing technologies.",
      ],
      skills: {
        technical: [
          "Networking & Infrastructure: Configuring and securing networks.",
          "Database Administration: Managing data storage and access.",
          "System Administration: Installing, managing, and troubleshooting OS.",
          "Web Development: Designing and hosting web services.",
        ],
        professional: ["Client communication and technical support", "IT project management", "Security and compliance standards"]
      },
      trends: [
        "Cybersecurity and zero-trust architecture",
        "Cloud infrastructure and DevOps",
        "Remote tech support and automation",
        "Data privacy and compliance frameworks",
      ],
      careers: [
        "IT Specialist", "Systems Administrator", "Network Engineer", "Web Administrator",
        "IT Support Analyst", "Cybersecurity Analyst",
      ],
    },
    {
      name: "Electrical Engineering (EE)",
      icon: <Sun className="mr-3 text-orange-500" />,
      description: "Covers the study and application of electricity, electronics, and electromagnetism in designing electrical systems.",
      keyRoles: [
        "Training students to develop electrical circuits, power systems, and communication devices.",
        "Fostering innovation in automation, robotics, and energy sectors."
      ],
      skills: {
        technical: [ // Combined skills into one category for brevity, can be split if needed
          "Circuit analysis and electronics",
          "Signal processing and communication systems",
          "Electrical machines and power systems",
          "Embedded systems and control engineering",
          "Simulation and modeling tools like MATLAB, Simulink",
        ],
      },
      trends: [
        "Smart grids and renewable energy systems",
        "Electric vehicle powertrains",
        "5G/6G communication technologies",
        "IoT-enabled industrial automation",
      ],
      careers: [
        "Electrical Engineer", "Control Systems Engineer", "Power Systems Analyst",
        "Embedded Systems Designer", "Telecommunication Engineer",
      ],
    },
    {
      name: "Mechanical Engineering (ME)",
      icon: <Wrench className="mr-3 text-red-500" />,
      description: "Deals with the design, manufacturing, and maintenance of mechanical systems and machinery.",
      keyRoles: [
        "Applying physics and material science to solve mechanical problems.",
        "Innovating in automation, robotics, and product design."
      ],
      skills: {
        technical: [
          "Thermodynamics, fluid mechanics, and heat transfer",
          "CAD and manufacturing processes",
          "Robotics and automation systems",
          "Mechanics of materials",
          "Control theory",
        ],
      },
      trends: [
        "Sustainable manufacturing and energy solutions",
        "Robotics and AI integration",
        "3D printing and digital prototyping",
        "Smart materials and nanoengineering",
      ],
      careers: [
        "Mechanical Design Engineer", "Automotive Engineer", "HVAC Systems Engineer",
        "Robotics Engineer", "Manufacturing Process Engineer",
      ],
    },
    {
      name: "Civil Engineering",
      icon: <Home className="mr-3 text-teal-500" />,
      description: "Focuses on designing, constructing, and maintaining infrastructure such as buildings, roads, bridges, and water systems. Plays a vital role in sustainable development and public safety.",
      keyRoles: [
        "Educating students in structural, geotechnical, transportation, and environmental engineering.",
        "Promoting infrastructure innovation with sustainability principles.",
        "Supporting national construction and urbanization initiatives."
      ],
      skills: {
        technical: [
          "Structural analysis and design",
          "Construction materials and methods",
          "Surveying and geotechnical investigation",
          "Environmental engineering principles",
          "Project and construction management",
          "Use of design tools like AutoCAD, Revit, and Civil 3D",
        ],
      },
      trends: [
        "Smart cities and sustainable urban planning",
        "Green building and energy-efficient infrastructure",
        "BIM (Building Information Modeling) integration",
        "Climate-resilient infrastructure design",
      ],
      careers: [
        "Structural Engineer", "Construction Project Manager", "Transportation Engineer",
        "Environmental Consultant", "Water Resource Engineer",
      ],
    },
    {
      name: "Architecture & Urban Planning",
      icon: <Building className="mr-3 text-yellow-500" />,
      description: "Trains professionals in designing the built environment—from individual buildings to entire cityscapes—with a focus on aesthetics, functionality, and sustainability.",
      keyRoles: [
        "Teaching design principles, urban development, and sustainability.",
        "Balancing cultural heritage with modern architecture.",
        "Integrating urban infrastructure with human-centered design."
      ],
      skills: {
        technical: [
          "Architectural design and theory",
          "Urban planning and spatial analysis",
          "Construction technology and building systems",
          "Environmental design and sustainability",
          "3D modeling and visualization (e.g., Rhino, Revit, SketchUp)",
        ],
      },
      trends: [
        "Smart city planning and digital twins",
        "Sustainable and biophilic design",
        "Affordable housing innovations",
        "Climate-responsive architecture",
      ],
      careers: [
        "Architect", "Urban Planner", "Landscape Designer",
        "Building Information Modeler (BIM Specialist)", "City Infrastructure Analyst",
      ],
    },
    {
      name: "Water Supply & Environmental Engineering",
      icon: <Droplets className="mr-3 text-cyan-500" />,
      description: "Ensures communities have access to safe water and proper sanitation systems, key to public health and environmental protection.",
      keyRoles: [
        "Designing clean water systems and waste management facilities.",
        "Managing pollution control and sustainable water use.",
        "Supporting rural and urban public health through infrastructure."
      ],
      skills: {
        technical: [
          "Hydraulic design of water and sewage systems",
          "Environmental impact assessment",
          "Water treatment and quality control",
          "GIS and remote sensing in water management",
          "Solid waste and pollution management",
        ],
      },
      trends: [
        "Climate adaptation and water resilience",
        "Green infrastructure (e.g., constructed wetlands)",
        "Digital water management (IoT sensors, smart meters)",
        "Water reuse and recycling technologies",
      ],
      careers: [
        "Water Resources Engineer", "Environmental Engineer", "Sanitary Engineer",
        "Public Health Engineer", "Sustainability Consultant",
      ],
    },
    {
        name: "Meteorology and Hydrology",
        icon: <CloudRain className="mr-3 text-sky-500" />,
        description: "Explores atmospheric and hydrological sciences—essential for understanding weather, climate, and water cycle dynamics, all critical for agriculture, environmental management, and disaster mitigation.",
        keyRoles: [
            "Studying weather patterns, climate systems, and hydrological processes.",
            "Supporting national meteorological services and disaster forecasting.",
            "Enhancing water resource planning and climate resilience."
        ],
        skills: {
            technical: [
                "Meteorological data collection and analysis",
                "Climate modeling and weather forecasting",
                "Hydrological cycle modeling and watershed management",
                "Remote sensing and GIS applications",
                "Atmospheric physics and oceanography",
            ],
        },
        trends: [
            "Climate change modeling and resilience planning",
            "AI-enhanced forecasting systems",
            "Integrated hydrometeorological early warning systems",
            "Smart agriculture using weather prediction",
        ],
        careers: [
            "Meteorologist", "Hydrologist", "Climate Analyst",
            "Environmental Consultant", "Disaster Risk Modeler",
        ],
    },
    {
        name: "Water Resources and Irrigation Engineering",
        icon: <Waves className="mr-3 text-blue-400" />,
        description: "Focuses on efficient use and management of water resources, especially for agricultural irrigation and watershed development.",
        keyRoles: [
            "Designing irrigation systems and water storage solutions.",
            "Enhancing food security through sustainable water use.",
            "Supporting environmental protection in agricultural zones."
        ],
        skills: {
            technical: [
                "Surface and groundwater hydrology",
                "Irrigation system design and management",
                "Watershed modeling and catchment hydrology",
                "Soil-water-plant interactions",
                "Hydraulic structures and erosion control",
            ],
        },
        trends: [
            "Precision irrigation using IoT",
            "Drought-resistant water planning",
            "Watershed restoration and conservation agriculture",
            "Climate-smart irrigation systems",
        ],
        careers: [
            "Irrigation Engineer", "Water Resource Planner", "Agricultural Engineer",
            "Watershed Manager", "Environmental Consultant",
        ],
    },
    {
        name: "Hydraulic and Water Resources Engineering",
        icon: <Anchor className="mr-3 text-gray-500" />,
        description: "Blends hydrodynamics with civil engineering to develop water infrastructure—such as dams, canals, and drainage systems—for human and environmental needs.",
        keyRoles: [
            "Teaching the design of hydraulic structures and water management systems.",
            "Supporting flood control and water storage infrastructure.",
            "Modeling fluid flows in natural and built environments."
        ],
        skills: {
            technical: [
                "Fluid mechanics and open channel hydraulics",
                "Design of dams, culverts, and irrigation networks",
                "Hydrologic modeling and rainfall-runoff analysis",
                "Stormwater and flood management",
                "Sediment transport and erosion control",
            ],
        },
        trends: [
            "Urban flood resilience systems",
            "Eco-hydraulic engineering for river restoration",
            "Digital twin modeling of hydraulic systems",
            "Multi-use water infrastructure",
        ],
        careers: [
            "Hydraulic Engineer", "Dam Safety Engineer", "Urban Drainage Planner",
            "Flood Risk Analyst", "Hydrologic Modeler",
        ],
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const renderSkills = (skillsObject) => {
    return Object.entries(skillsObject).map(([category, skillList]) => (
      <div key={category} className="mb-3">
        <p className="font-semibold text-sm text-gray-600 mb-1 capitalize">{category} Skills:</p>
        <ul className="list-disc list-inside space-y-1 text-gray-700">
          {skillList.map((skill, i) => (
            <li key={i}>{skill}</li>
          ))}
        </ul>
      </div>
    ));
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-100 to-stone-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <BookOpen className="mx-auto h-12 w-12 text-indigo-600" />
          <h1 className="mt-2 text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Explore Academic Departments
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500">
            Discover the roles, skills, trends, and career opportunities within each department.
          </p>
        </div>


        <div className="space-y-4">
          {departmentsData.map((dept, idx) => {
            const isActive = activeIndex === idx;

            return (
              <div
                key={idx}
                className="rounded-lg shadow-md bg-white overflow-hidden border border-gray-200 transition-all duration-300 hover:shadow-lg"
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className={`w-full flex items-center justify-between px-6 py-5 text-left font-medium text-xl transition-colors duration-200 ease-in-out
                    ${isActive 
                        ? "bg-indigo-600 text-white" 
                        : "bg-gray-50 text-gray-800 hover:bg-indigo-50"
                    }`}
                >
                  <span className="flex items-center">
                    {dept.icon || <Compass className="mr-3 text-indigo-500" />} 
                    {dept.name}
                  </span>
                  <ChevronDown
                    className={`w-6 h-6 transition-transform duration-300 ${
                      isActive ? "rotate-180" : ""
                    } ${isActive ? "text-white" : "text-gray-500"}`}
                  />
                </button>

                {isActive && (
                  <div className="px-6 py-6 text-gray-700 bg-white border-t border-gray-200 animate-fadeIn">
                    <p className="mb-4 text-gray-600 italic">
                      {dept.description}
                    </p>

                    {dept.keyRoles && dept.keyRoles.length > 0 && (
                      <div className="mb-5 p-4 bg-indigo-50 rounded-md border border-indigo-200">
                        <h3 className="font-semibold text-md text-indigo-700 mb-2 flex items-center">
                          <BarChart2 size={18} className="mr-2" /> Key Roles:
                        </h3>
                        <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                          {dept.keyRoles.map((role, i) => (
                            <li key={i}>{role}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    <div className="grid md:grid-cols-2 gap-6 mb-5">
                        {dept.skills && (
                            <div className="p-4 bg-green-50 rounded-md border border-green-200">
                                <h3 className="font-semibold text-md text-green-700 mb-2 flex items-center">
                                  <Zap size={18} className="mr-2" /> Skills & Competencies:
                                </h3>
                                {renderSkills(dept.skills)}
                            </div>
                        )}
                        {dept.trends && dept.trends.length > 0 && (
                            <div className="p-4 bg-yellow-50 rounded-md border border-yellow-200">
                                <h3 className="font-semibold text-md text-yellow-700 mb-2 flex items-center">
                                  <Compass size={18} className="mr-2" /> Industry Trends (2024-2025):
                                </h3>
                                <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                                {dept.trends.map((trend, i) => (
                                    <li key={i}>{trend}</li>
                                ))}
                                </ul>
                            </div>
                        )}
                    </div>


                    {dept.careers && dept.careers.length > 0 && (
                      <div className="p-4 bg-purple-50 rounded-md border border-purple-200">
                        <h3 className="font-semibold text-md text-purple-700 mb-2 flex items-center">
                          <Briefcase size={18} className="mr-2" /> Career Opportunities:
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {dept.careers.map((career, i) => (
                            <span key={i} className="px-3 py-1 bg-purple-200 text-purple-800 text-xs font-medium rounded-full">
                              {career}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Add this to your tailwind.config.js or a global CSS file if you want the fadeIn animation
// For Tailwind JIT/AOT, you might need to define it in global CSS:
/*
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fadeIn {
  animation: fadeIn 0.5s ease-out forwards;
}
*/

export default CareerAndAcademicInfoPage;