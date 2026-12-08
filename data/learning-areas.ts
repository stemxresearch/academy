import {
  Code2,
  Cloud,
  Database,
  Layers3,
  Monitor,
  Network,
  Server,
  Smartphone,
  Terminal,
} from "lucide-react";

export const learningAreas = [
  {
    number: "01",
    title: "Software Development Tools",
    description:
      "Master the professional tools, environments and workflows used in modern software development.",
    icon: Terminal,
    courses: "Linux, Git, Bash, Figma",
    href: "/learning-paths/software-development-tools",
  },
  {
    number: "02",
    title: "Python Programming & Data Analytics",
    description:
      "Develop strong programming foundations through practical, structured engineering instruction.",
    icon: Code2,
    courses: "Python, SQL",
    href: "/learning-paths/python-programming-and-data-analytics",
  },
  {
    number: "03",
    title: "Modern Web Development",
    description:
      "Build the foundations of modern web interfaces using industry-standard web technologies.",
    icon: Monitor,
    courses: "HTML, CSS, Tailwind, JavaScript, TypeScript",
    href: "/learning-paths/modern-web-development",
  },
  {
    number: "04",
    title: "Frontend Engineering",
    description:
      "Engineer responsive, maintainable and type-safe frontend applications and interfaces.",
    icon: Layers3,
    courses: "React, Next.js",
    href: "/learning-paths/frontend-engineering",
  },
  {
    number: "05",
    title: "Backend Engineering",
    description:
      "Design secure, reliable and high-performance backend services and API platforms.",
    icon: Server,
    courses: "SQL, PostgreSQL, FastAPI",
    href: "/learning-paths/backend-engineering",
  },
  {
    number: "06",
    title: "Cloud, DevOps & Infrastructure",
    description:
      "Build, automate, deploy and operate production-grade software infrastructure.",
    icon: Cloud,
    courses: "Docker, Kubernetes, AWS, Terraform",
    href: "/learning-paths/cloud-devops-and-infrastructure-engineering",
  },
  {
    number: "07",
    title: "Product & Platform Engineering",
    description:
      "Bring frontend, backend, databases and infrastructure together to engineer complete software products.",
    icon: Network,
    courses: "FastAPI, Next.js, PostgreSQL, AWS",
    href: "/learning-paths/product-and-platform-engineering",
  },
  {
    number: "08",
    title: "Mobile Application Engineering",
    description:
      "Build cross-platform mobile applications for Android and iOS using modern development frameworks.",
    icon: Smartphone,
    courses: "Flutter, Dart, React Native, Expo",
    href: "/learning-paths/mobile-application-engineering",
  },
  {
    number: "09",
    title: "Software Libraries & SDKs",
    description:
      "Engineer reusable Python software libraries, and production-ready SDKs.",
    icon: Database,
    courses: "Python",
    href: "/learning-paths/software-libraries-and-sdks",
  },
];
