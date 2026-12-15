import { company } from "./data/site";

// Served at /robots.txt.
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${company.siteUrl}/sitemap.xml`,
  };
}
