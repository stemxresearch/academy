import { CONST_COMPANY } from "@/utils/constants";
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const urlHome = CONST_COMPANY.website.domainHTTPS
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
    ],
    sitemap: [
      `${urlHome}/sitemap-main.xml`,
      `${urlHome}/sitemap-blog.xml`,
      `${urlHome}/sitemap-products.xml`,
    ],
    host: urlHome,
  };
}