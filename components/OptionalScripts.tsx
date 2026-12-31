"use client";

import { Analytics } from "@vercel/analytics/next";
import { useEffect, useState } from "react";
import {
  CONSENT_EVENT,
  readConsent,
  type ConsentChoice,
} from "@/components/CookieNotice";

export function OptionalScripts() {
  const [choice, setChoice] = useState<ConsentChoice | null>(null);

  useEffect(() => {
    const sync = () => setChoice(readConsent());
    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, []);

  useEffect(() => {
    if (choice !== "optional") return;
    if (document.querySelector("script[data-adsense]")) return;
    const script = document.createElement("script");
    script.dataset.adsense = "true";
    script.async = true;
    script.src =
      "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9768397948479783";
    script.crossOrigin = "anonymous";
    document.head.appendChild(script);
  }, [choice]);

  if (choice !== "optional") return null;
  return <Analytics />;
}
