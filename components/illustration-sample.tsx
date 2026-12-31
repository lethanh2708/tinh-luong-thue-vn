import type { ReactNode } from "react";

const INK = "#181818";
const GOLD = "#F5C518";
const RED = "#C0392B";
const IVORY = "#FBF6EA";
const LINE = "#D9D0C1";
const MUTED = "#6B645A";

export const SAMPLE_FS = 19;

export function SampleDefs() {
  return (
    <defs>
      <filter id="paper-shadow" x="-20%" y="-20%" width="150%" height="160%">
        <feDropShadow dx="0" dy="1.5" stdDeviation="1.2" floodColor="#181818" floodOpacity="0.10" />
        <feDropShadow dx="2" dy="6" stdDeviation="4" floodColor="#181818" floodOpacity="0.14" />
      </filter>
      <filter id="btn-shadow" x="-20%" y="-30%" width="140%" height="170%">
        <feDropShadow dx="0" dy="1.5" stdDeviation="1.1" floodColor="#181818" floodOpacity="0.16" />
      </filter>
    </defs>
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
      {[0, 1, 2].map((i) => (
        <line
          key={i}
          x1={x + 18}
          y1={(motto ? y + 148 : y + 52) + i * 14}
          x2={x + w - 18}
          y2={(motto ? y + 148 : y + 52) + i * 14}
          stroke={LINE}
          strokeWidth="1.4"
        />
      ))}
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
      <rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} rx="20" fill="#FFFcf6" />
      <text x={x + 28} y={y + 36} fill={INK} fontSize={SAMPLE_FS} fontWeight="700">
        9:41
      </text>
      <g fill={INK}>
        <rect x={x + w - 78} y={y + 26} width="3" height="8" rx="0.6" />
        <rect x={x + w - 73} y={y + 23} width="3" height="11" rx="0.6" />
        <rect x={x + w - 68} y={y + 20} width="3" height="14" rx="0.6" />
        <rect x={x + w - 58} y={y + 22} width="22" height="12" rx="2" fill="none" stroke={INK} strokeWidth="1.4" />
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
        x={x}
        y={y}
        width={w}
        height={h}
        rx="10"
        fill={active ? "#FFF4C2" : "#F4EFE4"}
        stroke={INK}
        strokeWidth="1.4"
      />
      {wrapLabel(label).map((line, i, arr) => (
        <text
          key={line}
          x={x + w / 2}
          y={y + (arr.length === 1 ? h / 2 + 6 : 22 + i * 20)}
          textAnchor="middle"
          fill={INK}
          fontSize={SAMPLE_FS}
          fontWeight="600"
        >
          {line}
        </text>
      ))}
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
        d={`M ${labelX} ${labelY - 8} L ${cx + rx + 16} ${cy}`}
        stroke={RED}
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
      />
      <polygon
        points={`${cx + rx + 4},${cy} ${cx + rx + 16},${cy - 7} ${cx + rx + 16},${cy + 7}`}
        fill={RED}
      />
      <text x={labelX} y={labelY} fill={RED} fontSize={SAMPLE_FS} fontWeight="700">
        Bấm vào đây
      </text>
    </g>
  );
}

function wrapLabel(text: string): string[] {
  if (text.length <= 22) return [text];
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > 22 && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 2);
}

export function ExampleStamp({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`rotate(-8 ${x} ${y})`}>
      <rect x={x - 34} y={y - 16} width="68" height="28" rx="4" fill="none" stroke={RED} strokeWidth="2" />
      <text x={x} y={y + 5} textAnchor="middle" fill={RED} fontSize={SAMPLE_FS} fontWeight="700">
        Ví dụ
      </text>
    </g>
  );
}
