import type { ReactNode } from "react";

export interface ProgrammeDetails {
  start: string;
  duration: string;
  hours: string;
  fee: string;
  registration: string;
  inquiry: string;
}

export interface Trainer {
  slug: string;
  name: string;
  image: string;
  bio: ReactNode;
  courses: string[];
  linkToFullProfile: string;
}

export interface CompanyLogo {
  name: string;
  initials: string;
  background: string;
  foreground: string;
}

export interface LearningPath {
  slug: string;
  number: string;
  title: string;
  category: string;
  caption?: string;
  description: string;
  courses: string[];
  capstone?: string;
  outcome: string;
  heroImage: string;
  details: ProgrammeDetails;
  trainers: Trainer[];
  companies: CompanyLogo[];
}

type SectionType = "heroImage" | "details" | "trainers" | "companies";

const baseLearningPaths: Omit<LearningPath, SectionType>[] = [
  {
    slug: "python-programming-for-scientific-and-data-applications",
    number: "01",
    title: "Python Programming for Scientific and Data Applications",
    category: "Professional Learning Path",
    caption:
      "Build professional Python programming, scientific computing and data analysis capabilities.",
    description:
      "Develop professional Python programming skills and apply them to numerical and scientific computing, data management, exploratory data analysis, data visualization and automated reporting.",
    courses: [
      "Python Programming: Writing Clean, Efficient and Maintainable Code",
      "Array Computing and Linear Algebra with NumPy",
      "Data Preparation and Preparation with Pandas",
      "Applied Statistical Analysis and Predictive Modelling",
      "Data Visualization with Python, Matplotlib and Seaborn",
    ],
    outcome:
      "Equip learners to write clean, efficient and maintainable Python code; develop applications for scientific and numerical computing; manage, process and analyze datasets; conduct exploratory data analysis; create meaningful data visualizations; and automate analytical processes and reporting.",
  },
  {
    slug: "r-programming-for-statistical-computing-and-data-analysis",
    number: "02",
    title: "R Programming for Statistical Computing and Data Analysis",
    category: "Professional Learning Path",
    caption:
      "Build professional R programming, statistical computing and data analysis capabilities.",
    description:
      "Develop professional R programming skills and apply them to numerical and statistical computing, scientific research, data management, exploratory data analysis, data visualization and automated reporting.",
    courses: [
      "R Programming: Writing Clean, Efficient and Maintainable Code",
      "Array Computing and Linear Algebra with R",
      "Data Preparation and Management with Tidyverse",
      "Applied Statistical Analysis and Predictive Modelling",
      "Data Visualization with R, ggplot2 and the Grammar of Graphics",
    ],
    outcome:
      "Equip learners to write clean, efficient and maintainable R code; develop applications for numerical, statistical and scientific computing; manage, transform and analyze datasets; conduct exploratory data analysis; create meaningful and publication-quality data visualizations; and automate analytical workflows and reporting.",
  },
  {
    slug: "professional-business-intelligence-engineering-with-microsoft-power-bi",
    number: "09",
    title:
      "Professional Business Intelligence Engineering with Microsoft Power BI",
    category: "Professional Learning Path",
    caption:
      "Develop professional business intelligence, data modelling, analytics and enterprise reporting capabilities using Microsoft Power BI.",
    description:
      "Develop comprehensive business intelligence engineering skills using the Microsoft data and analytics ecosystem. Learn to prepare, transform, model, analyse and visualise business data; develop interactive Power BI reports and dashboards; integrate relational databases; and deploy automated enterprise business intelligence solutions.",
    courses: [
      "Microsoft Excel and Spreadsheet Analytics",
      "Data Preparation and Transformation with Power Query",
      "Data Modelling and Analytical Modelling with Power Pivot",
      "Power BI Development and Reporting",
      "Data Analysis Expressions (DAX) for Data Modelling and Analytics",
      "Advanced Reporting and Enterprise Deployment",
      "SQL and Database Integration for Business Intelligence",
      "Enterprise Business Intelligence Automation and Integration",
    ],
    capstone:
      "Design, develop and deploy an end-to-end enterprise business intelligence solution using Microsoft Excel, Power Query, Power Pivot, Power BI, DAX and SQL. Integrate multiple data sources, develop analytical data models, build interactive dashboards, implement enterprise reporting and automate business intelligence workflows.",
    outcome:
      "Equip learners to develop complete business intelligence solutions; prepare and transform data using Power Query; design analytical data models using Power Pivot; develop interactive reports and dashboards using Power BI; implement advanced analytical calculations using DAX; integrate relational databases; and deploy, automate and maintain enterprise reporting solutions.",
  },
  {
    slug: "frontend-engineering",
    number: "02",
    title: "Frontend Engineering",
    category: "Professional Learning Path",
    description:
      "Develop professional frontend engineering skills and apply them to designing, building and maintaining modern, responsive and type-safe web applications using contemporary frontend technologies.",
    courses: [
      "Git and GitHub for Professional Software Development",
      "Engineering Reproducible Development Environments",
      "HTML5 and CSS3 for Modern Web Development",
      "Tailwind CSS for Modern Web Development",
      "JavaScript Programming for Modern Web Development",
      "Building Type-Safe Applications with TypeScript",
      "UI/UX Design and Prototyping with Figma",
      "Engineering Frontend Applications with React",
      "Frontend Application Engineering with Next.js",
    ],
    capstone:
      "Design and build a production-ready frontend application using React and Next.js.",
    outcome:
      "Equip learners to engineer responsive, accessible and maintainable frontend applications; implement interactive user interfaces; apply modern JavaScript and TypeScript programming practices; develop reusable React components; and build production-ready web applications using Next.js.",
  },
  {
    slug: "backend-engineering",
    number: "03",
    title: "Backend Engineering",
    category: "Professional Learning Path",
    description:
      "Develop professional backend engineering skills and apply them to server-side application development, database integration, API engineering and scalable backend architecture using Python and FastAPI.",
    courses: [
      "Linux System Administration for Production Engineering",
      "Command-Line Engineering for Professional Software Development",
      "Git and GitHub for Professional Software Development",
      "Engineering Reproducible Development Environments",
      "Python Programming for Software Engineering",
      "Professional SQL Programming with PostgreSQL",
      "High-Performance API Engineering with Python and FastAPI",
    ],
    capstone:
      "Design, implement, test, document and deploy a production-ready backend application and REST API using Python and FastAPI.",
    outcome:
      "Equip learners to engineer robust and maintainable backend applications; design and implement high-performance REST APIs; integrate relational databases; implement authentication, authorization and application security; and deploy scalable server-side systems using Python and FastAPI.",
  },
  {
    slug: "full-stack-product-engineering",
    number: "04",
    title: "Full-Stack Product Engineering",
    category: "Professional Learning Path",
    description:
      "Develop comprehensive full-stack engineering skills and apply them to designing, building, integrating and deploying complete, production-ready software products using Python, FastAPI and Next.js.",
    courses: [
      "Command-Line Engineering for Professional Software Development",
      "Git and GitHub for Professional Software Development",
      "Engineering Reproducible Development Environments",
      "Python Programming for Software Engineering",
      "Professional SQL Programming with PostgreSQL",
      "HTML5 and CSS3 for Modern Web Development",
      "Tailwind CSS for Modern Web Development",
      "JavaScript Programming for Modern Web Development",
      "Building Type-Safe Applications with TypeScript",
      "Engineering Frontend Applications with React",
      "Frontend Application Engineering with Next.js",
      "High-Performance API Engineering with Python and FastAPI",
      "Docker and Containerization Engineering",
      "CI/CD Engineering with GitHub Actions",
      "Full-Stack Product Engineering with Python, FastAPI and Next.js",
    ],
    capstone:
      "Build and deploy a complete, integrated, production-ready software product.",
    outcome:
      "Equip learners to engineer complete software products across the frontend, backend and database layers; integrate web interfaces with backend APIs; implement secure application architectures; containerize applications; establish automated testing and deployment pipelines; and deliver production-ready full-stack software solutions.",
  },
  {
    slug: "cloud-devops-and-infrastructure-engineering",
    number: "05",
    title: "Cloud, DevOps & Infrastructure Engineering",
    category: "Professional Learning Path",
    description:
      "Develop professional cloud, DevOps and infrastructure engineering skills and apply them to provisioning, deploying, securing, monitoring and operating production-grade software infrastructure.",
    courses: [
      "Linux System Administration for Production Engineering",
      "Command-Line Engineering for Professional Software Development",
      "Shell Scripting and Automation with Bash",
      "Git and GitHub for Professional Software Development",
      "Docker and Containerization Engineering",
      "CI/CD Engineering with GitHub Actions",
      "Cloud Infrastructure Engineering with AWS",
      "Infrastructure as Code with Terraform",
      "Kubernetes and Container Orchestration Engineering",
      "DevSecOps and Software Delivery Security",
      "Cloud Monitoring and Observability Engineering",
      "Site Reliability Engineering and Production Operations",
    ],
    capstone:
      "Design, provision, secure and operate a production-grade cloud infrastructure for a software application.",
    outcome:
      "Equip learners to administer Linux-based systems; automate infrastructure operations; containerize and orchestrate applications; provision cloud infrastructure using AWS and Terraform; implement secure CI/CD pipelines; establish monitoring and observability systems; and maintain reliable, scalable production environments.",
  },
  {
    slug: "product-platform-engineering",
    number: "06",
    title: "Product & Platform Engineering",
    category: "Professional Learning Path",
    description:
      "Develop advanced product and platform engineering skills and apply them to translating product requirements into scalable enterprise applications, multi-tenant SaaS platforms and developer-oriented software solutions.",
    courses: [
      "Git and GitHub for Professional Software Development",
      "Engineering Reproducible Development Environments",
      "Python Programming for Software Engineering",
      "Professional SQL Programming with PostgreSQL",
      "HTML5 and CSS3 for Modern Web Development",
      "JavaScript Programming for Modern Web Development",
      "Building Type-Safe Applications with TypeScript",
      "Engineering Frontend Applications with React",
      "Frontend Application Engineering with Next.js",
      "High-Performance API Engineering with Python and FastAPI",
      "Docker and Containerization Engineering",
      "CI/CD Engineering with GitHub Actions",
      "Product Discovery and Technical Decision-Making for Engineers",
      "Full-Stack Product Engineering with Python, FastAPI and Next.js",
      "Enterprise SaaS Architecture and Scalability with Python and AWS",
      "Multi-Tenant SaaS Architecture and Tenant Isolation Engineering",
    ],
    capstone:
      "Architect and build a scalable, multi-tenant enterprise SaaS platform.",
    outcome:
      "Equip learners to translate product requirements into technical architectures; engineer integrated enterprise applications; design scalable SaaS platforms; implement multi-tenant architectures and tenant isolation; establish secure application infrastructure; and build, deploy and maintain production-grade enterprise software platforms.",
  },
  {
    slug: "mobile-application-engineering",
    number: "07",
    title: "Mobile Application Engineering",
    category: "Professional Learning Path",
    description:
      "Develop professional cross-platform mobile engineering skills and apply them to designing, building, testing and deploying production-ready mobile applications for Android and iOS using Dart and Flutter.",
    courses: [
      "Git and GitHub for Professional Software Development",
      "Engineering Reproducible Development Environments",
      "Dart Programming Fundamentals",
      "Cross-Platform Mobile Engineering with Flutter and Dart",
    ],
    capstone:
      "Design, engineer, test and deploy a production-ready cross-platform mobile application for Android and iOS.",
    outcome:
      "Equip learners to write professional Dart code; engineer cross-platform mobile applications using Flutter; develop responsive and interactive mobile interfaces; integrate APIs and backend services; manage application state; implement mobile application testing; and prepare applications for production deployment on Android and iOS.",
  },
  {
    slug: "software-libraries-sdks-developer-tools",
    number: "08",
    title: "Software Libraries, SDKs & Developer Tools Engineering",
    category: "Professional Learning Path",
    description:
      "Develop advanced software engineering skills and apply them to designing, building, testing, documenting, packaging and maintaining reusable software libraries, developer-facing APIs, SDKs and software development tools.",
    courses: [
      "Command-Line Engineering for Professional Software Development",
      "Git and GitHub for Professional Software Development",
      "Engineering Reproducible Development Environments",
      "Python Programming for Software Engineering",
      "Professional SQL Programming with PostgreSQL",
      "Python Package Engineering: Build, Publish and Maintain Libraries",
      "Python SDK Engineering: Designing Developer-Facing APIs",
    ],
    capstone:
      "Engineer, test, document, package and publish a reusable Python SDK with a developer-friendly API.",
    outcome:
      "Equip learners to design reusable software components; engineer maintainable Python packages; develop developer-friendly APIs and SDKs; implement software testing and quality assurance; manage package dependencies and versioning; produce technical documentation; and publish and maintain professional software libraries.",
  },
];

