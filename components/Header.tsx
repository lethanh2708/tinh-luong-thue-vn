"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CHANNEL } from "@/lib/channel";

const links = [
  { href: "/tinh-luong", label: "Tính lương" },
  { href: "/goc-nguoi-di-lam", label: "Góc người đi làm" },
  { href: "/lich-viec-can-lam", label: "Lịch cả năm" },
  { href: "/thue-ho-kinh-doanh", label: "Thuế hộ kinh doanh" },
  { href: "/video", label: "Video" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-gold/30 bg-ink text-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex min-h-11 min-w-0 items-center gap-3">
          <Image
            src="/logo.png"
            alt={`Logo ${CHANNEL.name}`}
            width={52}
            height={52}
            className="h-12 w-12 shrink-0 rounded-full"
            priority
          />
          <span className="truncate text-lg font-semibold tracking-tight text-gold sm:text-xl">
            {CHANNEL.name}
          </span>
        </Link>
        <button
          type="button"
          className="inline-flex min-h-11 items-center rounded-lg border border-gold/40 px-3 py-2 text-sm font-medium text-gold lg:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Đóng" : "Menu"}
        </button>
        <nav className="hidden items-center gap-x-3 text-base text-white/90 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="inline-flex min-h-11 items-center underline-offset-4 hover:text-gold hover:underline"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      {open ? (
        <nav
          id="site-nav"
          className="border-t border-white/10 px-4 py-3 lg:hidden"
        >
          <ul className="mx-auto flex max-w-5xl flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="flex min-h-11 items-center rounded-lg px-2 py-3 text-lg text-white hover:bg-white/5 hover:text-gold"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
