// ============================================================
// TYPES
// ============================================================

import { courseCapstones } from "./capstone";

export type CourseGroup = {
  title: string;
  courses: string[];
};

export type CurriculumCategory = {
  title: string;
  description: string;
  courses?: string[];
  groups?: CourseGroup[];
};

export type CurriculumCategoryEntry = {
  id: string;
  title: string;
  data: CurriculumCategory;
};

export const projectTitles = Object.values(courseCapstones).map(
  (capstone) => capstone.title
);

// ============================================================
// CONSTANTS
// ============================================================

export const FOUNDATIONS_ID = "foundations";
export const PROJECTS_ID = "projects";
export const ALL_CATEGORIES = "All Categories";
export const ALL_SOFTWARE = "All Software";

// ============================================================
// CURRICULUM DATA
// ============================================================

export const curriculum = {
  foundations: {
    title: "Foundations",
    description:
      "Essential programming, scientific computing, data manipulation, business intelligence and database skills.",
    technologies: "Python · NumPy · Pandas · R · Tidyverse · Power BI · SQL",
    courses: [
      "Python Foundations for Data & Scientific Computing",
      "R Foundations for Data & Scientific Computing",
      "Power BI for Business Intelligence",
      "SQL for Data Professionals",
      "Python Automation and Scripting",
    ],
  },

  specialisations: [
    {
      title: "Data Analytics",
      description:
        "Statistical analysis, visualisation and business intelligence with Python, R and Power BI.",
      courses: [
        "Applied Statistical Analysis and Modelling with Python",
        "Applied Statistical Analysis and Modelling with R",
        "Statistical Data Visualization with Matplotlib & Seaborn",
        "Interactive Data Visualization with Plotly",
        "Statistical Data Visualization with ggplot2",
        "Enterprise Power BI: Advanced DAX and Reporting",
        "Power BI Dashboards and Interactive Data Applications",
      ],
    },

    {
      title: "Data Science & AI",
      description:
        "Statistical learning, predictive modelling, machine learning, deep learning and artificial intelligence.",
      groups: [
        {
          title: "Statistical Learning and Machine Learning",
          courses: [
            "Machine Learning with Scikit-learn",
            "Advanced Predictive Modelling and Ensemble Methods with Python",
          ],
        },
        {
          title: "Deep Learning",
          courses: [
            "Deep Learning with PyTorch",
            "Deep Learning with TensorFlow and Keras",
          ],
        },
        {
          title: "Applied AI: NLP and Computer Vision",
          courses: [
            "Natural Language Processing with Python",
            "Computer Vision with PyTorch and OpenCV",
            // TOADD "Speech Recognition and Audio Processing with Python",
            // TOADD "Recommender Systems with Python",
            // TOADD "Multimodal AI: Text, Vision and Audio",
          ],
        },
        {
          title: "Generative AI and Large Language Models",
          courses: [
            "Building LLM Applications with Python",
            "Generative AI Engineering with Python",
            // TOADD "RAG and Vector Databases with Python",
            // TOADD "AI Agents with LangChain and LangGraph",
          ],
        },
        {
          title: "Production AI",
          courses: [
            "Machine Learning Operations (MLOps)",
            "Model Deployment and Monitoring with Docker and Kubernetes",
            "Model Serving with FastAPI and Docker",
          ],
        },
      ],
    },

    {
      title: "Data Engineering",
      description:
        "Data acquisition, transformation, integration, orchestration, distributed processing and enterprise data platforms.",
      courses: [
        "Python for Data Engineering",
        "Advanced SQL for Data Engineering",
        "ETL and ELT Pipeline Engineering",
        "Distributed Data Processing with PySpark",
        "Big Data Engineering and Processing Architectures",
        "Data Warehousing and Data Lakehouse Engineering",
        "Data Integration and Enterprise Data Platforms",
      ],
    },

    {
      title: "Backend Engineering",
      description:
        "Server-side development, API engineering, databases, microservices and enterprise application architecture.",
      courses: [
        "Python API Development with FastAPI",
        "Django Backend Development",
        "Flask Backend Development",
        "Python Database Engineering with SQLAlchem",
        // "Advanced API Architectures and Distributed Systems",
        // "Microservices Architecture and Development with Python",
        "Enterprise API Integration",
        // "API Testing, Documentation and Performance Engineering",
        // "API Product Development and Management",
      ],
    },

    {
      title: "Full-Stack Development",
      description:
        "Frontend engineering, web application frameworks, application integration and complete digital product development.",
      courses: [
        "Modern JavaScript for Web Development",
        "TypeScript for Modern Web Development",
        "Frontend Engineering with React",
        "Full-Stack Web Engineering with Next.js",
        "Full-Stack Software Engineering with Python and Next js",
        "Frontend and Backend Integration",
        "Modern Web Application Architecture",
        "Authentication and Security for Full-Stack Applications",
        "Deploying Full-Stack Applications to Production",
      ],
    },

    {
      title: "Cloud & DevOps",
      description:
        "Cloud infrastructure, application deployment, automation, cybersecurity, monitoring and production operations.",
      courses: [
        "Linux Administration for Software Developers", // 1. OS foundation
        "Cloud Computing Fundamentals", // 2. Software
        "Docker and Containerisation with Python", // 3. containers
        "Kubernetes and Container Orchestration", // 4. orchestration
        "CI/CD and DevOps Engineering", // 5. pipelines
        "Infrastructure as Code and Cloud Automation", // 6. IaC
        "Cloud-Native Python Development", // 7. cloud-native patterns
        "Scalable Cloud Application Architecture", // 8. architecture
        "Python Performance and Application Optimisation", // 9. clear split
        "Cloud and Application Security", // 10. cleaner
        "Python Security Engineering", // 11. clearer
        "Application Monitoring, Logging and Observability", // 12. observability
        "Site Reliability Engineering and Production Operations", // 13. SRE (last)
      ],
    },

    {
      title: "Scientific & Financial Computing",
      description:
        "Computational mathematics, numerical methods, statistical modelling, scientific simulation and financial mathematics.",
      groups: [
        {
          title: "Scientific and Numerical Computing",
          courses: [
            "Scientific Computing with SciPy",
            "Numerical Methods and Computational Mathematics with Python",
            "Numerical Optimisation and Mathematical Programming with Python",
            "Scientific Simulation and Computational Modelling with Python",
          ],
        },
        {
          title: "Statistical and Quantitative Computing with R",
          courses: [
            "Advanced Statistical Modelling with R",
            "Statistical Simulation and Resampling Methods with R",
            "Bayesian Statistical Computing with R",
            "Advanced Regression and Multivariate Analysis with R",
          ],
        },
        {
          title: "Financial and Quantitative Computing",
          courses: [
            "Python for Financial Computing",
            "Financial Data Analysis and Visualisation with Python",
            "Financial Modelling and Quantitative Analysis with Python",
            "Time-Series Analysis and Forecasting with Python",
            "Quantitative Finance and Algorithmic Trading with Python",
            "Risk Modelling and Financial Simulation with Python",
            "Financial Econometrics and Computational Finance with Python",
          ],
        },
      ],
    },
  ],

  projects: {
    title: "Professional Projects",
    description:
      "Practical implementation, portfolio development and enterprise solutions.",
    courses: projectTitles,
  },
};

// ============================================================
// CATEGORY INDEX
// ============================================================

export const categories: CurriculumCategoryEntry[] = [
  {
    id: FOUNDATIONS_ID,
    title: "Foundations",
    data: curriculum.foundations,
  },
  ...curriculum.specialisations.map((category) => ({
    id: category.title,
    title: category.title,
    data: category,
  })),
  {
    id: PROJECTS_ID,
    title: "Professional Projects",
    data: curriculum.projects,
  },
];