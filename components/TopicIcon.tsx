const INK = "#181818";
const GOLD = "#F5C518";
const RED = "#C62828";

export function TopicIcon({ name }: { name: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-12 w-12"
      aria-hidden="true"
      fill="none"
      stroke={INK}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <IconPaths name={name} />
    </svg>
  );
}

function IconPaths({ name }: { name: string }) {
  switch (name) {
    case "dang-ky-nguoi-phu-thuoc":
      return (
        <>
          <circle cx="18" cy="16" r="5" fill={GOLD} />
          <circle cx="31" cy="18" r="4" fill={GOLD} />
          <path d="M8 36c1.5-7 5-10 10-10s8.5 3 10 10" />
          <path d="M28 36c1-5 3.5-7.5 7-7.5 3.2 0 5.6 2.2 6.5 7.5" />
        </>
      );
    case "quyet-toan-thue-tncn":
      return (
        <>
          <rect x="12" y="8" width="24" height="32" rx="3" fill={GOLD} />
          <path d="M18 18h12M18 24h12M18 30h8" />
        </>
      );
    case "xem-qua-trinh-dong-bhxh":
      return (
        <>
          <rect x="10" y="10" width="28" height="28" rx="3" fill={GOLD} />
          <path d="M16 18h16M16 24h16M16 30h10" />
          <circle cx="33" cy="33" r="6" fill="#fff" />
          <path d="M33 30v3.5l2.5 1.5" />
        </>
      );
    case "rut-bhxh-mot-lan":
      return (
        <>
          <rect x="9" y="14" width="22" height="24" rx="3" fill={GOLD} />
          <path d="M15 22h10M15 28h7" />
          <path d="M28 24h11" stroke={RED} />
          <path d="M35 20l5 4-5 4" stroke={RED} />
        </>
      );
    case "tro-cap-that-nghiep":
      return (
        <>
          <rect x="8" y="16" width="32" height="20" rx="3" fill={GOLD} />
          <path d="M18 16v-3h12v3" />
          <path d="M8 24h32" />
        </>
      );
    case "quyen-loi-bhyt":
      return (
        <>
          <rect x="10" y="10" width="28" height="28" rx="6" fill={GOLD} />
          <path d="M24 17v14M17 24h14" stroke={RED} />
        </>
      );
    case "thu-viec":
      return (
        <>
          <rect x="12" y="8" width="24" height="32" rx="3" fill={GOLD} />
          <path d="M18 18h12M18 24h12M18 30h6" />
          <path d="M28 32l3 3 6-7" stroke={RED} />
        </>
      );
    case "phep-nam":
      return (
        <>
          <rect x="9" y="12" width="30" height="26" rx="3" fill={GOLD} />
          <path d="M9 20h30M17 8v8M31 8v8" />
          <path d="M16 28h6v6h-6z" fill="#fff" />
        </>
      );
    case "tang-ca":
      return (
        <>
          <circle cx="24" cy="26" r="13" fill={GOLD} />
          <path d="M24 18v8l6 3" />
          <path d="M18 10h12" />
        </>
      );
    case "cong-ty-cham-tra-luong":
      return (
        <>
          <rect x="8" y="14" width="32" height="22" rx="3" fill={GOLD} />
          <circle cx="24" cy="25" r="5" />
          <path d="M34 12v8" stroke={RED} />
          <path d="M31 16h6" stroke={RED} />
        </>
      );
    case "thuong-tet-thang-13":
      return (
        <>
          <rect x="10" y="20" width="28" height="18" rx="2" fill={GOLD} />
          <path d="M10 26h28M24 20v18" />
          <path d="M18 20c0-5 6-5 6 0M30 20c0-5-6-5-6 0" />
        </>
      );
    case "nghi-viec-dung-luat":
      return (
        <>
          <path d="M14 38V12h16v26" fill={GOLD} />
          <path d="M14 38h22" />
          <circle cx="26" cy="25" r="1.4" fill={INK} />
          <path d="M32 18h8M36 14l4 4-4 4" stroke={RED} />
        </>
      );
    case "sa-thai-ep-nghi-trai-luat":
      return (
        <>
          <path d="M24 8v28" />
          <path d="M12 16h24" />
          <path d="M12 16l-5 10h10z" fill={GOLD} />
          <path d="M36 16l-5 10h10z" fill={GOLD} />
          <path d="M16 38h16" />
        </>
      );
    case "tai-nan-lao-dong":
      return (
        <>
          <path d="M10 30c0-10 6-16 14-16s14 6 14 16" fill={GOLD} />
          <path d="M8 30h32" />
          <path d="M24 18v-4" stroke={RED} />
        </>
      );
    case "doi-can-cuoc-het-han":
      return (
        <>
          <rect x="7" y="14" width="34" height="22" rx="3" fill={GOLD} />
          <circle cx="17" cy="25" r="4" />
          <path d="M25 22h11M25 28h8" />
        </>
      );
    case "tra-no-xau-cic":
      return (
        <>
          <circle cx="21" cy="21" r="10" fill={GOLD} />
          <path d="M29 29l9 9" />
          <path d="M17 21h8" />
        </>
      );
    case "doi-lai-coc-thue-tro":
      return (
        <>
          <path d="M8 22L24 10l16 12" />
          <path d="M12 20v18h24V20" fill={GOLD} />
          <path d="M21 38V28h6v10" />
        </>
      );
    case "lich":
      return (
        <>
          <rect x="9" y="12" width="30" height="26" rx="3" fill={GOLD} />
          <path d="M9 20h30M17 8v8M31 8v8" />
          <path d="M16 27h4M24 27h4M32 27h4M16 33h4M24 33h4" />
        </>
      );
    default:
      return <rect x="12" y="12" width="24" height="24" rx="4" fill={GOLD} />;
  }
}
