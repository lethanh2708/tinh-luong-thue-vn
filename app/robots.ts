import type { MetadataRoute } from "next";
import { CHANNEL } from "@/lib/channel";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${CHANNEL.siteUrl}/sitemap.xml`,
  };
}
