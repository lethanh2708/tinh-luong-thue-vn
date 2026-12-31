import type { Metadata } from "next";
import Link from "next/link";
import { CHANNEL } from "@/lib/channel";
import { GUIDE_DISCLAIMER_VI } from "@/lib/legal";
import { canonical } from "@/lib/seo";
import { CALENDAR_UPDATED_ON, WORKER_CALENDAR } from "@/lib/worker-calendar";

export const metadata: Metadata = {
  title: "Lịch việc cần làm cả năm",
  description: `Lịch theo tháng các hạn thuế, bảo hiểm và việc người đi làm nên nhớ. Thông tin chung của ${CHANNEL.name}.`,
  ...canonical("/lich-viec-can-lam"),
};

export default function WorkerCalendarPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">
          Lịch việc cần làm cả năm
        </h1>
        <p className="text-lg leading-relaxed text-ink-muted">
          Mỗi tháng ghi những việc có căn cứ về thời hạn hoặc thời điểm áp dụng.
          Việc không có ngày luật định thì được ghi chung, không bịa một hạn.
          Cập nhật ngày {CALENDAR_UPDATED_ON}.
        </p>
      </header>

      <div className="space-y-6">
        {WORKER_CALENDAR.map((month) => (
          <section
            key={month.month}
            className="rounded-2xl border border-ink/10 bg-paper p-5 shadow-card"
          >
            <h2 className="text-2xl font-semibold text-ink">{month.name}</h2>
            <ul className="mt-4 space-y-4">
              {month.items.map((item) => (
                <li key={item.title} className="border-t border-ink/10 pt-4 first:border-0 first:pt-0">
                  <p className="text-sm font-semibold uppercase tracking-wide text-label-red">
                    {item.when}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    Căn cứ: {item.citation}
                  </p>
                  <Link
                    href={item.href}
                    className="mt-2 inline-block text-base font-medium text-accent underline-offset-4 hover:underline"
                  >
                    {item.linkLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="text-base leading-relaxed text-ink-muted">{GUIDE_DISCLAIMER_VI}</p>
    </div>
  );
}
