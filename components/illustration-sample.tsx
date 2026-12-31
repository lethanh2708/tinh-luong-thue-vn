import type { ReactNode } from "react";

const INK = "#181818";
const GOLD = "#F5C518";
const RED = "#C0392B";
const IVORY = "#FBF6EA";
const LINE = "#D9D0C1";
const MUTED = "#6B645A";
const COVER = "#1F6F6A";

export const SAMPLE_FS = 19;

export function SampleDefs() {
  return (
    <defs>
      <filter id="paper-shadow" x="-20%" y="-20%" width="150%" height="160%">
        <feDropShadow dx="0" dy="1.5" stdDeviation="1.2" floodColor="#181818" floodOpacity="0.1" />
        <feDropShadow dx="2" dy="6" stdDeviation="4" floodColor="#181818" floodOpacity="0.14" />
      </filter>
      <filter id="btn-shadow" x="-20%" y="-30%" width="140%" height="170%">
        <feDropShadow dx="0" dy="1.5" stdDeviation="1.1" floodColor="#181818" floodOpacity="0.16" />
      </filter>
    </defs>
  );
}

export function StepBadge({ n }: { n: number }) {
  return (
    <g>
      <circle cx="26" cy="26" r="16" fill={RED} />
      <text x="26" y="32" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="700">
        {n}
      </text>
    </g>
  );
}

export function ExamplePill({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width="72" height="28" rx="14" fill={GOLD} />
      <text
        x={x + 36}
        y={y + 20}
        textAnchor="middle"
        fill={INK}
        fontSize={SAMPLE_FS}
        fontWeight="700"
      >
        Ví dụ
      </text>
    </g>
  );
}

export function PaperSheet({
  x,
  y,
  w,
  h,
  rotate = -2,
  title,
  motto = false,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  rotate?: number;
  title: string;
  motto?: boolean;
  children?: ReactNode;
}) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return (
    <g transform={`rotate(${rotate} ${cx} ${cy})`} filter="url(#paper-shadow)">
      <rect x={x} y={y} width={w} height={h} rx="4" fill={IVORY} stroke={INK} strokeWidth="1.6" />
      <rect x={x} y={y} width={w} height="8" fill={GOLD} />
      {motto ? (
        <>
          <text x={cx} y={y + 30} textAnchor="middle" fill={INK} fontSize={SAMPLE_FS} fontWeight="700">
            CỘNG HÒA XÃ HỘI
          </text>
          <text x={cx} y={y + 52} textAnchor="middle" fill={INK} fontSize={SAMPLE_FS} fontWeight="700">
            CHỦ NGHĨA VIỆT NAM
          </text>
          <text x={cx} y={y + 74} textAnchor="middle" fill={MUTED} fontSize={SAMPLE_FS}>
            Độc lập - Tự do - Hạnh phúc
          </text>
        </>
      ) : null}
      <text
        x={cx}
        y={motto ? y + 100 : y + 36}
        textAnchor="middle"
        fill={INK}
        fontSize={SAMPLE_FS}
        fontWeight="700"
      >
        {title}
      </text>
      {children}
    </g>
  );
}

export function PhoneDevice({
  x,
  y,
  w,
  h,
  title,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="28" fill={INK} />
      <rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} rx="20" fill="#FFFCF6" />
      <text x={x + 28} y={y + 36} fill={INK} fontSize={SAMPLE_FS} fontWeight="700">
        9:41
      </text>
      <g fill={INK}>
        <rect x={x + w - 78} y={y + 26} width="3" height="8" rx="0.6" />
        <rect x={x + w - 73} y={y + 23} width="3" height="11" rx="0.6" />
        <rect x={x + w - 68} y={y + 20} width="3" height="14" rx="0.6" />
        <rect
          x={x + w - 58}
          y={y + 22}
          width="22"
          height="12"
          rx="2"
          fill="none"
          stroke={INK}
          strokeWidth="1.4"
        />
        <rect x={x + w - 55} y={y + 25} width="14" height="6" rx="1" />
        <rect x={x + w - 35} y={y + 25} width="2.5" height="6" rx="0.6" />
      </g>
      <text
        x={x + w / 2}
        y={y + 62}
        textAnchor="middle"
        fill={INK}
        fontSize={SAMPLE_FS}
        fontWeight="700"
      >
        {title}
      </text>
      {children}
    </g>
  );
}