const trainerProfiles: Omit<Trainer, "courses">[] = [
  {
    slug: "alex-morgan",
    name: "Alex Morgan",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=700&fit=crop",
    bio: (
      <>
        <p>
          Alex is a demonstration Principal Software Engineer with experience
          designing and delivering scalable software systems.
        </p>
        <p className="mt-3">
          His professional interests include software architecture, engineering
          best practices, system design and mentoring software engineering
          teams.
        </p>
      </>
    ),
    linkToFullProfile: "/trainers/alex-morgan",
  },
  {
    slug: "sarah-williams",
    name: "Sarah Williams",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=700&fit=crop",
    bio: (
      <>
        <p>
          Sarah is a demonstration Senior Engineering Instructor specializing in
          modern application development and professional engineering practices.
        </p>
        <p className="mt-3">
          Her interests include technical education, application development,
          software quality and helping engineers translate technical knowledge
          into practical solutions.
        </p>
      </>
    ),
    linkToFullProfile: "/trainers/sarah-williams",
  },
];

const companyLogos: CompanyLogo[] = [
  {
    name: "Microsoft",
    initials: "Microsoft",
    background: "#F3F4F6",
    foreground: "#5E5E5E",
  },
  {
    name: "Google",
    initials: "Google",
    background: "#F3F4F6",
    foreground: "#4285F4",
  },
  {
    name: "Amazon",
    initials: "amazon",
    background: "#F3F4F6",
    foreground: "#232F3E",
  },
  {
    name: "IBM",
    initials: "IBM",
    background: "#F3F4F6",
    foreground: "#1261A0",
  },
  {
    name: "Oracle",
    initials: "ORACLE",
    background: "#F3F4F6",
    foreground: "#C74634",
  },
  {
    name: "NVIDIA",
    initials: "NVIDIA",
    background: "#F3F4F6",
    foreground: "#76B900",
  },
];

