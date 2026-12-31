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
      className="fixed inset-x-0 bottom-0 z-50 border-t border-gold/40 bg-ink px-3 py-2 text-white shadow-card sm:px-4 sm:py-4"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-2 sm:gap-3">
        <p id="cookie-title" className="text-base font-semibold text-gold sm:text-lg">
          Cookie đo lường và quảng cáo
        </p>
        <p className="text-sm leading-snug text-white/85 sm:text-base sm:leading-relaxed">
          Thống kê và quảng cáo chỉ bật khi bạn đồng ý. Số liệu máy tính không
          gửi đi. Im lặng không phải là đồng ý.{" "}
          <Link href="/chinh-sach-bao-mat" className="text-gold underline">
            Chính sách bảo mật
          </Link>
        </p>
        <div className="flex flex-row gap-2">
          <button
            type="button"
            className="min-h-11 flex-1 rounded-xl bg-gold px-3 py-2 text-sm font-semibold text-ink sm:px-4 sm:py-3 sm:text-base"
            onClick={() => save("optional")}
          >
            Đồng ý
          </button>
          <button
            type="button"
            className="min-h-11 flex-1 rounded-xl border border-white/40 px-3 py-2 text-sm font-semibold text-white sm:px-4 sm:py-3 sm:text-base"
            onClick={() => save("necessary")}
          >
            Chỉ phần cần thiết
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
      className="inline-flex min-h-11 items-center text-gold underline underline-offset-4 hover:text-white"
      onClick={() => window.dispatchEvent(new Event("tctt-open-cookie"))}
    >
      Tùy chọn cookie
    </button>
  );
}
