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
}

export const learningPaths: LearningPath[] = [
  {
    slug: "python-scientific-data-applications",
    number: "01",
    title: "Python Programming for Scientific and Data Applications",
    category: "Professional Learning Path",
    caption:
      "Build professional Python programming, scientific computing and data analysis capabilities.",
    description:
      "Develop professional Python programming skills and apply them to numerical and scientific computing, data management, exploratory data analysis, data visualization and automated reporting.",
    courses: [
      "Python Programming: Writing Clean, Efficient and Maintainable Code",
      "Numerical Computing and Scientific Computing with Python",
      "Data Management and Exploratory Data Analysis with Python and Pandas",
      "Data Visualization with Python, Matplotlib and Seaborn",
    ],
    outcome:
      "Equip learners to write clean, efficient and maintainable Python code; develop applications for scientific and numerical computing; manage, process and analyze datasets; conduct exploratory data analysis; create meaningful data visualizations; and automate analytical processes and reporting.",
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
    slug: "cloud-devops-infrastructure-engineering",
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

export function getLearningPath(slug: string) {
  return learningPaths.find((path) => path.slug === slug);
}