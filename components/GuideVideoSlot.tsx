export function GuideVideoSlot({ videoId }: { videoId: string | null }) {
  return (
    <section
      className="space-y-3 rounded-2xl border-2 border-ink/15 bg-paper p-4"
      aria-labelledby="guide-video-title"
    >
      <h2 id="guide-video-title" className="text-2xl font-semibold text-ink">
        Video hướng dẫn
      </h2>
      {videoId ? (
        <div className="overflow-hidden rounded-xl bg-ink">
          <iframe
            title="Video hướng dẫn"
            src={`https://www.youtube-nocookie.com/embed/${videoId}`}
            className="aspect-video w-full"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <div className="flex min-h-28 items-center justify-center rounded-xl border-2 border-dashed border-ink/25 bg-cream px-4 py-8 text-center">
          <p className="text-lg font-medium text-ink">
            Video hướng dẫn sẽ có tại đây
          </p>
        </div>
      )}
    </section>
  );
}
