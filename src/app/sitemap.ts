import { legal } from "@/data/legal";

export default function sitemap() {
  const base = legal.siteUrl;
  return [
    { url: base, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 1 },
    { url: `${base}/privacy`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${base}/cookies`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${base}/offer`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${base}/delivery-return`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.3 },
  ];
}
