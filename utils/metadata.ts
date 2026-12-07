import { CONST_COMPANY } from "@/config/company";
import type { Metadata } from "next";

interface GenerateMetadataProps {
  pageTitle: string;
  pageDescription?: string;
  url?: string;
  imagePath?: string;
  imageAlt?: string;
  noIndex?: boolean;
  openGraphType?: "website" | "article";
}

/**
 * Generates SEO metadata for STACKMORE pages.
 *
 * Includes:
 * - Page title and description
 * - Canonical URL
 * - Open Graph metadata
 * - Twitter card metadata
 * - Social sharing image
 * - Search engine indexing directives
 *
 * @example
 * export const metadata = generateMetadata({
 *   pageTitle: "Python in Production: Best Practices & Scaling",
 *   pageDescription:
 *     "Learn how to build, optimize, deploy, and scale production-ready Python applications.",
 *   url: "/training/professional/python-backend-package-engineering/python-in-production-best-practices-and-scaling",
 *   imagePath:
 *     "/images/training/python-in-production-best-practices-and-scaling.jpg",
 *   imageAlt:
 *     "Python in Production: Best Practices & Scaling professional training",
 * });
 */

export function generateMetadata({
  pageTitle,
  pageDescription,
  imagePath,
  url,
  imageAlt,
  noIndex = false,
  openGraphType = "website",
}: GenerateMetadataProps): Metadata {
  const siteName = CONST_COMPANY.company.brandName;
  const siteUrl = CONST_COMPANY.website.domainHTTPS;
  const defaultImagePath = CONST_COMPANY.branding.metadataImage;
  const defaultPageDescription = CONST_COMPANY.description;

  const title = `${pageTitle} | ${siteName}`;
  const description = pageDescription || defaultPageDescription;

  const finalUrl = new URL(url || "/", siteUrl).toString();

  const finalImagePath = imagePath || defaultImagePath;
  const imageUrl = new URL(finalImagePath, siteUrl).toString();

  const finalImageAlt = imageAlt || `${siteName} Website Preview`;

  return {
    title,
    description,

    alternates: {
      canonical: finalUrl,
    },

    openGraph: {
      title,
      description,
      url: finalUrl,
      siteName,
      locale: "en_US",
      type: openGraphType,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: finalImageAlt,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: imageUrl,
          alt: finalImageAlt,
        },
      ],
    },

    robots: {
      index: !noIndex,
      follow: !noIndex,
    },
  };
}