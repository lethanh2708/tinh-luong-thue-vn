import type { Metadata } from "next";
import Link from "next/link";
import { GuideSearch } from "@/components/GuideSearch";
import { TopicTiles } from "@/components/TopicTiles";
import { CHANNEL } from "@/lib/channel";
import { GUIDE_DISCLAIMER_VI, LEGAL_CHECKED_ON } from "@/lib/legal";
import { canonical } from "@/lib/seo";
import { GUIDE_GROUPS, guidesByGroup } from "@/lib/worker-guides";

export const metadata: Metadata = {
  title: "Góc người đi làm",
  description: `Hướng dẫn từng bước cho người đi làm: thuế, bảo hiểm, lương, nghỉ việc và giấy tờ. Thông tin chung của ${CHANNEL.name}.`,
  ...canonical("/goc-nguoi-di-lam"),
};

export default function WorkerHubPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">
          Góc người đi làm
        </h1>
        <p className="text-lg leading-relaxed text-ink-muted">
          Các việc hay gặp trong năm: đăng ký người phụ thuộc, quyết toán thuế,
          bảo hiểm, lương, nghỉ việc và giấy tờ. Mỗi bài có các bước, giấy tờ,
          thời hạn và căn cứ. Cập nhật ngày {LEGAL_CHECKED_ON}.
        </p>
        <p>
          <Link
            href="/lich-viec-can-lam"
            className="font-medium text-accent underline-offset-4 hover:underline"
          >
            Xem lịch việc cần làm cả năm
          </Link>
        </p>
      </header>

      <GuideSearch id="hub-guide-search" />
      <TopicTiles />

      {GUIDE_GROUPS.map((group) => (
        <section key={group} className="space-y-3">
          <h2 className="text-2xl font-semibold text-ink">{group}</h2>
          <ul className="grid gap-3">
            {guidesByGroup(group).map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={`/goc-nguoi-di-lam/${guide.slug}`}
                  className="block rounded-2xl border border-ink/10 bg-paper p-5 shadow-card hover:border-gold"
                >
                  <span className="text-lg font-semibold text-ink">
                    {guide.title}
                  </span>
                  <p className="mt-1 text-base text-ink-muted">{guide.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="text-base leading-relaxed text-ink-muted">
        {GUIDE_DISCLAIMER_VI}
      </p>
    </div>
  );
}
