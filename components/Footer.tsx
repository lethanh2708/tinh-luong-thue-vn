import Image from "next/image";
import Link from "next/link";
import { FollowButtons } from "@/components/FollowButtons";
import { CHANNEL } from "@/lib/channel";
import { DISCLAIMER_VI } from "@/lib/tax-2026";

const footerLinks = [
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/video", label: "Video" },
  { href: "/huong-dan", label: "Hướng dẫn" },
  { href: "/lien-he", label: "Liên hệ" },
  { href: "/chinh-sach-bao-mat", label: "Chính sách bảo mật" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-gold/20 bg-ink text-white/80">
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-10">
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt=""
            width={48}
            height={48}
            className="h-12 w-12 rounded-full"
          />
          <div>
            <p className="text-lg font-semibold text-gold">{CHANNEL.name}</p>
            <p className="text-sm text-white/70">{CHANNEL.tagline}</p>
          </div>
        </div>
        <FollowButtons compact />
        <nav className="flex flex-wrap gap-x-4 gap-y-2 text-base">
          {footerLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-white underline-offset-4 hover:text-gold hover:underline"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div>
          <p className="font-medium text-white">Miễn trừ trách nhiệm</p>
          <p className="mt-2 text-sm leading-relaxed">{DISCLAIMER_VI}</p>
        </div>
        <p className="text-sm text-white/60">
          © {new Date().getFullYear()} {CHANNEL.name}. Công cụ miễn phí, tính
          trên trình duyệt của bạn.
        </p>
      </div>
    </footer>
  );
}
