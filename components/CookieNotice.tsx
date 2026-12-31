"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export const CONSENT_KEY = "tctt-cookie-consent";
export const CONSENT_EVENT = "tctt-consent-changed";

export type ConsentChoice = "necessary" | "optional";

export function readConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(CONSENT_KEY);
  if (raw === "necessary" || raw === "optional") return raw;
  return null;
}

export function CookieNotice() {
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setChoice(readConsent());
    setReady(true);
    const open = () => setChoice(null);
    window.addEventListener("tctt-open-cookie", open);
    return () => window.removeEventListener("tctt-open-cookie", open);
  }, []);

  function save(next: ConsentChoice) {
    window.localStorage.setItem(CONSENT_KEY, next);
    window.localStorage.setItem(`${CONSENT_KEY}-at`, new Date().toISOString());
    setChoice(next);
    window.dispatchEvent(new Event(CONSENT_EVENT));
  }

  if (!ready || choice) return null;

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-title"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-gold/40 bg-ink px-4 py-4 text-white shadow-card"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-3">
        <p id="cookie-title" className="text-lg font-semibold text-gold">
          Cookie đo lường và quảng cáo
        </p>
        <p className="text-base leading-relaxed text-white/85">
          Trang chỉ bật thống kê lượt xem và mã quảng cáo nếu bạn đồng ý. Việc
          theo dõi trang để đo lường hoặc quảng cáo có thể là dữ liệu theo dõi
          hành vi. Số liệu bạn nhập vào máy tính không được gửi đi. Im lặng
          không được coi là đồng ý. Xem{" "}
          <Link href="/chinh-sach-bao-mat" className="text-gold underline">
            chính sách bảo mật
          </Link>
          .
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            className="rounded-xl bg-gold px-4 py-3 text-base font-semibold text-ink"
            onClick={() => save("optional")}
          >
            Đồng ý đo lường và quảng cáo
          </button>
          <button
            type="button"
            className="rounded-xl border border-white/40 px-4 py-3 text-base font-semibold text-white"
            onClick={() => save("necessary")}
          >
            Chỉ dùng các phần cần thiết
          </button>
        </div>
      </div>
    </div>
  );
}

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      className="text-white underline-offset-4 hover:text-gold hover:underline"
      onClick={() => window.dispatchEvent(new Event("tctt-open-cookie"))}
    >
      Tùy chọn cookie
    </button>
  );
}
