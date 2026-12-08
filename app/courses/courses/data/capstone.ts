import { CourseCapstone } from "../types/CourseCapstone";


export const courseCapstones: Record<string, CourseCapstone> = {
  // ============================================================
  // FOUNDATIONS
  // ============================================================

  "Python Foundations for Data & Scientific Computing": {
    title: "National Socioeconomic Data Analysis System",
    description:
      "Build a Python application that imports census and household survey datasets, cleans records, computes descriptive statistics, analyses demographic indicators and generates visual reports.",
    deliverables: [
      "Data import and validation pipeline",
      "Data cleaning and preprocessing modules",
      "Statistical analysis and summary reports",
      "Data visualisations and analytical outputs",
      "Documented Python application",
    ],
  },

  "R Foundations for Data & Scientific Computing": {
    title: "National Development Indicators Analysis",
    description:
      "Develop an R-based analytical workflow to process socioeconomic datasets, calculate development indicators, produce statistical summaries and generate automated Quarto reports.",
    deliverables: [
      "Reproducible R data analysis workflow",
      "Data cleaning and transformation scripts",
      "Development indicator calculations",
      "Statistical visualisations",
      "Automated Quarto research report",
    ],
  },

  "Power BI for Business Intelligence": {
    title: "Enterprise Performance Monitoring Dashboard",
    description:
      "Develop an executive dashboard combining sales, finance, operations and customer data, with KPIs, drill-through reports and management insights.",
    deliverables: [
      "Integrated business datasets",
      "Power BI data model",
      "Executive KPI dashboard",
      "Interactive management reports",
      "Business performance analysis",
    ],
  },

  "SQL for Data Professionals": {
    title: "Enterprise Relational Database",
    description:
      "Design and implement a relational database for a financial institution, including customers, accounts, transactions and loans, with constraints, views, joins and analytical queries.",
    deliverables: [
      "Database schema and ER diagrams",
      "Normalised relational database",
      "SQL table definitions and constraints",
      "Views and analytical queries",
      "Database documentation",
    ],
  },

  "Python Automation and Scripting": {
    title: "Enterprise Data Operations Automation System",
    description:
      "Build automated scripts for extracting data from multiple sources, validating files, consolidating Excel workbooks, generating reports and distributing scheduled outputs.",
    deliverables: [
      "Automated file processing scripts",
      "Data validation and quality checks",
      "Excel consolidation utilities",
      "Automated reporting workflow",
      "Execution logs and documentation",
    ],
  },

  // ============================================================
  // DATA ANALYTICS
  // ============================================================

  "Applied Statistical Analysis and Modelling with Python": {
    title: "National Household Survey Statistical Analysis",
    description:
      "Analyse household survey data, investigate socioeconomic determinants of poverty, conduct hypothesis tests, fit regression models and produce a comprehensive statistical research report.",
    deliverables: [
      "Cleaned household survey dataset",
      "Exploratory data analysis",
      "Hypothesis testing and statistical inference",
      "Regression modelling and diagnostics",
      "Comprehensive statistical research report",
    ],
  },

  "Applied Statistical Analysis and Modelling with R": {
    title: "Public Health Programme Effectiveness Evaluation",
    description:
      "Analyse programme monitoring data, assess intervention outcomes, perform statistical tests, fit regression models and prepare an evidence-based evaluation report.",
    deliverables: [
      "Programme evaluation dataset",
      "Statistical analysis scripts",
      "Intervention outcome analysis",
      "Regression models and diagnostics",
      "Evidence-based evaluation report",
    ],
  },

  "Statistical Data Visualization with Matplotlib & Seaborn": {
    title: "National Economic and Social Indicators Visualisation",
    description:
      "Develop a comprehensive visual analytics report covering inflation, unemployment, education, health and economic growth.",
    deliverables: [
      "Integrated socioeconomic dataset",
      "Statistical chart library",
      "Distribution and relationship visualisations",
      "Comparative indicator visualisations",
      "Documented visual analytics report",
    ],
  },

  "Interactive Data Visualization with Plotly": {
    title: "Interactive National Development Data Explorer",
    description:
      "Build an interactive application allowing users to explore socioeconomic indicators by county, year, population group and development sector.",
    deliverables: [
      "Interactive Plotly dashboards",
      "Geographical and temporal analysis",
      "Dynamic filtering and drill-down",
      "Indicator comparison functionality",
      "Interactive analytical application",
    ],
  },

  "Statistical Data Visualization with ggplot2": {
    title: "Research Publication-Ready Statistical Graphics",
    description:
      "Develop a comprehensive collection of publication-quality visualisations for a scientific or socioeconomic research study.",
    deliverables: [
      "Research-ready statistical graphics",
      "Custom visualisation themes",
      "Multivariable and faceted visualisations",
      "Publication-quality exported figures",
      "Reproducible R visualisation scripts",
    ],
  },

  "Enterprise Power BI: Advanced DAX and Reporting": {
    title: "Corporate Financial and Operational Performance Reporting",
    description:
      "Develop an enterprise semantic model and advanced DAX measures for profitability, revenue growth, budget variance, productivity and financial performance.",
    deliverables: [
      "Enterprise Power BI semantic model",
      "Advanced DAX measures",
      "Financial and operational KPIs",
      "Budget and performance variance reports",
      "Executive reporting dashboard",
    ],
  },

  "Power BI Dashboards and Interactive Data Applications": {
    title: "Multi-Department Enterprise Intelligence Portal",
    description:
      "Develop an interactive reporting environment integrating finance, human resources, sales, operations and procurement dashboards, with role-specific reporting.",
    deliverables: [
      "Integrated departmental datasets",
      "Multi-page interactive dashboard",
      "Role-specific reporting views",
      "Cross-department performance indicators",
      "Enterprise reporting solution",
    ],
  },

  // ============================================================
  // DATA SCIENCE & AI
  // ============================================================

  "Machine Learning with Scikit-learn": {
    title: "Bank Loan Default Prediction System",
    description:
      "Develop an end-to-end classification pipeline that predicts loan default probability, evaluates model performance, handles imbalanced data and explains predictions.",
    deliverables: [
      "Loan risk analysis dataset",
      "Feature engineering pipeline",
      "Classification models",
      "Model evaluation and validation",
      "Credit default prediction application",
    ],
  },

  "Advanced Predictive Modelling and Ensemble Methods with Python": {
    title: "Enterprise Credit Scoring and Customer Risk Intelligence",
    description:
      "Build and compare Random Forest, Gradient Boosting, XGBoost and ensemble models to predict customer credit risk, optimise classification thresholds and evaluate model stability.",
    deliverables: [
      "Advanced predictive modelling pipeline",
      "Ensemble model implementations",
      "Hyperparameter optimisation",
      "Model explainability and validation",
      "Credit risk intelligence report",
    ],
  },

  "Deep Learning with PyTorch": {
    title: "Intelligent Medical Image Classification System",
    description:
      "Develop a deep learning solution for classifying medical images, including data preparation, CNN architecture development, model evaluation and inference.",
    deliverables: [
      "Prepared medical image dataset",
      "CNN architecture implementation",
      "Training and evaluation pipeline",
      "Classification performance report",
      "Image inference application",
    ],
  },

  "Deep Learning with TensorFlow and Keras": {
    title: "Industrial Defect Detection System",
    description:
      "Train and evaluate deep learning models to identify manufacturing defects from product images, including model deployment for automated inspection.",
    deliverables: [
      "Industrial image dataset",
      "Deep learning model",
      "Image classification or detection pipeline",
      "Model evaluation report",
      "Automated inspection prototype",
    ],
  },

  "Natural Language Processing with Python": {
    title: "Enterprise Document Intelligence and Classification System",
    description:
      "Develop an NLP pipeline that extracts information from documents, classifies documents, identifies named entities and performs semantic text analysis.",
    deliverables: [
      "Document processing pipeline",
      "Text classification model",
      "Named entity recognition",
      "Document information extraction",
      "Document intelligence application",
    ],
  },

  "Computer Vision with PyTorch and OpenCV": {
    title: "Automated Industrial Visual Inspection Platform",
    description:
      "Develop a computer vision application that detects, localises and classifies defects in manufactured products using image processing and deep learning.",
    deliverables: [
      "Image acquisition and preprocessing pipeline",
      "Object detection or classification model",
      "Defect localisation functionality",
      "Model evaluation and visualisation",
      "Visual inspection prototype",
    ],
  },

  "Building LLM Applications with Python": {
    title: "Enterprise Knowledge Assistant",
    description:
      "Build an application that answers employee questions using company policies, technical documentation, internal manuals and approved organisational documents.",
    deliverables: [
      "Document ingestion pipeline",
      "LLM-powered question-answering system",
      "Context management and prompt design",
      "Source-grounded responses",
      "Interactive knowledge assistant",
    ],
  },

  "Generative AI Engineering with Python": {
    title: "AI-Powered Business Document Generation Platform",
    description:
      "Develop an application that generates structured proposals, reports, executive summaries and business correspondence using LLMs, templates and validation workflows.",
    deliverables: [
      "Generative AI application",
      "Structured document generation",
      "Prompt and template management",
      "Output validation workflows",
      "Document generation interface",
    ],
  },

  "Machine Learning Operations (MLOps)": {
    title: "Enterprise Machine Learning Lifecycle Platform",
    description:
      "Build an automated ML workflow covering experiment tracking, data and model versioning, model registry, CI/CD, deployment and performance monitoring.",
    deliverables: [
      "Experiment tracking infrastructure",
      "Data and model versioning",
      "Model registry",
      "Automated ML pipelines",
      "Model monitoring system",
    ],
  },

  "Model Deployment and Monitoring with Docker and Kubernetes": {
    title: "Scalable Production ML Infrastructure",
    description:
      "Containerise a machine learning application, deploy it to Kubernetes, configure autoscaling, monitoring, health checks and model-serving infrastructure.",
    deliverables: [
      "Containerised ML application",
      "Kubernetes deployment manifests",
      "Service and ingress configuration",
      "Autoscaling implementation",
      "Monitoring and operational dashboards",
    ],
  },

  "Model Serving with FastAPI and Docker": {
    title: "Production-Ready Predictive Analytics API",
    description:
      "Develop a containerised FastAPI service exposing trained ML models through documented REST endpoints, with validation, authentication, logging and automated testing.",
    deliverables: [
      "Trained prediction model",
      "FastAPI REST endpoints",
      "Input validation and authentication",
      "Automated API tests",
      "Docker deployment and API documentation",
    ],
  },

  // ============================================================
  // DATA ENGINEERING
  // ============================================================

  "Python for Data Engineering": {
    title: "Enterprise Multi-Source Data Integration Pipeline",
    description:
      "Build a Python pipeline that extracts information from databases, REST APIs and files, validates records, transforms data and loads it into a central analytical database.",
    deliverables: [
      "Multi-source extraction modules",
      "Data validation and transformation",
      "Automated ingestion pipeline",
      "Central analytical database",
      "Pipeline documentation and execution logs",
    ],
  },

  "Advanced SQL for Data Engineering": {
    title: "Enterprise Analytical Database and Query Optimisation",
    description:
      "Design a large relational analytical database, develop complex SQL transformations, optimise queries and implement analytical views and stored procedures.",
    deliverables: [
      "Analytical database architecture",
      "Complex SQL transformation queries",
      "Stored procedures and analytical views",
      "Query execution plans",
      "Database performance report",
    ],
  },

  "ETL and ELT Pipeline Engineering": {
    title: "Automated Financial Data Warehouse Pipeline",
    description:
      "Build an end-to-end ETL/ELT pipeline that integrates transaction, customer, accounting and operational data into a reporting warehouse.",
    deliverables: [
      "Data extraction processes",
      "Transformation workflows",
      "Automated loading pipelines",
      "Data warehouse schema",
      "Data quality and pipeline monitoring",
    ],
  },

  "Distributed Data Processing with PySpark": {
    title: "National-Scale Transaction Analytics",
    description:
      "Process millions of simulated mobile money transactions using PySpark, identifying transaction patterns, anomalies and regional trends.",
    deliverables: [
      "Distributed transaction processing pipeline",
      "Large-scale data transformations",
      "Anomaly identification workflows",
      "Regional transaction analysis",
      "Performance and scalability assessment",
    ],
  },

  "Big Data Engineering and Processing Architectures": {
    title: "Real-Time Enterprise Data Processing Platform",
    description:
      "Design a scalable architecture incorporating event ingestion, distributed processing, data storage and downstream analytical consumption.",
    deliverables: [
      "Big data architecture diagram",
      "Event ingestion implementation",
      "Distributed processing components",
      "Scalable storage architecture",
      "Technical architecture documentation",
    ],
  },

  "Data Warehousing and Data Lakehouse Engineering": {
    title: "Enterprise Lakehouse for Financial and Operational Intelligence",
    description:
      "Implement a lakehouse architecture with raw, cleansed and curated data layers, analytical transformations and reporting interfaces.",
    deliverables: [
      "Lakehouse architecture",
      "Raw, cleansed and curated data layers",
      "Analytical transformation pipelines",
      "Data catalogue and governance documentation",
      "Business intelligence integration",
    ],
  },

  "Data Integration and Enterprise Data Platforms": {
    title: "Enterprise Customer 360 Data Platform",
    description:
      "Integrate customer information from CRM, financial systems, sales platforms and customer support applications into a unified customer data environment.",
    deliverables: [
      "Multi-system integration architecture",
      "Customer identity resolution",
      "Unified customer data model",
      "Data quality and reconciliation",
      "Customer 360 analytical interface",
    ],
  },

  // ============================================================
  // BACKEND ENGINEERING
  // ============================================================

  "Python API Development with FastAPI": {
    title: "Enterprise Financial Services API",
    description:
      "Develop a secure REST API for customer registration, account management, financial transactions and reporting, with authentication, validation and API documentation.",
    deliverables: [
      "REST API architecture",
      "Customer and account endpoints",
      "Transactional business logic",
      "Authentication and authorisation",
      "Automated tests and API documentation",
    ],
  },

  "Django Backend Development": {
    title: "Enterprise Learning Management System",
    description:
      "Build a complete backend for a training institution supporting learners, instructors, courses, enrolment, assessments, payments and certificates.",
    deliverables: [
      "Django application architecture",
      "Relational database models",
      "User and role management",
      "Course and enrolment APIs",
      "Assessment and certification workflows",
    ],
  },

  "Flask Backend Development": {
    title: "Research Data Management API",
    description:
      "Develop a lightweight API for managing research projects, datasets, variables, data collection records and analytical outputs.",
    deliverables: [
      "Flask REST API",
      "Research project management endpoints",
      "Dataset and variable management",
      "Database integration",
      "API testing and documentation",
    ],
  },

  "Python Database Engineering with SQLAlchem": {
    title: "Multi-Tenant Enterprise Database Application",
    description:
      "Design and implement a database layer supporting organisations, users, permissions, transactional records, relationships, migrations and database optimisation.",
    deliverables: [
      "SQLAlchemy data models",
      "Relational database schema",
      "Database relationships and constraints",
      "Migration management",
      "Optimised database queries",
    ],
  },

  "Enterprise API Integration": {
    title: "Enterprise Systems Integration Gateway",
    description:
      "Build an integration service connecting an ERP, CRM, payment gateway and notification platform through APIs, with authentication, error handling, retries and audit logging.",
    deliverables: [
      "Integration architecture",
      "API connectors",
      "Authentication and authorisation",
      "Retry and error-handling mechanisms",
      "Integration monitoring and audit logs",
    ],
  },

  // ============================================================
  // FULL-STACK DEVELOPMENT
  // ============================================================

  "Modern JavaScript for Web Development": {
    title: "Interactive Enterprise Operations Application",
    description:
      "Build a dynamic browser-based application for managing tasks, records, operational activities and reporting using modern JavaScript.",
    deliverables: [
      "Interactive application interface",
      "JavaScript application logic",
      "Dynamic data management",
      "API integration",
      "Functional application demonstration",
    ],
  },

  "TypeScript for Modern Web Development": {
    title: "Type-Safe Enterprise Business Application",
    description:
      "Develop a complex frontend application using TypeScript, reusable interfaces, generics, type-safe API integrations and structured application architecture.",
    deliverables: [
      "TypeScript application architecture",
      "Reusable typed components",
      "Type-safe API integration",
      "Application state management",
      "Testing and technical documentation",
    ],
  },

  "Frontend Engineering with React": {
    title: "Enterprise Business Intelligence Portal",
    description:
      "Develop a responsive React application with dashboards, charts, interactive tables, filtering, navigation and reusable UI components.",
    deliverables: [
      "Responsive React application",
      "Reusable component library",
      "Interactive dashboards",
      "API-connected data views",
      "Frontend testing",
    ],
  },

  "Full-Stack Web Engineering with Next.js": {
    title: "Enterprise Client and Service Management Platform",
    description:
      "Build a full-stack application supporting customer onboarding, service requests, account management, administrative workflows and reporting.",
    deliverables: [
      "Next.js full-stack application",
      "Customer and service management modules",
      "Database integration",
      "Authentication and user management",
      "Administrative dashboard",
    ],
  },

  "Full-Stack Software Engineering with Python and Next js": {
    title: "Enterprise Research and Analytics Management Platform",
    description:
      "Build a complete application with a Next.js frontend, Python backend, relational database, user management, project tracking and analytical reporting.",
    deliverables: [
      "Next.js frontend",
      "Python backend and REST APIs",
      "Relational database",
      "Research project management",
      "Analytics and reporting interface",
    ],
  },

  "Frontend and Backend Integration": {
    title: "Integrated Enterprise Procurement Application",
    description:
      "Connect a frontend to backend APIs for supplier registration, procurement requests, approvals, purchase orders and transaction tracking.",
    deliverables: [
      "Frontend and backend integration",
      "Supplier management interface",
      "Procurement workflows",
      "API communication and error handling",
      "End-to-end testing",
    ],
  },

  "Modern Web Application Architecture": {
    title: "Multi-Tenant SaaS Business Management Platform",
    description:
      "Design and implement a modular SaaS architecture with tenant isolation, reusable services, authentication, database management and scalable application structure.",
    deliverables: [
      "Application architecture documentation",
      "Multi-tenant data model",
      "Modular application services",
      "Authentication and authorisation",
      "Scalable application prototype",
    ],
  },

  "Authentication and Security for Full-Stack Applications": {
    title: "Enterprise Identity and Access Management System",
    description:
      "Implement secure authentication, role-based permissions, access controls, session management, password recovery and audit trails.",
    deliverables: [
      "Authentication system",
      "Role-based access control",
      "Session and token management",
      "Account recovery workflows",
      "Security testing and audit logs",
    ],
  },

  "Deploying Full-Stack Applications to Production": {
    title: "Production Deployment of an Enterprise SaaS Application",
    description:
      "Deploy a complete application with domain configuration, HTTPS, database provisioning, environment management, CI/CD, backups and monitoring.",
    deliverables: [
      "Production deployment",
      "Domain and HTTPS configuration",
      "Database provisioning and backups",
      "CI/CD pipeline",
      "Monitoring and deployment documentation",
    ],
  },

  // ============================================================
  // CLOUD & DEVOPS
  // ============================================================

  "Linux Administration for Software Developers": {
    title: "Enterprise Linux Server Administration Environment",
    description:
      "Provision and administer Linux servers with users, permissions, networking, services, security hardening, automated backups and monitoring.",
    deliverables: [
      "Configured Linux servers",
      "User and permission management",
      "Network and service configuration",
      "Security hardening",
      "Backup and monitoring scripts",
    ],
  },

  "Cloud Computing Fundamentals": {
    title: "Cloud-Hosted Enterprise Application",
    description:
      "Design and deploy an application using cloud compute, storage, networking, identity management and managed database services.",
    deliverables: [
      "Cloud architecture diagram",
      "Deployed cloud application",
      "Cloud networking configuration",
      "Managed database and storage",
      "Deployment and cost documentation",
    ],
  },

  "Docker and Containerisation with Python": {
    title: "Containerised Enterprise Application Environment",
    description:
      "Package a Python application, database, background workers and supporting services into reproducible Docker containers using Docker Compose.",
    deliverables: [
      "Application Dockerfiles",
      "Docker Compose configuration",
      "Containerised application services",
      "Persistent data configuration",
      "Container deployment documentation",
    ],
  },

  "Kubernetes and Container Orchestration": {
    title: "Highly Available Microservices Platform",
    description:
      "Deploy multiple application services to Kubernetes, configure deployments, services, ingress, secrets, persistent storage and autoscaling.",
    deliverables: [
      "Kubernetes deployment manifests",
      "Microservices deployment",
      "Ingress and networking",
      "Autoscaling and health checks",
      "Monitoring and operational documentation",
    ],
  },

  "CI/CD and DevOps Engineering": {
    title: "Automated Enterprise Software Delivery Pipeline",
    description:
      "Build a CI/CD pipeline that performs automated testing, code quality checks, security scanning, container builds and controlled deployment.",
    deliverables: [
      "Version-controlled source repository",
      "Automated testing pipeline",
      "Code quality and security checks",
      "Container build automation",
      "Deployment pipeline",
    ],
  },

  "Infrastructure as Code and Cloud Automation": {
    title: "Automated Multi-Environment Cloud Infrastructure",
    description:
      "Provision development, testing and production infrastructure using Terraform or an equivalent IaC tool, with reusable modules and environment configuration.",
    deliverables: [
      "Infrastructure as Code modules",
      "Development and production environments",
      "Network and security configuration",
      "Automated infrastructure deployment",
      "Infrastructure documentation",
    ],
  },

  "Cloud-Native Python Development": {
    title: "Cloud-Native Event-Driven Application",
    description:
      "Develop a Python application using managed cloud services, event-driven processing, object storage, serverless components and asynchronous communication.",
    deliverables: [
      "Cloud-native Python services",
      "Event-driven processing",
      "Cloud storage integration",
      "Asynchronous application workflows",
      "Deployment documentation",
    ],
  },

  "Scalable Cloud Application Architecture": {
    title: "Scalable Multi-Tenant SaaS Infrastructure",
    description:
      "Design and deploy an architecture supporting multiple organisations, load balancing, horizontal scaling, database availability and distributed services.",
    deliverables: [
      "Scalable cloud architecture",
      "Multi-tenant application infrastructure",
      "Load balancing configuration",
      "Database availability strategy",
      "Performance and scalability assessment",
    ],
  },

  "Python Performance and Application Optimisation": {
    title: "High-Performance Data Processing Service",
    description:
      "Profile and optimise a computationally intensive Python application using vectorisation, concurrency, caching and memory-efficient processing.",
    deliverables: [
      "Baseline performance benchmarks",
      "Profiling and bottleneck analysis",
      "Optimised Python implementation",
      "Memory and execution benchmarks",
      "Performance comparison report",
    ],
  },

  "Cloud and Application Security": {
    title: "Enterprise Cloud Security Assessment and Remediation",
    description:
      "Assess a simulated cloud environment, identify misconfigurations, implement IAM policies, secure networks and storage, and produce a security remediation report.",
    deliverables: [
      "Cloud security assessment",
      "Identity and access policies",
      "Network security configuration",
      "Secure storage configuration",
      "Remediation and compliance report",
    ],
  },

  "Python Security Engineering": {
    title: "Secure Python Application and API",
    description:
      "Build and security-test an application against common vulnerabilities, implementing secure input handling, secrets management, authentication and dependency scanning.",
    deliverables: [
      "Secure Python application",
      "Authentication and authorisation",
      "Input validation and secure error handling",
      "Dependency and vulnerability scanning",
      "Security testing report",
    ],
  },

  "Application Monitoring, Logging and Observability": {
    title: "Enterprise Application Observability Platform",
    description:
      "Implement centralised logs, metrics, distributed tracing, dashboards and alerts for a multi-service application.",
    deliverables: [
      "Centralised logging system",
      "Application metrics",
      "Distributed tracing",
      "Operational dashboards",
      "Alerting and observability documentation",
    ],
  },

  "Site Reliability Engineering and Production Operations": {
    title: "Production Reliability and Incident Management System",
    description:
      "Operate a simulated production platform with SLIs, SLOs, error budgets, incident response, capacity planning, disaster recovery and post-incident reviews.",
    deliverables: [
      "SLI and SLO definitions",
      "Reliability dashboards",
      "Incident response procedures",
      "Disaster recovery plan",
      "Post-incident review reports",
    ],
  },

  // ============================================================
  // SCIENTIFIC & NUMERICAL COMPUTING
  // ============================================================

  "Scientific Computing with SciPy": {
    title: "Scientific Data Analysis and Computational Laboratory",
    description:
      "Develop a computational application for analysing experimental data, performing numerical integration, interpolation, linear algebra, signal processing and statistical computations.",
    deliverables: [
      "Scientific data processing pipeline",
      "Numerical computation modules",
      "Signal processing analysis",
      "Scientific visualisations",
      "Computational laboratory report",
    ],
  },

  "Numerical Methods and Computational Mathematics with Python": {
    title: "Numerical Engineering Solver",
    description:
      "Develop a numerical computation package implementing root-finding, numerical integration, matrix methods, interpolation and differential equation solvers. Compare numerical accuracy, convergence and computational efficiency.",
    deliverables: [
      "Numerical algorithms implemented in Python",
      "Root-finding and integration solvers",
      "Linear algebra and interpolation modules",
      "Differential equation solvers",
      "Accuracy and convergence analysis",
    ],
  },

  "Numerical Optimisation and Mathematical Programming with Python": {
    title: "Enterprise Production and Logistics Optimisation System",
    description:
      "Develop an optimisation application that determines optimal production quantities, resource allocation, inventory levels and transportation schedules subject to operational constraints.",
    deliverables: [
      "Mathematical optimisation formulation",
      "Linear and integer programming models",
      "Optimisation implementation",
      "Sensitivity and scenario analysis",
      "Operational decision-support report",
    ],
  },

  "Scientific Simulation and Computational Modelling with Python": {
    title: "Epidemiological and Population Dynamics Simulation Platform",
    description:
      "Develop a computational modelling system for infectious disease transmission and population dynamics, with differential equation models, scenario simulation, parameter estimation and sensitivity analysis.",
    deliverables: [
      "Mathematical model specification",
      "Differential equation implementation",
      "Simulation and scenario engine",
      "Parameter estimation and sensitivity analysis",
      "Scientific modelling report",
    ],
  },

  // ============================================================
  // STATISTICAL & QUANTITATIVE COMPUTING WITH R
  // ============================================================

  "Advanced Statistical Modelling with R": {
    title: "National Health Outcomes Modelling Study",
    description:
      "Develop statistical models to investigate determinants of health outcomes using hierarchical, mixed-effects, survival and generalised linear models.",
    deliverables: [
      "Prepared research dataset",
      "Advanced statistical models",
      "Model diagnostics and validation",
      "Interpretation of model estimates",
      "Comprehensive statistical research report",
    ],
  },

  "Statistical Simulation and Resampling Methods with R": {
    title: "Statistical Methods Evaluation Laboratory",
    description:
      "Design simulation experiments comparing the performance of statistical estimators and hypothesis tests under different sample sizes, distributions, missing-data conditions and assumption violations.",
    deliverables: [
      "Simulation study design",
      "Statistical simulation scripts",
      "Estimator and test performance comparisons",
      "Coverage and error-rate analysis",
      "Simulation research report",
    ],
  },

  "Bayesian Statistical Computing with R": {
    title: "Bayesian Disease Risk Estimation and Forecasting System",
    description:
      "Develop Bayesian models for estimating disease prevalence and risk, incorporating prior information, posterior inference, MCMC diagnostics and predictive distributions.",
    deliverables: [
      "Bayesian model specification",
      "Prior and posterior analysis",
      "MCMC implementation and diagnostics",
      "Posterior predictive analysis",
      "Bayesian research report",
    ],
  },

  "Advanced Regression and Multivariate Analysis with R": {
    title: "National Socioeconomic Determinants and Multivariate Profiling Study",
    description:
      "Analyse household survey data using advanced regression, PCA, factor analysis and clustering to identify socioeconomic determinants and construct regional development profiles.",
    deliverables: [
      "Prepared socioeconomic dataset",
      "Advanced regression models",
      "PCA and factor analysis",
      "Multivariate clustering and profiling",
      "Statistical research report",
    ],
  },

  // ============================================================
  // FINANCIAL & QUANTITATIVE COMPUTING
  // ============================================================

  "Python for Financial Computing": {
    title: "Financial Computing and Investment Analytics Toolkit",
    description:
      "Develop a reusable Python package for calculating bond prices, yields, present values, internal rates of return, loan amortisation schedules, cash flows and portfolio returns.",
    deliverables: [
      "Reusable financial computation package",
      "Bond and fixed-income calculators",
      "Loan amortisation and cash flow modules",
      "Investment return calculations",
      "Unit tests and technical documentation",
    ],
  },

  "Financial Data Analysis and Visualisation with Python": {
    title: "Multi-Asset Financial Market Intelligence Platform",
    description:
      "Develop an analytical application integrating equities, bonds, currencies and commodity data. Calculate returns, volatility, correlations, market indicators and portfolio performance, and present results through interactive dashboards.",
    deliverables: [
      "Multi-asset financial data pipeline",
      "Returns and volatility analytics",
      "Portfolio performance analysis",
      "Interactive financial dashboards",
      "Financial market intelligence report",
    ],
  },

  "Financial Modelling and Quantitative Analysis with Python": {
    title: "Corporate Investment Appraisal and Valuation System",
    description:
      "Build an integrated financial model for a company, including three-statement financial projections, discounted cash flow valuation, working capital, capital expenditure, sensitivity analysis and investment appraisal.",
    deliverables: [
      "Integrated financial statement model",
      "Revenue and cost projections",
      "Discounted cash flow valuation",
      "Investment appraisal calculations",
      "Sensitivity and scenario analysis",
    ],
  },

  "Time-Series Analysis and Forecasting with Python": {
    title: "Financial Market and Macroeconomic Forecasting Platform",
    description:
      "Develop forecasting models for exchange rates, inflation, interest rates or equity prices using ARIMA, SARIMA, VAR and volatility models. Compare forecasting accuracy and produce rolling forecasts.",
    deliverables: [
      "Financial and economic time-series dataset",
      "Stationarity and exploratory analysis",
      "Time-series forecasting models",
      "Rolling forecast evaluation",
      "Forecasting and model comparison report",
    ],
  },

  "Quantitative Finance and Algorithmic Trading with Python": {
    title: "Algorithmic Trading and Portfolio Backtesting Platform",
    description:
      "Develop a systematic trading platform implementing momentum, mean-reversion and statistical arbitrage strategies. Include historical backtesting, transaction costs, slippage, position sizing, portfolio allocation and risk-adjusted performance evaluation.",
    deliverables: [
      "Quantitative trading strategies",
      "Historical backtesting engine",
      "Transaction cost and slippage modelling",
      "Portfolio and position sizing module",
      "Risk-adjusted trading performance report",
    ],
  },

  "Risk Modelling and Financial Simulation with Python": {
    title: "Banking Portfolio Risk and Stress Testing System",
    description:
      "Develop a risk analytics platform calculating Value at Risk, Expected Shortfall, credit exposure and portfolio losses. Incorporate Monte Carlo simulation, stress testing, scenario analysis and risk reporting.",
    deliverables: [
      "Financial risk measurement framework",
      "VaR and Expected Shortfall calculations",
      "Credit exposure analysis",
      "Monte Carlo simulation engine",
      "Stress testing and risk report",
    ],
  },

  "Financial Econometrics and Computational Finance with Python": {
    title: "Quantitative Asset Pricing and Derivatives Valuation Laboratory",
    description:
      "Develop a computational finance application implementing CAPM and multifactor asset pricing models, GARCH volatility modelling, stochastic price processes, and Black-Scholes and binomial option pricing. Validate models against historical financial data and simulated market scenarios.",
    deliverables: [
      "Asset pricing and econometric models",
      "Financial volatility modelling",
      "Stochastic price simulation",
      "Options pricing implementation",
      "Model validation and computational finance report",
    ],
  },
};