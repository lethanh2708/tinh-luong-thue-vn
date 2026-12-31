import {
  DocumentCard,
  ExamplePill,
  PaperSheet,
  PhoneButton,
  PhoneDevice,
  SAMPLE_FS,
  SampleDefs,
  StepBadge,
  TapMark,
  needsMotto,
} from "@/components/illustration-sample";
import { STEP_SCENES, type SceneDraw } from "@/lib/step-scenes";

const CREAM = "#FFF8E8";
const INK = "#181818";
const MUTED = "#6B645A";
const GOLD = "#F5C518";
const RED = "#C0392B";

/** viewBox 400 rộng; trên máy 390px hình còn ~358px nên 19px SVG ≈ 17px thật. */
const VB_W = 400;
const VB_H = 420;

export function StepPicture({
  slug,
  stepNumber,
}: {
  slug: string;
  stepNumber: number;
}) {
  const scene = STEP_SCENES[slug]?.[stepNumber - 1];
  if (!scene) return null;

  return (
    <figure className="mx-auto w-full max-w-[640px] overflow-hidden rounded-2xl border-2 border-ink/20 bg-cream">
      <svg
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        role="img"
        aria-label={scene.alt}
        className="h-auto w-full"
      >
        <rect width={VB_W} height={VB_H} fill={CREAM} />
        <Scene draw={scene.draw} n={stepNumber} />
      </svg>
      <figcaption className="border-t border-ink/10 px-3 py-2">
        <p className="text-base font-semibold text-ink">Hình minh họa</p>
      </figcaption>
    </figure>
  );
}

function Scene({ draw, n }: { draw: SceneDraw; n: number }) {
  if (draw.kind === "phone") return <PhoneScene draw={draw} n={n} />;
  if (draw.kind === "form") return <FormScene draw={draw} n={n} />;
  if (draw.kind === "docs") return <DocsScene draw={draw} n={n} />;
  if (draw.kind === "office") return <OfficeScene draw={draw} n={n} />;
  if (draw.kind === "calendar") return <CalendarScene draw={draw} n={n} />;
  if (draw.kind === "compare") return <CompareScene draw={draw} n={n} />;
  if (draw.kind === "message") return <MessageScene draw={draw} n={n} />;
  if (draw.kind === "warn") return <WarnScene draw={draw} n={n} />;
  if (draw.kind === "calc") return <CalcScene draw={draw} n={n} />;
  if (draw.kind === "notebook") return <NotebookScene draw={draw} n={n} />;
  if (draw.kind === "idcard") return <IdScene draw={draw} n={n} />;
  if (draw.kind === "photo") return <PhotoScene draw={draw} n={n} />;
  return <PayslipScene draw={draw} n={n} />;
}

function PhoneScene({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "phone" }>;
  n: number;
}) {
  const phoneX = 16;
  const phoneY = 46;
  const phoneW = 376;
  const btnX = 32;
  const btnW = 344;
  const btnH = 56;
  const firstY = 128;
  const gap = 64;
  const tapCy = firstY + draw.tap * gap + btnH / 2;
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <SampleDefs />
      <PhoneDevice x={phoneX} y={phoneY} w={phoneW} h={292} title={draw.screen}>
        {draw.rows.map((row, i) => (
          <PhoneButton
            key={row}
            x={btnX}
            y={firstY + i * gap}
            w={btnW}
            h={btnH}
            label={row}
            active={i === draw.tap}
          />
        ))}
      </PhoneDevice>
      <TapMark
        cx={btnX + btnW / 2}
        cy={tapCy}
        rx={btnW / 2 + 10}
        ry={btnH / 2 + 10}
        labelX={210}
        labelY={368}
      />
      <StepBadge n={n} />
    </g>
  );
}

function FormScene({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "form" }>;
  n: number;
}) {
  const motto = needsMotto(draw.title);
  const top = motto ? 176 : 112;
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <SampleDefs />
      <PaperSheet x={48} y={48} w={320} h={308} rotate={-2} title={draw.title} motto={motto}>
        <ExamplePill x={276} y={318} />
        {draw.fields.map((field, i) => (
          <g key={field.label}>
            <text x={68} y={top + i * 48} fill={MUTED} fontSize={SAMPLE_FS} fontWeight="700">
              {field.label}
            </text>
            <text x={68} y={top + 22 + i * 48} fill={INK} fontSize="20" fontStyle="italic">
              {field.value}
            </text>
          </g>
        ))}
      </PaperSheet>
      <StepBadge n={n} />
    </g>
  );
}

function DocsScene({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "docs" }>;
  n: number;
}) {
  const h = 88;
  const gap = 104;
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <SampleDefs />
      {draw.items.slice(0, 3).map((item, i) => (
        <DocumentCard
          key={item}
          name={item}
          x={52}
          y={50 + i * gap}
          w={300}
          h={h}
          rotate={0}
        />
      ))}
      <StepBadge n={n} />
    </g>
  );
}

