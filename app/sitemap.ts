import type { MetadataRoute } from "next";
import { CHANNEL } from "@/lib/channel";
import { WORKER_GUIDES } from "@/lib/worker-guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = CHANNEL.siteUrl;
  const paths = [
    "",
    "/tinh-luong",
    "/goc-nguoi-di-lam",
    "/lich-viec-can-lam",
    ...WORKER_GUIDES.map((g) => `/goc-nguoi-di-lam/${g.slug}`),
    "/thue-ho-kinh-doanh",
    "/luong-toi-thieu",
    "/video",
    "/huong-dan",
    "/huong-dan/cach-tinh-luong-net-2026",
    "/huong-dan/thue-ho-kinh-doanh-2026",
    "/gioi-thieu",
    "/lien-he",
    "/chinh-sach-bao-mat",
  ];
  const now = new Date();
  return paths.map((p) => ({
    url: base + p,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : p.startsWith("/huong-dan") ? 0.7 : 0.8,
  }));
}
