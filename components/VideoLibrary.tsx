"use client";

import { useMemo, useState } from "react";
import { VideoCard } from "@/components/VideoCard";
import {
  categoriesWithVideos,
  filterVideos,
  type VideoCategory,
  type VideoType,
} from "@/lib/videos";

export function VideoLibrary() {
  const categories = categoriesWithVideos();
  const [category, setCategory] = useState<VideoCategory | "all">("all");
  const [type, setType] = useState<VideoType | "all">("all");

  const videos = useMemo(
    () => filterVideos({ category, type }),
    [category, type]
  );

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <p className="text-base font-medium text-ink">Chủ đề</p>
        <div className="flex flex-wrap gap-2">
          <FilterChip
            active={category === "all"}
            onClick={() => setCategory("all")}
            label="Tất cả"
          />
          {categories.map((c) => (
            <FilterChip
              key={c}
              active={category === c}
              onClick={() => setCategory(c)}
              label={c}
            />
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-base font-medium text-ink">Loại video</p>
        <div className="flex flex-wrap gap-2">
          <FilterChip active={type === "all"} onClick={() => setType("all")} label="Tất cả" />
          <FilterChip active={type === "long"} onClick={() => setType("long")} label="Video dài" />
          <FilterChip active={type === "short"} onClick={() => setType("short")} label="Shorts" />
        </div>
      </div>

      <p className="text-base text-ink-muted">{videos.length} video</p>

      <div className="grid gap-4 sm:grid-cols-2">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-11 rounded-full px-4 py-2 text-base font-medium ${
        active ? "bg-ink text-gold" : "border border-ink/15 bg-paper text-ink"
      }`}
    >
      {label}
    </button>
  );
}
