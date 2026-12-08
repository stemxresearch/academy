import {
  BarChart3,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  GraduationCap,
  ShieldCheck,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export interface AcademyModule {
  title: string;
  description?: string;
}

export interface TrainingSolution {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  family: "Analytics" | "Engineering" | "AI" | "Research" | "Computing";
  frameworks: string[];
  icon: LucideIcon;
  badge: string;
  description: string;
  outcome: string;
  audience: string[];
  skills: AcademyModule[];
  modules: AcademyModule[];
  projectTitle: string;
  projectDescription: string;
  topics: string[];
}

export const trainingSolutions: TrainingSolution[] = [
  {
    slug: "software-api-engineering",
    name: "Software & API Engineering",
    shortName: "Software Engineering",
    tagline: "Build reliable software and production-ready APIs.",
    family: "Engineering",
    frameworks: ["Python", "FastAPI", "Next.js", "PostgreSQL"],
    icon: Code2,
    badge: "Software Engineering",

    description:
      "Equip technical teams to design, build, test, document, and maintain reliable software applications and APIs using professional software-engineering practices.",

    outcome:
      "Your team will be able to develop maintainable applications, design and test APIs, implement integrations, and prepare software for reliable deployment.",

    audience: [
      "Software Developers",
      "Backend Engineers",
      "API Developers",
      "Technical Leads",
      "IT and Digital Transformation Teams",
    ],

    skills: [
      { title: "Python" },
      { title: "Programming Fundamentals" },
      { title: "Object-Oriented Programming" },
      { title: "FastAPI" },
      { title: "API Engineering" },
      { title: "Software Testing" },
      { title: "PostgreSQL" },
      { title: "Next.js" },
      { title: "Application Deployment" },
    ],

    modules: [
      { title: "Programming Fundamentals" },
      { title: "Python Application Engineering" },
      { title: "Software Design and Architecture" },
      { title: "Backend Development with FastAPI" },
      { title: "REST API Design and Documentation" },
      { title: "Database Integration" },
      { title: "Testing and Quality Assurance" },
      { title: "Frontend and Full-Stack Development" },
      { title: "Application Deployment" },
    ],

    projectTitle: "Production Application and API",
    projectDescription:
      "Your team designs, builds, tests, documents, and deploys a software application or API that addresses a practical organizational need.",

    topics: [
      "Python application engineering",
      "FastAPI and backend engineering",
      "Next.js and full-stack development",
      "API design, integration, and testing",
    ],
  },

  {
    slug: "data-analytics-business-intelligence",
    name: "Data Analytics & Business Intelligence",
    shortName: "Data Analytics",
    tagline: "Turn organizational data into actionable insights.",
    family: "Analytics",
    frameworks: ["Python", "R", "SQL", "Power BI"],
    icon: BarChart3,
    badge: "Analytics & Reporting",

    description:
      "Enable teams to transform organizational data into actionable insights, effective reporting, and better decisions through practical data analysis, visualization, and business intelligence.",

    outcome:
      "Your team will be able to prepare and analyze data, develop dashboards, automate reporting workflows, and communicate findings that support operational and strategic decisions.",

    audience: [
      "Business Analysts",
      "Data Analysts",
      "Operations and Reporting Teams",
      "Finance and Strategy Analysts",
      "Managers working with organizational data",
    ],

    skills: [
      { title: "Python" },
      { title: "R" },
      { title: "NumPy and Pandas" },
      { title: "SQL and Data Management" },
      { title: "Data Cleaning" },
      { title: "Exploratory Data Analysis" },
      { title: "Data Visualization" },
      { title: "Power BI" },
      { title: "Reporting and Automation" },
    ],

    modules: [
      { title: "Data Analytics Foundations" },
      { title: "Python and R for Data Analysis" },
      { title: "SQL and Data Management" },
      { title: "Data Cleaning and Transformation" },
      { title: "Exploratory Data Analysis" },
      { title: "Data Visualization and Storytelling" },
      { title: "Power BI Dashboards" },
      { title: "Reporting and Workflow Automation" },
      { title: "Communicating Analytical Findings" },
    ],

    projectTitle: "Organizational Analytics Capstone",
    projectDescription:
      "Your team applies an end-to-end analytical workflow to an organizational dataset, from data preparation and analysis to visualization and a decision-ready report.",

    topics: [
      "Python and R for data analysis",
      "SQL and data management",
      "Power BI dashboards and reporting",
      "Data visualization and storytelling",
    ],
  },

  {
    slug: "ai-machine-learning",
    name: "AI & Machine Learning",
    shortName: "AI & Machine Learning",
    tagline: "Apply AI to real organizational challenges.",
    family: "AI",
    frameworks: ["Python", "Scikit-learn", "TensorFlow", "PyTorch"],
    icon: BrainCircuit,
    badge: "Artificial Intelligence",

    description:
      "Build practical organizational capability in artificial intelligence, predictive modelling, intelligent automation, and responsible AI adoption through applied learning and relevant use cases.",

    outcome:
      "Your team will understand how to apply machine learning, evaluate AI use cases, integrate AI capabilities into workflows, and assess the practical value and limitations of AI solutions.",

    audience: [
      "Data Analysts",
      "Data Scientists",
      "Software Developers",
      "Technical and Innovation Teams",
      "Managers exploring AI adoption",
    ],

    skills: [
      { title: "Python for Data Science" },
      { title: "Data Processing" },
      { title: "Applied Data Science" },
      { title: "Machine Learning" },
      { title: "Predictive Modelling" },
      { title: "Model Evaluation" },
      { title: "Generative AI Applications" },
      { title: "AI APIs and Integration" },
      { title: "Intelligent Automation" },
    ],

    modules: [
      { title: "Introduction to AI and Machine Learning" },
      { title: "Data Preparation for Machine Learning" },
      { title: "Supervised and Unsupervised Learning" },
      { title: "Predictive Modelling" },
      { title: "Model Evaluation and Interpretation" },
      { title: "Generative AI for Workplace Productivity" },
      { title: "AI APIs and Application Integration" },
      { title: "Intelligent Workflow Automation" },
      { title: "Responsible AI Adoption" },
    ],

    projectTitle: "Applied AI Solution",
    projectDescription:
      "Your team identifies an appropriate organizational use case and develops a practical prototype, analytical workflow, or AI-assisted process to address it.",

    topics: [
      "Applied data science",
      "Machine learning workflows",
      "Generative AI for workplace productivity",
      "AI integration and automation",
    ],
  },

  {
    slug: "statistical-analysis-research-methods",
    name: "Statistical Analysis & Research Methods",
    shortName: "Research & Statistics",
    tagline: "Strengthen research through credible evidence.",
    family: "Research",
    frameworks: ["R", "Python", "Stata", "Quarto"],
    icon: Database,
    badge: "Research & Statistics",

    description:
      "Strengthen research, monitoring and evaluation, statistical modelling, and evidence-based decision-making capabilities through practical training in research data workflows and statistical methods.",

    outcome:
      "Your team will be able to prepare research data, select and apply appropriate statistical methods, interpret findings, and produce clear analytical reports to support evidence-based decisions.",

    audience: [
      "Researchers",
      "Monitoring and Evaluation Officers",
      "Research Managers",
      "Statisticians and Data Analysts",
      "Programme and Policy Teams",
    ],

    skills: [
      { title: "Research Data Management" },
      { title: "Data Cleaning and Preparation" },
      { title: "Exploratory Data Analysis" },
      { title: "Statistical Analysis with R" },
      { title: "Applied Statistical Modelling" },
      { title: "Research Methods" },
      { title: "Monitoring and Evaluation" },
      { title: "Data Visualization" },
      { title: "Reproducible Reporting" },
    ],

    modules: [
      { title: "Research Design and Methods" },
      { title: "Research Data Collection and Management" },
      { title: "Data Cleaning and Preparation" },
      { title: "Exploratory Data Analysis" },
      { title: "Descriptive and Inferential Statistics" },
      { title: "Applied Statistical Modelling" },
      { title: "Monitoring, Evaluation, and Learning" },
      { title: "Data Visualization and Interpretation" },
      { title: "Reproducible Analysis and Reporting" },
    ],

    projectTitle: "Applied Research Analysis Project",
    projectDescription:
      "Your team works with a research or programme dataset to prepare data, conduct appropriate analyses, interpret results, and produce a structured report.",

    topics: [
      "Statistical analysis with R",
      "Applied statistical modelling",
      "Research data management",
      "Monitoring, evaluation, and learning analytics",
    ],
  },

  {
    slug: "cloud-deployment-platform-engineering",
    name: "Cloud, Deployment & Platform Engineering",
    shortName: "Cloud & Platform Engineering",
    tagline: "Deploy and operate dependable digital services.",
    family: "Engineering",
    frameworks: ["AWS", "Docker", "GitHub Actions", "Python"],
    icon: Cloud,
    badge: "Cloud & Infrastructure",

    description:
      "Help technical teams develop, deploy, operate, and scale dependable digital services and data-driven applications through practical cloud, deployment, delivery, and reliability engineering.",

    outcome:
      "Your team will understand how to prepare applications for deployment, implement CI/CD workflows, configure deployment environments, and monitor the reliability of digital services.",

    audience: [
      "Software Developers",
      "Backend Engineers",
      "Platform and Infrastructure Teams",
      "Data Engineers",
      "Technical Leads",
    ],

    skills: [
      { title: "Application Packaging" },
      { title: "Cloud Architecture Fundamentals" },
      { title: "Application Deployment" },
      { title: "Docker and Containers" },
      { title: "CI/CD Workflows" },
      { title: "Environment Configuration" },
      { title: "Application Monitoring" },
      { title: "Reliability Engineering" },
    ],

    modules: [
      { title: "Deployment and Cloud Fundamentals" },
      { title: "Application Configuration" },
      { title: "Cloud Architecture Concepts" },
      { title: "Containerization with Docker" },
      { title: "Continuous Integration and Delivery" },
      { title: "Deployment Automation" },
      { title: "Application Monitoring and Logging" },
      { title: "Reliability and Troubleshooting" },
      { title: "Production Operations" },
    ],

    projectTitle: "Application Deployment Project",
    projectDescription:
      "Your team prepares and deploys an application using an appropriate deployment workflow, configuration practices, and monitoring approach.",

    topics: [
      "Application deployment",
      "Cloud architecture fundamentals",
      "CI/CD and delivery workflows",
      "Application monitoring and reliability",
    ],
  },

  {
    slug: "digital-productivity-process-automation",
    name: "Digital Productivity & Process Automation",
    shortName: "Digital Productivity",
    tagline: "Improve efficiency through smarter workflows.",
    family: "Computing",
    frameworks: ["Python", "SQL", "Power BI", "AI Tools"],
    icon: Workflow,
    badge: "Digital Transformation",

    description:
      "Improve operational efficiency through data-driven workflows, automation, and modern digital tools. Help teams identify repetitive tasks, streamline processes, and use technology more effectively.",

    outcome:
      "Your team will be able to identify opportunities for process improvement, automate suitable repetitive tasks, improve operational reporting, and apply digital tools to everyday work.",

    audience: [
      "Operations Teams",
      "Business Analysts",
      "Programme and Project Teams",
      "Reporting and Administration Teams",
      "Digital Transformation Teams",
    ],

    skills: [
      { title: "Workflow Analysis" },
      { title: "Business Process Improvement" },
      { title: "Python Automation" },
      { title: "Data Processing" },
      { title: "AI-Assisted Productivity" },
      { title: "Operational Reporting" },
      { title: "Workflow Testing" },
      { title: "Process Documentation" },
    ],

    modules: [
      { title: "Process Mapping and Analysis" },
      { title: "Identifying Automation Opportunities" },
      { title: "Workflow Design" },
      { title: "Python for Repetitive Tasks" },
      { title: "AI-Assisted Workplace Productivity" },
      { title: "Data Processing and Reporting" },
      { title: "Testing and Validating Automated Workflows" },
      { title: "Implementation and Evaluation" },
    ],

    projectTitle: "Workflow Improvement Project",
    projectDescription:
      "Your team identifies a recurring organizational task, maps the existing process, and develops an improved workflow or automation prototype to improve efficiency.",

    topics: [
      "Workflow automation",
      "Business process improvement",
      "AI-assisted productivity",
      "Data-driven operational reporting",
    ],
  },
];

export const institutionalBenefits = [
  {
    icon: Users,
    title: "Team-wide capability",
    description:
      "Develop shared skills, common working practices, and stronger collaboration across departments.",
  },
  {
    icon: GraduationCap,
    title: "Practical learning",
    description:
      "Use exercises, case studies, projects, and real-world scenarios relevant to participants' roles.",
  },
  {
    icon: BarChart3,
    title: "Measurable outcomes",
    description:
      "Align learning objectives and assessments with organizational priorities and expected improvements.",
  },
  {
    icon: ShieldCheck,
    title: "Relevant to your organization",
    description:
      "Adapt course content, examples, datasets, and exercises to your sector, team, and operating context.",
  },
];

export const learningOutcomes = [
  "Stronger technical and analytical capabilities",
  "Improved team productivity and problem-solving",
  "More consistent processes and working standards",
  "Better use of organizational data and technology",
  "Greater confidence applying new skills at work",
  "Practical outputs that support workplace application",
];

export const deliveryFormats = [
  {
    title: "In-person training",
    description:
      "Facilitator-led sessions with practical exercises, group activities, and direct interaction.",
  },
  {
    title: "Live online training",
    description:
      "Interactive virtual sessions for distributed teams and organizations with remote participants.",
  },
  {
    title: "Hybrid programmes",
    description:
      "A combination of classroom sessions, live online instruction, and guided self-paced learning.",
  },
  {
    title: "Customized team programmes",
    description:
      "Training designed around your team's existing skills, business challenges, tools, and objectives.",
  },
];