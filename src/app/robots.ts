import { legal } from "@/data/legal";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${legal.siteUrl}/sitemap.xml`,
  };
}
