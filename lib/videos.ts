import raw from "@/data/videos.json";

export const VIDEO_CATEGORIES = [
  "Thuế",
  "Lương & lao động",
  "Ngân hàng & tín dụng",
  "Nhà đất & thuê trọ",
  "Giao thông & giấy tờ",
  "Bảo hiểm & y tế",
  "Gia đình & thừa kế",
  "Khác",
] as const;

export type VideoCategory = (typeof VIDEO_CATEGORIES)[number];
export type VideoType = "long" | "short";

export type ChannelVideo = {
  id: string;
  title: string;
  url: string;
  published: string;
  published_date: string;
  type: VideoType;
  duration_seconds: number;
  category: VideoCategory;
};

type VideosFile = {
  videos: ChannelVideo[];
};

const data = raw as VideosFile;

/** Ẩn khỏi danh sách trên trang vì tiêu đề chứa cụm từ không đưa lên site. Không sửa nguồn dữ liệu. */
export const HIDDEN_VIDEO_IDS = ["0nNIuaaXKkk", "vf2mg_M9Q4M"] as const;

const hiddenIds = new Set<string>(HIDDEN_VIDEO_IDS);

export const ALL_VIDEOS: ChannelVideo[] = data.videos
  .filter((video) => !hiddenIds.has(video.id))
  .sort((a, b) => (a.published < b.published ? 1 : -1));

export function thumbnailUrl(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function categoriesWithVideos(
  videos: ChannelVideo[] = ALL_VIDEOS
): VideoCategory[] {
  const present = new Set(videos.map((v) => v.category));
  return VIDEO_CATEGORIES.filter((c) => present.has(c));
}

export function filterVideos(options: {
  category?: VideoCategory | "all";
  type?: VideoType | "all";
}): ChannelVideo[] {
  return ALL_VIDEOS.filter((v) => {
    if (options.category && options.category !== "all" && v.category !== options.category) {
      return false;
    }
    if (options.type && options.type !== "all" && v.type !== options.type) {
      return false;
    }
    return true;
  });
}

export function latestVideos(limit = 6): ChannelVideo[] {
  return ALL_VIDEOS.slice(0, limit);
}

export function featuredVideos(limit = 4): ChannelVideo[] {
  const longs = ALL_VIDEOS.filter((v) => v.type === "long");
  if (longs.length >= limit) return longs.slice(0, limit);
  return latestVideos(limit);
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m <= 0) return `${s} giây`;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function formatPublishedDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-");
  if (!y || !m || !d) return isoDate;
  return `${d}/${m}/${y}`;
}
