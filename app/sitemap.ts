import { MetadataRoute } from "next";
import { sitemap } from "./(pages)/sitemap/data/sitemapData";
import { CONST_COMPANY } from "@/utils/constants";

interface SitemapNode {
  path?: string;
  children?: Record<string, SitemapNode>;
}

function extractUrls(node: SitemapNode): string[] {
  let urls: string[] = [];

  if (node?.path && !node.path.startsWith("http")) {
    urls.push(node.path);
  }

  if (node?.children) {
    Object.values(node.children).forEach((child: SitemapNode) => {
      urls = urls.concat(extractUrls(child));
    });
  }

  return urls;
}

function getChangeFrequency(
  url: string,
): "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never" {
  if (url === "/" || (url.includes("/blog") && !url.includes("?category"))) {
    return "daily";
  }

  if (
    url.includes("/legal") ||
    url.includes("/legal/privacy") ||
    url.includes("/legal/terms")
  ) {
    return "yearly";
  }

  if (
    url.includes("/help") ||
    url.includes("/faq") ||
    url.includes("/about-us")
  ) {
    return "monthly";
  }

  if (url.includes("?category=")) {
    return "weekly";
  }

  return "weekly";
}

function getPriority(url: string): number {
  if (url === "/") return 1.0;
  if (url.includes("/products") || url.includes("/services")) return 0.8;
  if (url.includes("/blog")) return 0.6;
  if (url.includes("/legal")) return 0.3;
  return 0.7;
}

export default function sitemapGenerator(): MetadataRoute.Sitemap {
  const urls: string[] = [];

  Object.values(sitemap).forEach((section: SitemapNode) => {
    urls.push(...extractUrls(section));
  });

  // Remove duplicates
  const uniqueUrls = Array.from(new Set(urls));

  return uniqueUrls.map((url) => ({
    url: url.startsWith("http")
      ? url
      : `${CONST_COMPANY.website.domainHTTPS}${url}`,
    lastModified: new Date(),
    changeFrequency: getChangeFrequency(url),
    priority: getPriority(url),
  }));
}
