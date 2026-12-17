import {
  Briefcase,
  Building2,
  FileText,
  GraduationCap,
  HelpCircle,
  Home,
  Package,
  Server,
} from "lucide-react";

export const sitemap: Record<string, SitemapSection> = {
  home: {
    path: "/",
    title: "Home",
    description: "Homepage for STEM Research",
    icon: Home,
    children: {
      products: {
        path: "/products",
        title: "Products",
        description: "Products we have developed",
      },
      services: {
        path: "/services",
        title: "Services",
        description: "Custom development and integration services",
      },
      training: {
        path: "/training",
        title: "Training",
        description: "Professional and corporate training programs",
      },
      help: {
        path: "/help",
        title: "Help",
        description: "Support and documentation",
      },
    },
  },

  company: {
    path: "/about-us",
    title: "Company",
    description: "Learn more about STEM Research Limited",
    icon: Building2,

    children: {
      about: {
        path: "/about-us",
        title: "About Us",
        description: "Who we are and what we do at STEM Research Limited",
      },

      privacyPolicy: {
        path: "/legal/privacy-policy",
        title: "Privacy Policy",
        description: "How we collect, use, and protect your data",
      },

      termsOfService: {
        path: "/legal/terms-of-service",
        title: "Terms of Service",
        description: "Rules and conditions for using our platform",
      },
      contactUs: {
        path: "/contact-us",
        title: "Contact Us",
        description: "Get in touch with our team",
      },
    },
  },

  products: {
    path: "/products",
    title: "Products",
    description: "Mathematical computation tools and APIs",
    icon: Package,
    children: {
      stemfardApi: {
        path: "/products/stemfard",
        title: "Stemfard API",
        description: "RESTful computational API for mathematics",
      },
      stemfardStudio: {
        path: "/products/studio",
        title: "Stemfard Studio",
        description:
          "Interactive Next.js frontend for mathematical computations",
      },
      gceMathematics: {
        path: "/products/studio",
        title: "Stemfard ExamPremo",
        description: "AS & A-Level Mathematics 9709 past paper solutions",
      },
      stemfardSDKs: {
        path: "/products/stemfard-sdks",
        title: "Stemfard SDKs",
        description:
          "Developer SDKs that enable integration of STEMFARD into applications.",
      },
    },
  },

  services: {
    path: "/services",
    title: "Services",
    description: "Custom development and integration services",
    icon: Server,
    children: {
      stemfardintegration: {
        path: "/services/stemfard-integration",
        title: "Stemfard API Integration",
        description: "Integrate Stemfard API into your applications",
      },
      apiDevelopment: {
        path: "/services/api-development",
        title: "API & Backend Development",
        description: "Custom FastAPI, GraphQL, and backend systems",
      },
      fullstackDevelopment: {
        path: "/services/fullstack-development",
        title: "Full-Stack Systems",
        description: "Next.js, React, PostgreSQL, cloud deployment",
      },
      dataAnalytics: {
        path: "/services/data-analytics",
        title: "Data Analytics",
        description: "R, Python, data cleaning, and automated reporting",
      },
      dataVisualization: {
        path: "/services/data-visualization",
        title: "Dashboards & Visualization",
        description: "PowerBI, Tableau for business intelligence",
      },
    },
  },

  training: {
    path: "/training",
    title: "Training",
    description: "Professional and corporate training programs",
    icon: GraduationCap,
    children: {
      professionalTraining: {
        path: "/training",
        title: "Professional Training Programs",
        description: "Python, R, SQL, PostgreSQL, PowerBI, Spark, FastAPI, Next js, Cloud",
      },
      corporateTraining: {
        path: "/training/corporates",
        title: "Custom Corporate Training",
        description: "Tailored enterprise training solutions",
      },
      books: {
        path: "/learning/books",
        title: "Books",
        description: "R, and Python books in programming, analytics, and ML/AI",
      },
    },
  },

  caseStudies: {
    path: "/customers/success-stories",
    title: "Success Stories",
    description: "Real results from real organizations",
    icon: Briefcase,
    children: {
      programming: {
        path: "/customers/success-stories?id=11",
        title: "Liberia Revenue Authority - Python Training",
        description:
          "Python capacity building for secure and scalable revenue system development",
      },

      dataAnalytics: {
        path: "/customers/success-stories?id=21",
        title: "KNEC, Kenya - Multilevel Analysis Training",
        description:
          "Advanced Stata training for hierarchical education data analysis",
      },

      dashboards: {
        path: "/customers/success-stories?id=31",
        title: "USAID/CDC, Zambia - Public Health Dashboard",
        description:
          "Real-time disease surveillance dashboard across 116 districts",
      },

      MLAndAI: {
        path: "/customers/success-stories?id=41",
        title: "U.S. Embassy PEPFAR, Zambia - HIV Risk Prediction",
        description: "Machine learning model achieving 89% prediction accuracy",
      },

      fullStack: {
        path: "/customers/success-stories?id=51",
        title: "STEMFARD Mathematics API Development",
        description:
          "Step-by-step mathematics API with 250+ computational endpoints",
      },

      bigData: {
        path: "/customers/success-stories?id=61",
        title: "Customer Transaction Analytics Platform",
        description:
          "PySpark pipeline processing 50M+ daily financial transactions",
      },
    },
  },

  help: {
    path: "/help",
    title: "Help",
    description: "FAQs and contacts",
    icon: HelpCircle,
    children: {
      learning: {
        path: "/learning",
        title: "Learn",
        description: "Master new skills in Python, R, AI, ML, Big Data, Software Engineering",
      },
      faqs: {
        path: "/faq",
        title: "FAQs",
        description: "Frequently asked questions",
      },
      contactUs: {
        path: "/contact-us",
        title: "Contact Us",
        description: "Get in touch with our team",
      },
    },
  },

  additional: {
    path: "#",
    title: "Additional",
    description: "Other important pages",
    icon: FileText,
    children: {
      pricing: {
        path: "/pricing",
        title: "Pricing",
        description: "Stemfard API pricing plans",
      },
      testimonials: {
        path: "/testimonials",
        title: "Testimonials",
        description: "Client feedback and success stories",
      },
      github: {
        path: "https://github.com/stemfards",
        title: "Github",
        description: "Open-source projects and code repositories",
      },
    },
  },
};