export function PhoneButton({
  x,
  y,
  w,
  h,
  label,
  active = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  active?: boolean;
}) {
  return (
    <g filter="url(#btn-shadow)">
      <rect
        data-box="phone"
        x={x}
        y={y}
        width={w}
        height={h}
        rx="10"
        fill={active ? "#FFF4C2" : "#F4EFE4"}
        stroke={INK}
        strokeWidth="1.4"
      />
      <text
        data-box-text="phone"
        x={x + w / 2}
        y={y + h / 2 + 6}
        textAnchor="middle"
        fill={INK}
        fontSize={SAMPLE_FS}
        fontWeight="600"
      >
        {label}
      </text>
    </g>
  );
}

export function TapMark({
  cx,
  cy,
  rx,
  ry,
  labelX,
  labelY,
}: {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  labelX: number;
  labelY: number;
}) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={RED} strokeWidth="3" />
      <path
        d={`M ${labelX - 70} ${labelY - 8} L 14 ${labelY - 8} L 14 ${cy} L ${cx - rx - 6} ${cy}`}
        stroke={RED}
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
      />
      <polygon
        points={`${cx - rx - 2},${cy} ${cx - rx - 14},${cy - 7} ${cx - rx - 14},${cy + 7}`}
        fill={RED}
      />
      <text
        x={labelX}
        y={labelY}
        textAnchor="middle"
        fill={RED}
        fontSize={SAMPLE_FS}
        fontWeight="700"
      >
        Bấm vào đây
      </text>
    </g>
  );
}

export function docKind(name: string): string {
  const n = name.toLowerCase();
  if (n.includes("sổ bảo hiểm")) return "booklet";
  if (n.includes("căn cước")) return "id";
  if (n.includes("hợp đồng")) return "contract";
  if (n.includes("thẻ bảo hiểm") || n.includes("bhyt")) return "health";
  if (n.includes("hóa đơn") || n.includes("biên nhận") || n.includes("phiếu")) return "receipt";
  if (n.includes("khai sinh")) return "birth";
  if (n.includes("tin nhắn") || n.includes("email")) return "message";
  if (n.includes("ảnh")) return "photo";
  return "paper";
}

export function needsMotto(name: string): boolean {
  const n = name.toLowerCase();
  return (
    n.includes("đề nghị") ||
    n.includes("mẫu số") ||
    n.includes("đơn ") ||
    n.includes("thông báo") ||
    n.includes("tờ khai")
  );
}

export function DocumentCard({
  name,
  x,
  y,
  w,
  h,
  rotate = 0,
}: {
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rotate?: number;
}) {
  const kind = docKind(name);
  const cx = x + w / 2;
  const cy = y + h / 2;
  return (
    <g data-sheet={name} transform={`rotate(${rotate} ${cx} ${cy})`} filter="url(#paper-shadow)">
      {kind === "booklet" ? <Booklet x={x} y={y} w={w} h={h} title={name} /> : null}
      {kind === "id" ? <IdFace x={x} y={y} w={w} h={h} title={name} /> : null}
      {kind === "health" ? <HealthCard x={x} y={y} w={w} h={h} title={name} /> : null}
      {kind === "contract" ? <ContractStack x={x} y={y} w={w} h={h} title={name} /> : null}
      {kind === "receipt" ? <Receipt x={x} y={y} w={w} h={h} title={name} /> : null}
      {kind === "birth" ? <BirthPaper x={x} y={y} w={w} h={h} title={name} /> : null}
      {kind === "message" ? <NoteCard x={x} y={y} w={w} h={h} title={name} /> : null}
      {kind === "photo" ? <PhotoCard x={x} y={y} w={w} h={h} title={name} /> : null}
      {kind === "paper" ? (
        <PlainPaper x={x} y={y} w={w} h={h} title={name} motto={needsMotto(name)} />
      ) : null}
    </g>
  );
}

