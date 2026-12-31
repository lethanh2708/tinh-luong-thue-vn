type PictureKind = "phone" | "papers" | "office" | "compare" | "calendar";

const KIND_BY_HINT: { test: RegExp; kind: PictureKind }[] = [
  { test: /hạn|ngày|tháng|trước ngày/i, kind: "calendar" },
  { test: /giấy|hồ sơ|chứng từ|hóa đơn|hợp đồng|phiếu/i, kind: "papers" },
  { test: /nộp|cơ quan|quầy|trung tâm|ủy ban|công an/i, kind: "office" },
  { test: /đối chiếu|so với|xem mình|đọc/i, kind: "compare" },
];

export function pictureKindFor(step: string): PictureKind {
  for (const row of KIND_BY_HINT) {
    if (row.test.test(step)) return row.kind;
  }
  return "phone";
}

export function StepPicture({
  stepNumber,
  step,
  title,
}: {
  stepNumber: number;
  step: string;
  title: string;
}) {
  const kind = pictureKindFor(step);
  const label = `Hình minh họa bước ${stepNumber}: ${title}`;

  return (
    <figure className="overflow-hidden rounded-2xl border-2 border-ink/15 bg-cream">
      <svg
        viewBox="0 0 320 200"
        role="img"
        aria-label={label}
        className="h-auto w-full"
      >
        <rect width="320" height="200" fill="#FFF8E8" />
        {kind === "phone" ? <PhoneArt n={stepNumber} /> : null}
        {kind === "papers" ? <PapersArt n={stepNumber} /> : null}
        {kind === "office" ? <OfficeArt n={stepNumber} /> : null}
        {kind === "compare" ? <CompareArt n={stepNumber} /> : null}
        {kind === "calendar" ? <CalendarArt n={stepNumber} /> : null}
      </svg>
      <figcaption className="border-t border-ink/10 px-3 py-2 text-base font-medium text-ink">
        Hình minh họa
      </figcaption>
    </figure>
  );
}

function Badge({ n }: { n: number }) {
  return (
    <g>
      <circle cx="292" cy="28" r="18" fill="#C0392B" />
      <text
        x="292"
        y="34"
        textAnchor="middle"
        fill="#fff"
        fontSize="18"
        fontWeight="700"
      >
        {n}
      </text>
    </g>
  );
}

function PhoneArt({ n }: { n: number }) {
  return (
    <g>
      <rect x="108" y="16" width="104" height="168" rx="14" fill="#181818" />
      <rect x="116" y="28" width="88" height="140" rx="6" fill="#fff" />
      <rect x="126" y="44" width="68" height="10" rx="3" fill="#E6E0D4" />
      <rect x="126" y="64" width="68" height="28" rx="6" fill="#F5C518" />
      <rect x="126" y="102" width="68" height="10" rx="3" fill="#E6E0D4" />
      <rect x="126" y="122" width="48" height="10" rx="3" fill="#E6E0D4" />
      <Badge n={n} />
    </g>
  );
}

function PapersArt({ n }: { n: number }) {
  return (
    <g>
      <rect x="48" y="28" width="150" height="144" rx="8" fill="#fff" stroke="#181818" strokeWidth="2" />
      <rect x="68" y="52" width="18" height="18" rx="3" fill="#F5C518" stroke="#181818" />
      <rect x="96" y="56" width="80" height="10" rx="3" fill="#E6E0D4" />
      <rect x="68" y="86" width="18" height="18" rx="3" fill="#F5C518" stroke="#181818" />
      <rect x="96" y="90" width="80" height="10" rx="3" fill="#E6E0D4" />
      <rect x="68" y="120" width="18" height="18" rx="3" fill="#fff" stroke="#181818" />
      <rect x="96" y="124" width="64" height="10" rx="3" fill="#E6E0D4" />
      <Badge n={n} />
    </g>
  );
}

function OfficeArt({ n }: { n: number }) {
  return (
    <g>
      <rect x="36" y="118" width="248" height="18" rx="4" fill="#181818" />
      <rect x="70" y="48" width="70" height="70" rx="6" fill="#fff" stroke="#181818" strokeWidth="2" />
      <rect x="160" y="62" width="86" height="56" rx="6" fill="#F5C518" stroke="#181818" strokeWidth="2" />
      <text x="203" y="96" textAnchor="middle" fill="#181818" fontSize="14" fontWeight="700">
        Nộp hồ sơ
      </text>
      <Badge n={n} />
    </g>
  );
}

function CompareArt({ n }: { n: number }) {
  return (
    <g>
      <rect x="28" y="36" width="110" height="128" rx="8" fill="#fff" stroke="#181818" strokeWidth="2" />
      <rect x="182" y="36" width="110" height="128" rx="8" fill="#fff" stroke="#181818" strokeWidth="2" />
      <path d="M146 100 H174" stroke="#C0392B" strokeWidth="4" />
      <path d="M166 90 L178 100 L166 110" fill="none" stroke="#C0392B" strokeWidth="4" />
      <rect x="44" y="58" width="78" height="10" rx="3" fill="#E6E0D4" />
      <rect x="44" y="80" width="60" height="10" rx="3" fill="#F5C518" />
      <rect x="198" y="58" width="78" height="10" rx="3" fill="#E6E0D4" />
      <rect x="198" y="80" width="60" height="10" rx="3" fill="#F5C518" />
      <Badge n={n} />
    </g>
  );
}

function CalendarArt({ n }: { n: number }) {
  return (
    <g>
      <rect x="78" y="32" width="164" height="140" rx="10" fill="#fff" stroke="#181818" strokeWidth="2" />
      <rect x="78" y="32" width="164" height="32" rx="10" fill="#C0392B" />
      <rect x="100" y="84" width="28" height="24" rx="4" fill="#E6E0D4" />
      <rect x="140" y="84" width="28" height="24" rx="4" fill="#F5C518" />
      <rect x="180" y="84" width="28" height="24" rx="4" fill="#E6E0D4" />
      <rect x="100" y="120" width="28" height="24" rx="4" fill="#E6E0D4" />
      <rect x="140" y="120" width="28" height="24" rx="4" fill="#E6E0D4" />
      <Badge n={n} />
    </g>
  );
}
