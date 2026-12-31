import { FOLLOW_LINKS } from "@/lib/channel";

const styles: Record<(typeof FOLLOW_LINKS)[number]["id"], string> = {
  youtube: "bg-label-red text-white hover:opacity-90",
  facebook: "bg-[#0D65D9] text-white hover:opacity-90",
  tiktok: "border border-gold bg-ink text-gold hover:opacity-90",
};

export function FollowButtons({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div className={`flex flex-wrap gap-3 ${compact ? "" : "justify-start"}`}>
      {FOLLOW_LINKS.map((link) => (
        <a
          key={link.id}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex min-h-12 items-center justify-center rounded-full px-5 text-base font-semibold ${styles[link.id]}`}
        >
          Theo dõi {link.label}
        </a>
      ))}
    </div>
  );
}
