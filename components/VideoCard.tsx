import { formatDuration, formatPublishedDate, thumbnailUrl, type ChannelVideo } from "@/lib/videos";

export function VideoCard({ video }: { video: ChannelVideo }) {
  return (
    <a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden rounded-2xl border border-ink/10 bg-paper shadow-card"
    >
      <div className="relative aspect-video bg-ink">
        {/* YouTube thumbnail; next/image needs remote config, dùng img thường */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={thumbnailUrl(video.id)}
          alt=""
          className="h-full w-full object-cover"
        />
        <span className="absolute bottom-2 right-2 rounded bg-ink/85 px-2 py-0.5 text-sm text-white">
          {video.type === "short" ? "Shorts" : formatDuration(video.duration_seconds)}
        </span>
      </div>
      <div className="space-y-2 p-4">
        <p className="text-sm font-medium text-label-red">{video.category}</p>
        <h3 className="text-lg font-semibold leading-snug text-ink group-hover:underline">
          {video.title}
        </h3>
        <p className="text-sm text-ink-muted">{formatPublishedDate(video.published_date)}</p>
      </div>
    </a>
  );
}
