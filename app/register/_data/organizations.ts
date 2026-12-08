import {
  AwardIcon,
  BarChart3Icon,
  BrainCircuitIcon,
  Building2Icon,
  Code2Icon,
  DatabaseIcon,
  GraduationCapIcon,
  LaptopIcon,
  LayersIcon,
  MonitorIcon,
  PackageIcon,
  PresentationIcon,
  ServerIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
  UsersIcon,
  WorkflowIcon,
} from "lucide-react";

export const courseData = [
  {
    number: "01",
    title: "Programming & Technical Fundamentals",
    description:
      "Build essential programming and technical foundations through practical training in programming languages, development tools, and core technologies, preparing participants for progression into specialised software engineering disciplines.",
    icon: Code2Icon,
    technologies: [
      "Python",
      "R",
      "SQL",
      "HTML5",
      "CSS3",
      "TailwindCSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
    ],
  },
  {
    number: "02",
    title: "Data Management & Preparation",
    description:
      "Strengthen organisational capabilities in data management, manipulation, cleaning, integration, and transformation to produce accurate, consistent, structured, and analysis-ready datasets for research, analytics, and business intelligence.",
    icon: DatabaseIcon,
    technologies: [
      "Python",
      "R",
      "SQL",
      "Pandas",
      "NumPy",
      "Tidyverse",
      "Power Query",
    ],
  },
  {
    number: "03",
    title: "Applied Data Analysis & Statistical Modelling",
    description:
      "Equip teams with practical skills in exploratory data analysis, statistical methods, hypothesis testing, statistical inference, predictive modelling, and interpretation of results to generate meaningful insights and support evidence-based decision-making.",
    icon: BarChart3Icon,
    technologies: [
      "Python",
      "R",
      "NumPy",
      "SciPy",
      "Statsmodels",
      "Scikit-learn",
      "Stata",
    ],
  },
  {
    number: "04",
    title: "Applied Machine Learning with Python",
    description:
      "Apply machine learning techniques to real-world organisational problems, covering data preparation, feature engineering, supervised and unsupervised learning, classification, regression, clustering, model training, evaluation, and optimisation using Python.",
    icon: BrainCircuitIcon,
    technologies: [
      "Python",
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "XGBoost",
      "LightGBM",
      "SciPy",
    ],
  },
  {
    number: "05",
    title: "Data Engineering & ETL",
    description:
      "Build practical expertise in data extraction, transformation, loading (ETL), data integration, pipeline development, workflow orchestration, and large-scale data processing to establish reliable and scalable data workflows.",
    icon: DatabaseIcon,
    technologies: [
      "Python",
      "SQL",
      "PostgreSQL",
      "Apache Spark",
      "Apache Airflow",
      "Apache Kafka",
      "dbt",
    ],
  },
  {
    number: "06",
    title:
      "Business Intelligence, Reporting & Dashboard Development",
    description:
      "Strengthen organisational business intelligence capabilities through data integration, modelling, transformation, interactive dashboard development, enterprise reporting, and performance monitoring. Equip teams to consolidate data from multiple sources, track key performance indicators, communicate insights effectively, and support data-driven organisational decision-making using Microsoft Power BI.",
    icon: PresentationIcon,
    technologies: [
      "Microsoft Power BI",
      "Power Query",
      "DAX",
      "Power BI Desktop",
      "Power BI Service",
      "Microsoft Excel",
      "SQL",
      "Data Modelling",
    ],
  },
  {
    number: "07",
    title: "Modern Frontend Engineering with React and Next.js",
    description:
      "Advance frontend engineering capabilities through the design and implementation of responsive, accessible, interactive, and high-performance web applications using modern JavaScript technologies, component-based architecture, and contemporary frontend development practices.",
    icon: MonitorIcon,
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    number: "08",
    title: "Backend API Engineering with Python and FastAPI",
    description:
      "Gain professional backend engineering expertise in designing, building, testing, and documenting scalable REST APIs, implementing authentication and authorisation, integrating databases, managing application logic, and delivering reliable backend services.",
    icon: ServerIcon,
    technologies: [
      "Python",
      "FastAPI",
      "Pydantic",
      "SQLAlchemy",
      "PostgreSQL",
      "Redis",
      "Pytest",
    ],
  },
  {
    number: "09",
    title: "Full-Stack Software Engineering with FastAPI and Next.js",
    description:
      "Bring frontend and backend development together through the design, implementation, testing, and integration of complete web applications using FastAPI-powered backend services and Next.js frontends, with emphasis on application architecture, database integration, authentication, and scalability.",
    icon: LayersIcon,
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "Pydantic",
      "SQLAlchemy",
      "PostgreSQL",
      "Redis",
      "Pytest",
    ],
  },
  {
    number: "10",
    title: "Cross-Platform Mobile Application Engineering",
    description:
      "Enable teams to design, build, test, and deploy cross-platform mobile applications for Android and iOS, covering responsive user interfaces, application architecture, API integration, state management, and native device capabilities.",
    icon: SmartphoneIcon,
    technologies: [
      "Dart",
      "Flutter",
      "Riverpod",
      "React Native",
      "TanStack Query",
      "TypeScript",
      "Expo",
      "Firebase",
      "Android",
      "iOS",
    ],
  },
  {
    number: "11",
    title: "Python Package Engineering",
    description:
      "Establish professional capabilities in designing, building, testing, documenting, packaging, and distributing reusable Python packages and libraries, with emphasis on software architecture, code quality, maintainability, automated testing, and publishing to package repositories.",
    icon: PackageIcon,
    technologies: [
      "Python",
      "Pytest",
      "Pydantic",
      "Poetry",
      "Hatch",
      "Ruff",
      "Mypy",
      "PyPI",
      "GitHub Actions",
    ],
  },
];