const heroImages = [
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=2000&q=85",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=2000&q=85",
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=2000&q=85",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=2000&q=85",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=2000&q=85",
  "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=2000&q=85",
  "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9a?w=2000&q=85",
  "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=2000&q=85",
];

const demonstrationFees = [
  "KES 85,000",
  "KES 95,000",
  "KES 110,000",
  "KES 150,000",
  "KES 160,000",
  "KES 180,000",
  "KES 90,000",
  "KES 120,000",
];

const demonstrationDurations = [
  "8 weeks",
  "12 weeks",
  "12 weeks",
  "20 weeks",
  "16 weeks",
  "24 weeks",
  "8 weeks",
  "12 weeks",
];


const demonstrationStartData = [
  "96 hours",
  "144 hours",
  "144 hours",
  "240 hours",
  "192 hours",
  "288 hours",
  "96 hours",
  "144 hours",
];

const demonstrationHours = [
  "96 hours",
  "144 hours",
  "144 hours",
  "240 hours",
  "192 hours",
  "288 hours",
  "96 hours",
  "144 hours",
];

export const learningPaths: LearningPath[] = baseLearningPaths.map(
  (path, index) => {
    const midpoint = Math.ceil(path.courses.length / 2);

    return {
      ...path,
      heroImage: heroImages[index],
      details: {
        start: demonstrationStartData[index],
        duration: demonstrationDurations[index],
        hours: demonstrationHours[index],
        fee: demonstrationFees[index],
        registration: `/register?path=${path.slug}`,
        inquiry: `/contact?subject=${encodeURIComponent(`Inquiry: ${path.title}`)}`,
      },
      trainers: [
        { ...trainerProfiles[0], courses: path.courses.slice(0, midpoint) },
        { ...trainerProfiles[1], courses: path.courses.slice(midpoint) },
      ],
      companies: companyLogos,
    };
  },
);

export function getLearningPath(slug: string) {
  return learningPaths.find((path) => path.slug === slug);
}