function OfficeScene({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "office" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <SampleDefs />
      <PaperSheet x={48} y={48} w={320} h={62} rotate={0} title={draw.place} />
      {draw.handOver.slice(0, 3).map((item, i) => (
        <DocumentCard key={item} name={item} x={56} y={122 + i * 96} w={292} h={86} rotate={0} />
      ))}
      <StepBadge n={n} />
    </g>
  );
}

function CalendarScene({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "calendar" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <SampleDefs />
      <g filter="url(#paper-shadow)">
        <rect x="70" y="56" width="260" height="250" rx="12" fill="#FBF6EA" stroke={INK} strokeWidth="1.6" />
        <rect x="70" y="56" width="260" height="48" rx="12" fill={GOLD} />
        <rect x="70" y="88" width="260" height="16" fill={GOLD} />
        <text x="200" y="88" textAnchor="middle" fill={INK} fontSize={SAMPLE_FS} fontWeight="700">
          {draw.mark ?? "Lịch"}
        </text>
        <text x="200" y="180" textAnchor="middle" fill={INK} fontSize="28" fontWeight="700">
          {draw.headline}
        </text>
        <text x="200" y="220" textAnchor="middle" fill={MUTED} fontSize={SAMPLE_FS}>
          {draw.detail}
        </text>
      </g>
      <StepBadge n={n} />
    </g>
  );
}

function CompareScene({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "compare" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <SampleDefs />
      <CompareCard x={52} y={52} title={draw.leftTitle} lines={draw.left} rotate={-1.5} />
      <CompareCard x={52} y={196} title={draw.rightTitle} lines={draw.right} rotate={1.5} />
      <StepBadge n={n} />
    </g>
  );
}

function CompareCard({
  x,
  y,
  title,
  lines,
  rotate,
}: {
  x: number;
  y: number;
  title: string;
  lines: string[];
  rotate: number;
}) {
  return (
    <g transform={`rotate(${rotate} ${x + 150} ${y + 66})`} filter="url(#paper-shadow)">
      <rect x={x} y={y} width="300" height="132" rx="8" fill="#FBF6EA" stroke={INK} strokeWidth="1.6" />
      <rect x={x} y={y} width="300" height="8" fill={GOLD} />
      <text x={x + 150} y={y + 36} textAnchor="middle" fill={INK} fontSize={SAMPLE_FS} fontWeight="700">
        {title}
      </text>
      {lines.map((line, i) => (
        <text key={line} x={x + 150} y={y + 64 + i * 24} textAnchor="middle" fill={INK} fontSize={SAMPLE_FS}>
          {line}
        </text>
      ))}
    </g>
  );
}

function wrapWords(text: string, maxChars: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function MessageScene({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "message" }>;
  n: number;
}) {
  const wrapped = draw.lines.map((line) => wrapWords(line, 24));
  let y = 118;
  const boxes = wrapped.map((lines) => {
    const h = 36 + lines.length * 26;
    const box = { y, h, lines };
    y += h + 12;
    return box;
  });
  const cardH = Math.max(250, y - 44);
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <SampleDefs />
      <g filter="url(#paper-shadow)">
        <rect x="40" y="52" width="320" height={cardH} rx="16" fill="#FBF6EA" stroke={INK} strokeWidth="1.6" />
        <text x="60" y="92" fill={INK} fontSize={SAMPLE_FS} fontWeight="700">
          {draw.title}
        </text>
        {boxes.map((box) => (
          <g key={box.lines.join(" ")}>
            <rect
              data-box="gold"
              x="56"
              y={box.y}
              width="288"
              height={box.h}
              rx="12"
              fill="#FFF4C2"
              stroke={INK}
              strokeWidth="1.2"
            />
            {box.lines.map((line, i) => (
              <text
                key={line}
                data-box-text="gold"
                x="72"
                y={box.y + 34 + i * 26}
                fill={INK}
                fontSize={SAMPLE_FS}
              >
                {line}
              </text>
            ))}
          </g>
        ))}
      </g>
      <StepBadge n={n} />
    </g>
  );
}

