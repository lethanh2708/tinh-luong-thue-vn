import Image from "next/image";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/CookieNotice";
import { FollowButtons } from "@/components/FollowButtons";
import { CHANNEL } from "@/lib/channel";
import { DISCLAIMER_VI } from "@/lib/tax-2026";

const footerLinks = [
  { href: "/goc-nguoi-di-lam", label: "Góc người đi làm" },
  { href: "/lich-viec-can-lam", label: "Lịch cả năm" },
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
        <p className="text-sm leading-relaxed text-white/75">
          Trang thông tin của kênh {CHANNEL.name}. Đây không phải trang của cơ
          quan nhà nước, không cấp giấy tờ và không làm hồ sơ thay bạn. Liên hệ:{" "}
          <a
            href={CHANNEL.facebook}
            className="inline-flex min-h-11 items-center text-gold underline underline-offset-4 hover:text-white"
            target="_blank"
            rel="noopener noreferrer"
          >
            facebook.com/taichinhthucte
          </a>
          .
        </p>
        <FollowButtons compact />
        <nav className="flex flex-wrap gap-x-4 gap-y-1 text-base">
          {footerLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="inline-flex min-h-11 items-center text-gold underline underline-offset-4 hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <CookieSettingsButton />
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
