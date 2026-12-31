"use client";

import { useState } from "react";
import { thumbnailUrl, type ChannelVideo } from "@/lib/videos";

export function ChannelVideoEmbed({ video }: { video: ChannelVideo }) {
  const [play, setPlay] = useState(false);

  return (
    <figure className="overflow-hidden rounded-2xl border border-ink/10 bg-paper">
      <div className="relative aspect-video bg-ink">
        {play ? (
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${video.id}`}
            title={video.title}
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="relative block h-full w-full"
            onClick={() => setPlay(true)}
          >
            {/* Ảnh thu nhỏ lấy từ YouTube, chỉ hiện khi người xem chọn phát */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumbnailUrl(video.id)}
              alt=""
              className="h-full w-full object-cover"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-ink/35 text-lg font-semibold text-white">
              Phát video trên YouTube
            </span>
          </button>
        )}
      </div>
      <figcaption className="space-y-1 px-4 py-3 text-base text-ink-muted">
        <p className="font-medium text-ink">{video.title}</p>
        <p>
          Video của kênh Tài Chính Thực Tế, phát bằng trình phát chính thức của
          YouTube.{" "}
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline-offset-4 hover:underline"
          >
            Mở trên YouTube
          </a>
        </p>
      </figcaption>
    </figure>
  );
}