export const sectors = [
  {
    title: "Corporate & Enterprise",
    description:
      "Technology, finance, operations, analytics and management teams.",
    icon: Building2Icon,
  },
  {
    title: "Government & Public Sector",
    description: "Ministries, departments, agencies and public institutions.",
    icon: Building2Icon,
  },
  {
    title: "NGOs & Development Organisations",
    description:
      "Monitoring and evaluation, research, programme management and data teams.",
    icon: UsersIcon,
  },
  {
    title: "Universities & Research Institutions",
    description:
      "Lecturers, researchers, postgraduate students and technical staff.",
    icon: GraduationCapIcon,
  },
  {
    title: "Financial Services",
    description:
      "Banking, insurance, fintech, risk analytics and financial technology teams.",
    icon: BarChart3Icon,
  },
  {
    title: "Healthcare & Public Health",
    description:
      "Research, epidemiology, health informatics and data management teams.",
    icon: ShieldCheckIcon,
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Understand your requirements",
    description:
      "We discuss your organisational objectives, existing workforce capabilities, technology environment and training priorities.",
    icon: PresentationIcon,
  },
  {
    number: "02",
    title: "Design the curriculum",
    description:
      "We develop a tailored programme with relevant modules, learning objectives, practical exercises and assessment methods.",
    icon: WorkflowIcon,
  },
  {
    number: "03",
    title: "Deliver the training",
    description:
      "We deliver instructor-led training through classroom, online or hybrid arrangements, according to your requirements.",
    icon: LaptopIcon,
  },
  {
    number: "04",
    title: "Evaluate learning outcomes",
    description:
      "We assess participants' progress and provide appropriate feedback, completion documentation and recommendations.",
    icon: AwardIcon,
  },
];

export const deliveryOptions = [
  {
    title: "In-person training",
    description:
      "Classroom-based instruction at your premises or an agreed training venue.",
    icon: UsersIcon,
  },
  {
    title: "Online training",
    description:
      "Instructor-led remote sessions for geographically distributed teams.",
    icon: LaptopIcon,
  },
  {
    title: "Hybrid training",
    description:
      "A combination of classroom instruction and online participation.",
    icon: WorkflowIcon,
  },
  {
    title: "On-site programmes",
    description:
      "Training delivered at your organisation's preferred location.",
    icon: Building2Icon,
  },
];

export const faqs = [
  {
    question: "Can you develop a completely customised curriculum?",
    answer:
      "Yes. We can develop a programme around your organisation's objectives, workforce capabilities, preferred technologies and desired learning outcomes. The curriculum, duration, practical exercises and delivery arrangements can be agreed during programme design.",
  },
  {
    question: "Can we request training in specific software?",
    answer:
      "Yes. You can request training in specific programming languages, analytics platforms, software frameworks, cloud environments and other technologies. We will discuss the requirements and confirm the appropriate training scope and delivery arrangements.",
  },
  {
    question: "Do you provide training at our organisation's premises?",
    answer:
      "Yes. On-site training can be arranged at your organisation's premises or another agreed venue. Online and hybrid delivery options are also available.",
  },
  {
    question: "Can you train participants with different experience levels?",
    answer:
      "Yes. We can assess participants' existing knowledge and structure the programme around their experience levels. Where necessary, we can recommend separate learning groups or preparatory modules.",
  },
  {
    question: "How long does a custom programme take?",
    answer:
      "Programme duration depends on the subject, technical depth, participants' existing knowledge and organisational objectives. We agree on a suitable schedule during the programme design process.",
  },
  {
    question: "How do we request a training proposal?",
    answer:
      "Submit the enquiry form with your training requirements. Our team can then discuss the objectives, participant numbers, technologies, delivery preferences and scheduling before preparing an appropriate proposal.",
  },
];
