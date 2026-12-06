const philosophy: string = `
  We believe technology and scientific thinking create lasting value
  when translated into practical solutions. Through sound engineering,
  continuous learning, and responsible innovation, we build reliable,
  scalable technology that makes a meaningful impact.
`;

const vision: string = `
  To become a globally trusted software engineering company,
  recognized for building reliable, scalable, and intelligent
  software solutions that solve meaningful problems and advance
  organizations through technology.
`;

const mission: string = `
  To deliver rigorous, practical, and industry-aligned software
  engineering education through expert instruction, structured
  curricula, and real-world projects that equip learners with
  the technical knowledge, engineering discipline, and practical
  experience required to build and deliver production-ready
  software applications.
`;

const LEGAL_NAME = "STACKGINEER LTD";
const BRAND_NAME = "STACKGINEER";
export const BRAND_NAME_LOWER = BRAND_NAME.toLowerCase();
const DOMAIN_NAME = `${BRAND_NAME_LOWER}h.com`;
const DOMAIN_NAME_HTTPS = `https://${DOMAIN_NAME}`;

const isSTEMFARDFrontier = false;

const TOPRIGHT_CTA_URL = isSTEMFARDFrontier
  ? `https://frontier.${DOMAIN_NAME}`
  : "/referral";

const TOPRIGHT_CTA_LABEL = isSTEMFARDFrontier
  ? `${BRAND_NAME} Media`
  : "Referral Partners";

const DESCRIPTION = `${BRAND_NAME} delivers professional software 
engineering, artificial intelligence, data engineering and intelligence, 
cloud infrastructure, and professional technology training. We design, 
engineer, and deploy scalable, reliable, and high-performance technology 
solutions that solve complex problems, accelerate innovation, strengthen 
technical capabilities, and drive measurable impact for organizations and 
communities.`;

const DESCRIPTION_SHORT = `${BRAND_NAME} engineers reliable, scalable,
and high-performance software solutions, integrating cloud technologies
and artificial intelligence while advancing professional software
engineering education.`;

const DESCRIPTION_FOOTER = `Professional software engineering education that 
develops the technical knowledge, practical skills, and engineering 
capabilities required to design, build, and deploy modern software solutions.`;

// Company Information

export const CONST_COMPANY = {
  // General information
  description: DESCRIPTION,
  descriptionShort: DESCRIPTION_SHORT,
  descriptionFooter: DESCRIPTION_FOOTER,

  // Corporate identity
  company: {
    legalName: LEGAL_NAME,
    brandName: BRAND_NAME,
    registrationNumber: "REQUEST",
    incorporationDate: "January 15, 2027",
    taxPin: "REQUEST",
    vatNumber: "REQUEST",
  },

  // Head office
  address: {
    headOffice: {
      building: "Britam Tower",
      floor: "24th",
      street: "Hospital Road",
      town: "Upper Hill",
      city: "Nairobi",
      country: "Kenya",
      fullAddress: "Britam Tower, Upper Hill, Nairobi, Kenya",
      postalCode: "00100",
    },
  },

  // Business operating hours
  workingHours: {
    timezone: "Africa/Nairobi",
    weekdays: {
      from: "08:30",
      to: "16:30",
    },
    saturday: {
      from: "09:00",
      to: "13:00",
    },
    sunday: "Closed",
  },

  // Branding
  branding: {
    tagline: `A Professional software engineering education initiative of ${BRAND_NAME}`,
    brands: ["Frontend", "Backend", "Full-Stack"],
    taglineAction: ["Design", "Engineer", "Deploy", "Scale"],
    metadataImage: `/images/general/metadata/${BRAND_NAME}.png`,
  },

  // Website
  website: {
    domain: DOMAIN_NAME,
    domainHTTPS: DOMAIN_NAME_HTTPS,
    subdomainFrontier: `http://frontier.${DOMAIN_NAME}`,
  },

  // Navigation and calls to action
  navigation: {
    topRightCTA: {
      url: TOPRIGHT_CTA_URL,
      label: TOPRIGHT_CTA_LABEL,
    },
  },

  // Company purpose
  purpose: {
    philosophy,
    vision,
    mission,
  },

  // Contact information
  contact: {
    emailGmail: "mathematics208@gmail.com",
    emailInfo: `info@${DOMAIN_NAME}`,
    emailHello: `hello@${DOMAIN_NAME}`,
    emailPartners: `partners@${DOMAIN_NAME}`,
    emailOrganizations: `organizations@${DOMAIN_NAME}`,
    emailPrivacy: `privacy@${DOMAIN_NAME}`,
    emailSecurity: `security@${DOMAIN_NAME}`,
    emailDPO: `dpo@${DOMAIN_NAME}`,
    phones: {
      phone1: {
        number: "+254 721 462 424",
        href: "tel:+254721462424",
      },
      phone2: {
        number: "+254 721 301 418",
        href: "tel:+254721301418",
      },
    },
  },

  // Legal information
  legal: {
    lastUpdatedTerms: "August 2026",
    lastUpdatedPrivacy: "August 2026",
  },
};