function Booklet({
  x,
  y,
  w,
  h,
  title,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
}) {
  return (
    <g>
      <rect x={x + 8} y={y + 6} width={w - 8} height={h - 6} rx="4" fill="#E7F3F1" stroke={INK} strokeWidth="1.4" />
      <rect x={x} y={y} width={w - 10} height={h} rx="5" fill={COVER} stroke={INK} strokeWidth="1.6" />
      <rect x={x} y={y} width="14" height={h} rx="3" fill="#185E5A" />
      <path
        d={`M ${x + w / 2 - 16} ${y + 14} h32 v16 c0 10-16 16-16 16s-16-6-16-16z`}
        fill={GOLD}
        stroke={INK}
        strokeWidth="1.6"
      />
      <text data-sheet-name={title} x={x + (w - 10) / 2} y={y + h - 16} textAnchor="middle" fill="#fff" fontSize={SAMPLE_FS} fontWeight="700">
        {title}
      </text>
    </g>
  );
}

function IdFace({
  x,
  y,
  w,
  h,
  title,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill="#F4F7FB" stroke={INK} strokeWidth="1.6" />
      <rect x={x + 12} y={y + 16} width="46" height="56" rx="4" fill="#D9E2EC" stroke={INK} strokeWidth="1.4" />
      <circle cx={x + 35} cy={y + 36} r="10" fill="#FBF6EA" stroke={INK} strokeWidth="1.4" />
      <path d={`M ${x + 20} ${y + 64} c4-10 26-10 30 0`} fill="#FBF6EA" stroke={INK} strokeWidth="1.4" />
      <rect x={x + w - 42} y={y + 18} width="26" height="20" rx="3" fill={GOLD} stroke={INK} strokeWidth="1.4" />
      <text data-sheet-name={title} x={x + 68} y={y + 36} fill={INK} fontSize={SAMPLE_FS} fontWeight="700">
        {title}
      </text>
      <line x1={x + 68} y1={y + 52} x2={x + w - 16} y2={y + 52} stroke={LINE} strokeWidth="2" />
      <line x1={x + 68} y1={y + 68} x2={x + w - 40} y2={y + 68} stroke={LINE} strokeWidth="2" />
    </g>
  );
}

function HealthCard({
  x,
  y,
  w,
  h,
  title,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill="#F3FAF4" stroke={INK} strokeWidth="1.6" />
      <rect x={x + 12} y={y + 18} width="28" height="28" rx="4" fill={GOLD} stroke={INK} strokeWidth="1.4" />
      <path d={`M ${x + 26} ${y + 24} v16 M ${x + 18} ${y + 32} h16`} stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <text data-sheet-name={title} x={x + 50} y={y + 38} fill={INK} fontSize={SAMPLE_FS} fontWeight="700">
        {title}
      </text>
      <line x1={x + 16} y1={y + 62} x2={x + w - 16} y2={y + 62} stroke={LINE} strokeWidth="2" />
    </g>
  );
}

function ContractStack({
  x,
  y,
  w,
  h,
  title,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
}) {
  return (
    <g>
      <rect x={x + 10} y={y + 8} width={w - 10} height={h - 8} rx="3" fill="#F7F1E4" stroke={INK} strokeWidth="1.3" />
      <rect x={x + 5} y={y + 4} width={w - 10} height={h - 8} rx="3" fill="#FBF6EA" stroke={INK} strokeWidth="1.3" />
      <rect x={x} y={y} width={w - 10} height={h - 8} rx="3" fill={IVORY} stroke={INK} strokeWidth="1.6" />
      <circle cx={x + 16} cy={y + 16} r="4" fill="#C8C2B6" stroke={INK} strokeWidth="1.2" />
      <circle cx={x + 16} cy={y + 30} r="4" fill="#C8C2B6" stroke={INK} strokeWidth="1.2" />
      <text data-sheet-name={title} x={x + 28} y={y + 28} fill={INK} fontSize={SAMPLE_FS} fontWeight="700">
        {title}
      </text>
      <line x1={x + 28} y1={y + 46} x2={x + w - 28} y2={y + 46} stroke={LINE} strokeWidth="2" />
      <line x1={x + 28} y1={y + 60} x2={x + w - 40} y2={y + 60} stroke={LINE} strokeWidth="2" />
    </g>
  );
}

