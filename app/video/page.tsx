import type { Metadata } from "next";
import { FollowButtons } from "@/components/FollowButtons";
import { VideoLibrary } from "@/components/VideoLibrary";
import { CHANNEL } from "@/lib/channel";
import { canonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Thư viện video",
  description:
    `Video công khai của ${CHANNEL.name}, nhóm theo chủ đề thuế, lương, bảo hiểm, nhà đất và đời sống.`,
  ...canonical("/video"),
};

export default function VideoPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">
          Thư viện video
        </h1>
        <p className="text-lg leading-relaxed text-ink-muted">
          Các video công khai của {CHANNEL.name}, nhóm theo chủ đề. Đây là video
          câu chuyện của kênh, không phải bài hướng dẫn từng bước. Bấm vào từng
          video để xem trên YouTube.
        </p>
        <FollowButtons />
      </header>
      <VideoLibrary />
    </div>
  );
}
