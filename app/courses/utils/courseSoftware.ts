// ============================================================
// COURSE → SOFTWARE MAPPING
// ============================================================

// Technology associations used by the software filter.
// These labels are searchable independently of course titles.

const RULES: [RegExp, string[]][] = [
  [/power bi|dax|business intelligence/, ["Power BI"]],

  [/tidyverse|ggplot2/, ["R", "Tidyverse", "ggplot2"]],

  [
    /r programming|linear algebra with r|statistical.*with r|modelling with r|regression.*with r|simulation.*with r|computing with r/,
    ["R"],
  ],

  [/numpy|numerical computing/, ["Python", "NumPy"]],

  [/pandas|data manipulation/, ["Python", "Pandas"]],

  [/scipy|scientific computing/, ["Python", "SciPy"]],

  [/matplotlib|seaborn/, ["Python", "Matplotlib", "Seaborn"]],

  [/plotly/, ["Python", "Plotly"]],

  [
    /scikit-learn|machine learning|statistical learning|predictive modelling|ensemble learning|feature engineering/,
    ["Python", "Scikit-learn"],
  ],

  [/deep learning|neural networks|pytorch/, ["Python", "PyTorch"]],

  [/natural language processing/, ["Python", "NLP"]],

  [/computer vision|image processing/, ["Python", "PyTorch", "OpenCV"]],

  [
    /generative ai|large language model|retrieval-augmented|vector database|ai agents|intelligent automation/,
    ["Python", "Generative AI", "LLMs"],
  ],

  [
    /mlops|model deployment|model monitoring|lifecycle management/,
    ["Python", "MLflow", "Docker"],
  ],

  [/sql|database|data warehouse|data lakehouse/, ["SQL", "PostgreSQL"]],

  [/spark|distributed data|big data/, ["Python", "PySpark", "Apache Spark"]],

  [
    /etl|elt|data pipeline|workflow orchestration|streaming data|real-time data/,
    ["Python", "Apache Airflow"],
  ],

  [/fastapi/, ["Python", "FastAPI"]],

  [/django/, ["Python", "Django"]],

  [/flask/, ["Python", "Flask"]],

  [/api|backend|microservices|enterprise systems/, ["Python", "FastAPI"]],

  [
    /react|frontend|next\.js|typescript|full-stack|web application/,
    ["React", "Next.js", "TypeScript"],
  ],

  [/docker|containerisation/, ["Docker"]],

  [/kubernetes|container orchestration/, ["Kubernetes"]],

  [/ci\/cd|devops/, ["Docker", "GitHub Actions"]],

  [/cloud|infrastructure as code|deployment/, ["AWS", "Azure", "Google Cloud"]],

  [/linux/, ["Linux"]],

  [/cybersecurity|security/, ["Python", "Linux"]],

  [/monitoring|observability|site reliability/, ["Prometheus", "Grafana"]],

  [/automation|scripting/, ["Python"]],

  [
    /financial|quantitative finance|algorithmic trading|risk modelling|econometrics/,
    ["Python", "Pandas", "NumPy"],
  ],

  [
    /scientific|numerical|computational|simulation|optimisation|mathematical/,
    ["Python", "NumPy", "SciPy"],
  ],

  [
    /statistical analysis|statistical computing|statistical modelling|hypothesis testing|regression|time-series/,
    ["Python", "R"],
  ],

  [
    /research|analytics|data cleaning|exploratory data/,
    ["Python", "R", "Pandas"],
  ],

  [/capstone|integrated enterprise/, ["Python", "SQL"]],
];

const CATEGORY_DEFAULTS: Record<string, string[]> = {
  Foundations: [
    "Python",
    "R",
    "NumPy",
    "Pandas",
    "Tidyverse",
    "Power BI",
    "SQL",
  ],
  "Data Analytics": ["Python", "R", "Pandas", "Power BI"],
  "Data Science & AI": ["Python", "Scikit-learn", "PyTorch"],
  "Data Engineering": ["Python", "SQL", "Apache Spark"],
  "Backend Engineering": ["Python", "FastAPI", "PostgreSQL"],
  "Full-Stack Development": ["Python", "React", "Next.js"],
  "Cloud & DevOps": ["Docker", "Linux", "AWS"],
  "Scientific & Financial Computing": ["Python", "R", "NumPy", "SciPy"],
  "Professional Projects": ["Python", "R", "SQL"],
};

export function getCourseSoftware(course: string, category: string): string[] {
  const name = course.toLowerCase();
  const matched = RULES.find(([pattern]) => pattern.test(name));
  if (matched) return matched[1];
  return CATEGORY_DEFAULTS[category] ?? ["Python"];
}
