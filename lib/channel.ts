export const CHANNEL = {
  name: "Tài Chính Thực Tế",
  handle: "@taichinhthuctevn",
  tagline:
    "Chuyện tiền bạc thật trong đời sống người Việt, giải thích bằng con số thật và quy định hiện hành.",
  youtube: "https://www.youtube.com/@taichinhthuctevn",
  facebook: "https://www.facebook.com/taichinhthucte/",
  tiktok: "https://www.tiktok.com/@taichinhthuctee",
  siteUrl: "https://tinh-luong-thue-vn.vercel.app",
} as const;

export const FOLLOW_LINKS = [
  { id: "youtube", label: "YouTube", href: CHANNEL.youtube },
  { id: "facebook", label: "Facebook", href: CHANNEL.facebook },
  { id: "tiktok", label: "TikTok", href: CHANNEL.tiktok },
] as const;
