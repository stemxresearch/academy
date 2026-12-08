const COURSES_DICT = {
  // 01. Software Development Tools
  softwareDevelopmentTools: {
    name: "Software Development Tools",
    courses: {
      linuxSystemAdministration:
        "Linux System Administration for Production Engineering",
      commandLineEngineering:
        "Command-Line Engineering for Professional Software Development",
      shellScripting: "Shell Scripting and Automation with Bash",
      gitAndGithub: "Git and GitHub for Professional Software Development",
      developmentEnvironment:
        "Engineering a Reproducible Development Environment",
      figma: "UI/UX Design and Prototyping with Figma",
    },
  },

  // 02. Programming Languages
  programmingLanguages: {
    name: "Programming Languages",
    courses: {
      python: "Python Programming for Software Engineering",
      sql: "Professional SQL Programming with PostgreSQL",
    },
  },

  // 03. Modern Web Development Foundations
  modernWebDevelopmentFoundations: {
    name: "Modern Web Development Foundations",
    courses: {
      html5AndCSS3: "HTML5 and CSS3 for Modern Web Development",
      tailwindCSS: "Tailwind CSS for Modern Web Development",
      javascript: "JavaScript Programming for Modern Web Development",
      typescript: "Building Type-Safe Applications with TypeScript",
    },
  },

  // 04. Frontend Engineering
  frontendEngineering: {
    name: "Frontend Engineering",
    courses: {
      react: "Engineering Frontend Applications with React",
      nextjs: "Frontend Application Engineering with Next.js",
    },
  },

  // 05. Backend Engineering
  backendEngineering: {
    name: "Backend Engineering",
    courses: {
      fastapi: "High-Performance API Engineering with Python and FastAPI",
      nodejs: "Type-Safe Backend Engineering with Node.js and TypeScript",
    },
  },

  // 06. Cloud, DevOps & Infrastructure Engineering
  cloudDevOpsAndInfrastructure: {
    name: "Cloud, DevOps & Infrastructure Engineering",
    courses: {
      docker: "Docker and Containerization Engineering",
      cicd: "CI/CD Engineering with GitHub Actions",
      kubernetes: "Kubernetes and Container Orchestration Engineering",
      terraform: "Infrastructure as Code with Terraform",
      aws: "Cloud Infrastructure Engineering with AWS",
      devsecops: "DevSecOps and Software Delivery Security",
      sre: "Site Reliability Engineering and Production Operations",
      observability: "Cloud Monitoring and Observability Engineering",
    },
  },

  // 07. Product & Platform Engineering
  productPlatformEngineering: {
    name: "Product & Platform Engineering",
    courses: {
      productDiscovery:
        "Product Discovery and Technical Decision-Making for Engineers",
      fullstackProduct:
        "Full-Stack Product Engineering with Python, FastAPI and Next.js",
      django: "Full-Stack Web Engineering with Python and Django",
      enterpriseSAAS:
        "Enterprise SaaS Architecture and Scalability with Python and AWS",
      multiTenancy:
        "Multi-Tenant SaaS Architecture and Tenant Isolation Engineering",
    },
  },

  // 08. Mobile Application Engineering
  mobileApplicationEngineering: {
    name: "Mobile Application Engineering",
    courses: {
      flutter: "Cross-Platform Mobile Engineering with Flutter and Dart",
      reactNative:
        "Cross-Platform Mobile Engineering with React Native and Expo",
    },
  },

  // 09. Software Libraries & SDKs
  softwareLibrariesAndSDKs: {
    name: "Software Libraries & SDKs",
    courses: {
      packages:
        "Python Package Engineering: Build, Publish and Maintain Libraries",
      sdks: "Python SDK Engineering: Designing Developer-Facing APIs",
    },
  },
};


export const CONST_ACADEMY = {
  levels: {
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
  },
  courses: COURSES_DICT,
};


export interface AcademyCourse {
  slug: string;
  title: string;
  category: string;
}

export const courses: AcademyCourse[] = Object.entries(COURSES_DICT).flatMap(
  ([, category]) =>
    Object.entries(category.courses).map(([slug, title]) => ({
      slug,
      title,
      category: category.name,
    })),
);

export function getAllCourses(): AcademyCourse[] {
  return courses;
}

export function getPublishedCourses(): AcademyCourse[] {
  // COURSES_DICT contains the Academy course catalogue.
  // Publication status can be added separately when needed.
  return courses;
}

export function getCourseBySlug(
  slug: string,
): AcademyCourse | undefined {
  return courses.find((course) => course.slug === slug);
}