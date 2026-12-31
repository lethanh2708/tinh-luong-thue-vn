import Link from "next/link";
import { ChannelVideoEmbed } from "@/components/ChannelVideoEmbed";
import { StepPicture } from "@/components/StepPicture";
import { GUIDE_ACTIONS } from "@/lib/guide-actions";
import { GUIDE_FACTS } from "@/lib/guide-facts";
import { GUIDE_DISCLAIMER_VI } from "@/lib/legal";
import { GUIDE_UPDATED_ON, type WorkerGuide } from "@/lib/worker-guides";
import { ALL_VIDEOS } from "@/lib/videos";

export function WorkerGuideView({ guide }: { guide: WorkerGuide }) {
  const videos = guide.videoIds
    .map((id) => ALL_VIDEOS.find((v) => v.id === id))
    .filter((v) => v !== undefined);
  const facts = GUIDE_FACTS[guide.slug];

  return (
    <article className="space-y-8">
      <header className="space-y-3">
        <p className="text-base font-semibold uppercase tracking-wide text-label-red">
          {guide.group}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-ink">
          {guide.title}
        </h1>
        <p className="text-xl leading-relaxed text-ink">{guide.summary}</p>
        <p className="text-lg text-ink-muted">Cập nhật ngày {GUIDE_UPDATED_ON}.</p>
      </header>

      {facts ? (
        <section className="space-y-3 rounded-2xl border-2 border-ink bg-gold/30 p-5">
          <h2 className="text-2xl font-semibold text-ink">Tóm tắt nhanh</h2>
          <dl className="space-y-3 text-lg leading-relaxed text-ink">
            <div>
              <dt className="font-semibold">Ai cần làm</dt>
              <dd>{facts.who}</dd>
            </div>
            <div>
              <dt className="font-semibold">Hạn cần nhớ</dt>
              <dd>{facts.deadline}</dd>
            </div>
            <div>
              <dt className="font-semibold">Giấy tờ</dt>
              <dd>{facts.papers}</dd>
            </div>
            <div>
              <dt className="font-semibold">Nộp hoặc hỏi ở đâu</dt>
              <dd>{facts.where}</dd>
            </div>
          </dl>
        </section>
      ) : null}

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-ink">Làm từng bước</h2>
        <ol className="space-y-8">
          {guide.steps.map((step, index) => (
            <li key={step} className="space-y-3">
              <p className="text-xl font-semibold text-ink">
                Bước {index + 1}
              </p>
              <StepPicture
                stepNumber={index + 1}
                step={step}
                title={guide.title}
              />
              <p className="text-lg leading-relaxed text-ink">{step}</p>
              <p className="rounded-xl bg-gold/25 px-3 py-3 text-lg leading-relaxed text-ink">
                Việc cần làm: {GUIDE_ACTIONS[guide.slug]?.[index] ?? step}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-2">
        <h2 className="text-2xl font-semibold text-ink">Những chỗ hay sai</h2>
        <ul className="list-disc space-y-2 pl-5 text-lg leading-relaxed text-ink">
          {guide.mistakes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-2xl font-semibold text-ink">Giấy tờ cần chuẩn bị</h2>
        <ul className="list-disc space-y-2 pl-5 text-lg leading-relaxed text-ink-muted">
          {guide.documents.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-2xl font-semibold text-ink">Thời hạn</h2>
        <ul className="list-disc space-y-2 pl-5 text-lg leading-relaxed text-ink-muted">
          {guide.deadlines.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      {guide.relatedHref ? (
        <p className="text-lg">
          <Link
            href={guide.relatedHref.href}
            className="font-medium text-accent underline-offset-4 hover:underline"
          >
            {guide.relatedHref.label}
          </Link>
        </p>
      ) : null}

      {guide.officialLinks?.length ? (
        <section className="space-y-2">
          <h2 className="text-2xl font-semibold text-ink">Cổng chính thức</h2>
          <p className="text-lg text-ink-muted">
            Trang này không phải cổng của cơ quan nhà nước và không làm thay hồ sơ.
            Hình trên chỉ là hình minh họa, không phải màn hình thật.
          </p>
          <ul className="list-disc space-y-1 pl-5 text-lg">
            {guide.officialLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold text-ink">Video của kênh</h2>
        {videos.length ? (
          <div className="grid gap-4">
            {videos.map((video) => (
              <ChannelVideoEmbed key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <p className="text-lg text-ink-muted">
            {guide.note ??
              "Trong danh sách video mới nhất của kênh chưa có video khớp chủ đề này."}
          </p>
        )}
        {videos.length && guide.note ? (
          <p className="text-lg text-ink-muted">{guide.note}</p>
        ) : null}
      </section>

      <section className="space-y-2">
        <h2 className="text-2xl font-semibold text-ink">Căn cứ</h2>
        <ul className="list-disc space-y-1 pl-5 text-base leading-relaxed text-ink-muted">
          {guide.citations.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      <p className="rounded-2xl border border-ink/10 bg-paper p-4 text-lg leading-relaxed text-ink-muted">
        {GUIDE_DISCLAIMER_VI}
      </p>

      <p>
        <Link
          href="/goc-nguoi-di-lam"
          className="text-lg text-accent underline-offset-4 hover:underline"
        >
          Về Góc người đi làm
        </Link>
      </p>
    </article>
  );
}