function WarnScene({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "warn" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <SampleDefs />
      <g filter="url(#paper-shadow)">
        <rect data-box="warn" x="40" y="56" width="320" height="140" rx="10" fill="#FBF6EA" stroke={RED} strokeWidth="2" />
        {wrapWords(draw.bad, 26).map((line, i) => (
          <text key={line} data-box-text="warn" x="60" y={108 + i * 28} fill={RED} fontSize={SAMPLE_FS} fontWeight="700">
            {line}
          </text>
        ))}
        <rect data-box="warn" x="40" y="216" width="320" height="140" rx="10" fill="#FBF6EA" stroke={INK} strokeWidth="1.6" />
        {wrapWords(draw.good, 26).map((line, i) => (
          <text key={line} data-box-text="warn" x="60" y={268 + i * 28} fill={INK} fontSize={SAMPLE_FS} fontWeight="700">
            {line}
          </text>
        ))}
      </g>
      <StepBadge n={n} />
    </g>
  );
}

function CalcScene({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "calc" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <SampleDefs />
      <PaperSheet x={48} y={52} w={304} h={280} rotate={-1} title="Máy tính trên trang">
        <ExamplePill x={260} y={292} />
        {draw.fields.map((field, i) => (
          <g key={field.label}>
            <text x={68} y={140 + i * 48} fill={MUTED} fontSize={SAMPLE_FS} fontWeight="700">
              {field.label}
            </text>
            <text x={68} y={164 + i * 48} fill={INK} fontSize="20" fontStyle="italic">
              {field.value}
            </text>
          </g>
        ))}
        <rect data-box="gold" x="78" y="226" width="244" height="56" rx="10" fill={GOLD} stroke={INK} strokeWidth="1.4" />
        <text data-box-text="gold" x="200" y="261" textAnchor="middle" fill={INK} fontSize={SAMPLE_FS} fontWeight="700">
          {draw.button}
        </text>
      </PaperSheet>
      <StepBadge n={n} />
    </g>
  );
}

function NotebookScene({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "notebook" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <SampleDefs />
      <PaperSheet x={56} y={52} w={300} h={270} rotate={-2} title={draw.title}>
        <ExamplePill x={268} y={278} />
        {draw.lines.map((line, i) => (
          <text key={line} x={80} y={150 + i * 42} fill={INK} fontSize={SAMPLE_FS}>
            {line}
          </text>
        ))}
      </PaperSheet>
      <StepBadge n={n} />
    </g>
  );
}

function IdScene({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "idcard" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <SampleDefs />
      <g filter="url(#paper-shadow)">
        <rect x="48" y="70" width="304" height="190" rx="14" fill="#F4F7FB" stroke={INK} strokeWidth="1.6" />
        <rect x="68" y="96" width="70" height="86" rx="6" fill="#D9E2EC" stroke={INK} strokeWidth="1.4" />
        <circle cx="103" cy="126" r="14" fill="#FBF6EA" stroke={INK} strokeWidth="1.4" />
        <path d="M80 170c6-16 40-16 46 0" fill="#FBF6EA" stroke={INK} strokeWidth="1.4" />
        <rect x="292" y="96" width="36" height="26" rx="4" fill={GOLD} stroke={INK} strokeWidth="1.4" />
        <text x="156" y="124" fill={INK} fontSize={SAMPLE_FS} fontWeight="700">
          {draw.name}
        </text>
        <text x="156" y="154" fill={INK} fontSize={SAMPLE_FS}>
          {draw.birth}
        </text>
        <text x="68" y="220" fill={INK} fontSize={SAMPLE_FS}>
          {draw.ages}
        </text>
      </g>
      <ExamplePill x={280} y={276} />
      <StepBadge n={n} />
    </g>
  );
}

function PhotoScene({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "photo" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <SampleDefs />
      <g filter="url(#paper-shadow)">
        <rect x="70" y="56" width="260" height="180" rx="8" fill="#fff" stroke={INK} strokeWidth="1.6" />
        <rect x="86" y="72" width="228" height="120" rx="4" fill="#E7EEF5" stroke={INK} strokeWidth="1.3" />
        <text x="200" y="216" textAnchor="middle" fill={INK} fontSize={SAMPLE_FS} fontWeight="700">
          {draw.subject}
        </text>
      </g>
      {draw.items.map((item, i) => (
        <text key={item} x="200" y={268 + i * 32} textAnchor="middle" fill={INK} fontSize={SAMPLE_FS}>
          {item}
        </text>
      ))}
      <StepBadge n={n} />
    </g>
  );
}

function PayslipScene({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "payslip" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <SampleDefs />
      <PaperSheet x={48} y={52} w={304} h={270} rotate={-1.5} title={draw.title}>
        <ExamplePill x={260} y={268} />
        {draw.lines.map((line, i) => (
          <g key={line.label}>
            <text x={68} y={150 + i * 48} fill={MUTED} fontSize={SAMPLE_FS} fontWeight="700">
              {line.label}
            </text>
            <text x={68} y={174 + i * 48} fill={INK} fontSize="20" fontStyle="italic">
              {line.value}
            </text>
          </g>
        ))}
      </PaperSheet>
      <StepBadge n={n} />
    </g>
  );
}
