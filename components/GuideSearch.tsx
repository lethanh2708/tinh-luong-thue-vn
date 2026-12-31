"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SEARCH_SUGGESTIONS, searchGuides } from "@/lib/guide-search";

export function GuideSearch({ id }: { id: string }) {
  const [query, setQuery] = useState("");
  const hits = useMemo(() => searchGuides(query), [query]);
  const searched = query.trim().length > 0;

  return (
    <section className="space-y-3" aria-labelledby={`${id}-label`}>
      <label id={`${id}-label`} htmlFor={id} className="block text-xl font-semibold text-ink">
        Tìm việc bạn cần làm
      </label>
      <input
        id={id}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Ví dụ: rut bhxh, cham luong, tien coc"
        autoComplete="off"
        className="w-full rounded-2xl border-2 border-ink bg-paper px-4 py-4 text-xl text-ink outline-none ring-gold focus:ring-4"
      />
      <p className="text-lg text-ink-muted">
        Gõ có dấu hoặc không dấu đều được. Ô tìm chỉ chạy trên máy bạn.
      </p>
      {searched ? (
        hits.length ? (
          <ul className="grid gap-3">
            {hits.map(({ guide }) => (
              <li key={guide.slug}>
                <Link
                  href={`/goc-nguoi-di-lam/${guide.slug}`}
                  className="block rounded-2xl border-2 border-ink bg-gold px-4 py-4 text-xl font-semibold text-ink"
                >
                  {guide.title}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="space-y-3 rounded-2xl border-2 border-ink/20 bg-paper p-4">
            <p className="text-lg text-ink">
              Chưa thấy bài khớp. Bạn thử một trong các chữ sau:
            </p>
            <div className="flex flex-wrap gap-2">
              {SEARCH_SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  className="rounded-xl border-2 border-ink bg-cream px-3 py-3 text-lg font-medium text-ink"
                  onClick={() => setQuery(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )
      ) : null}
    </section>
  );
}