function Receipt({
  x,
  y,
  w,
  h,
  title,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
}) {
  const bottom = y + h;
  const teeth = Math.max(6, Math.round(w / 16));
  const step = w / teeth;
  let edge = `M ${x} ${y} H ${x + w} V ${bottom - 8}`;
  for (let i = 0; i < teeth; i += 1) {
    edge += ` l ${-step / 2} 8 l ${-step / 2} -8`;
  }
  edge += " Z";
  return (
    <g>
      <path d={edge} fill={IVORY} stroke={INK} strokeWidth="1.6" />
      <text data-sheet-name={title} x={x + 14} y={y + 28} fill={INK} fontSize={SAMPLE_FS} fontWeight="700">
        {title}
      </text>
      <line x1={x + 14} y1={y + 44} x2={x + w - 14} y2={y + 44} stroke={LINE} strokeWidth="2" />
      <line x1={x + 14} y1={y + 58} x2={x + w - 28} y2={y + 58} stroke={LINE} strokeWidth="2" />
    </g>
  );
}

function BirthPaper({
  x,
  y,
  w,
  h,
  title,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="4" fill={IVORY} stroke={INK} strokeWidth="1.6" />
      <circle cx={x + 28} cy={y + 28} r="12" fill={GOLD} stroke={INK} strokeWidth="1.4" />
      <text data-sheet-name={title} x={x + 48} y={y + 34} fill={INK} fontSize={SAMPLE_FS} fontWeight="700">
        {title}
      </text>
      <line x1={x + 16} y1={y + 56} x2={x + w - 16} y2={y + 56} stroke={LINE} strokeWidth="2" />
      <line x1={x + 16} y1={y + 70} x2={x + w - 36} y2={y + 70} stroke={LINE} strokeWidth="2" />
    </g>
  );
}

function NoteCard({
  x,
  y,
  w,
  h,
  title,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="12" fill="#FFF8E8" stroke={INK} strokeWidth="1.6" />
      <text data-sheet-name={title} x={x + 16} y={y + 32} fill={INK} fontSize={SAMPLE_FS} fontWeight="700">
        {title}
      </text>
      <line x1={x + 16} y1={y + 50} x2={x + w - 16} y2={y + 50} stroke={LINE} strokeWidth="2" />
    </g>
  );
}

function PhotoCard({
  x,
  y,
  w,
  h,
  title,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="4" fill="#fff" stroke={INK} strokeWidth="1.6" />
      <rect x={x + 10} y={y + 8} width={w - 20} height={h - 42} rx="3" fill="#E7EEF5" stroke={INK} strokeWidth="1.3" />
      <text data-sheet-name={title} x={x + w / 2} y={y + h - 12} textAnchor="middle" fill={INK} fontSize={SAMPLE_FS} fontWeight="700">
        {title}
      </text>
    </g>
  );
}

function PlainPaper({
  x,
  y,
  w,
  h,
  title,
  motto,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  motto: boolean;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="4" fill={IVORY} stroke={INK} strokeWidth="1.6" />
      <rect x={x} y={y} width={w} height="7" fill={GOLD} />
      {motto ? (
        <text x={x + w / 2} y={y + 28} textAnchor="middle" fill={MUTED} fontSize={SAMPLE_FS} fontWeight="700">
          Độc lập - Tự do - Hạnh phúc
        </text>
      ) : null}
      <text
        data-sheet-name={title}
        x={x + w / 2}
        y={motto ? y + 50 : y + 34}
        textAnchor="middle"
        fill={INK}
        fontSize={SAMPLE_FS}
        fontWeight="700"
      >
        {title}
      </text>
      <line x1={x + 16} y1={y + h - 28} x2={x + w - 16} y2={y + h - 28} stroke={LINE} strokeWidth="2" />
      <line x1={x + 16} y1={y + h - 14} x2={x + w - 40} y2={y + h - 14} stroke={LINE} strokeWidth="2" />
    </g>
  );
}
