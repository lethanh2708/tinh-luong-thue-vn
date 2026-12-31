import { STEP_SCENES, type SceneDraw } from "@/lib/step-scenes";

const INK = "#181818";
const GOLD = "#F5C518";
const CREAM = "#FFF8E8";
const RED = "#C0392B";
const PAPER = "#FFFFFF";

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
    <figure className="overflow-hidden rounded-2xl border-2 border-ink/20 bg-cream">
      <svg
        viewBox="0 0 360 280"
        role="img"
        aria-label={scene.alt}
        className="h-auto w-full"
      >
        <rect width="360" height="280" fill={CREAM} />
        <Scene draw={scene.draw} n={stepNumber} />
      </svg>
      <figcaption className="space-y-1 border-t border-ink/10 px-3 py-2">
        <p className="text-base font-semibold text-ink">Hình minh họa</p>
        {scene.note ? (
          <p className="text-base leading-relaxed text-ink-muted">{scene.note}</p>
        ) : null}
      </figcaption>
    </figure>
  );
}

function Scene({ draw, n }: { draw: SceneDraw; n: number }) {
  if (draw.kind === "phone") return <Phone draw={draw} n={n} />;
  if (draw.kind === "form") return <Form draw={draw} n={n} />;
  if (draw.kind === "docs") return <Docs draw={draw} n={n} />;
  if (draw.kind === "office") return <Office draw={draw} n={n} />;
  if (draw.kind === "calendar") return <Calendar draw={draw} n={n} />;
  if (draw.kind === "compare") return <Compare draw={draw} n={n} />;
  if (draw.kind === "message") return <Message draw={draw} n={n} />;
  return <Warn draw={draw} n={n} />;
}

function Badge({ n }: { n: number }) {
  return (
    <g>
      <circle cx="328" cy="28" r="18" fill={RED} />
      <text x="328" y="34" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="700">
        {n}
      </text>
    </g>
  );
}

function Phone({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "phone" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <rect x="78" y="12" width="204" height="256" rx="18" fill={INK} />
      <rect x="90" y="28" width="180" height="224" rx="8" fill={PAPER} />
      <text x="180" y="52" textAnchor="middle" fill={INK} fontSize="15" fontWeight="700">
        {draw.screen}
      </text>
      {draw.rows.map((row, i) => {
        const y = 68 + i * 42;
        const tapped = i === draw.tap;
        return (
          <g key={row}>
            <rect
              x="102"
              y={y}
              width="156"
              height="34"
              rx="8"
              fill={tapped ? GOLD : "#F3EFE6"}
              stroke={tapped ? RED : "none"}
              strokeWidth={tapped ? 3 : 0}
            />
            <text x="180" y={y + 22} textAnchor="middle" fill={INK} fontSize="13" fontWeight="600">
              {row}
            </text>
          </g>
        );
      })}
      {draw.next ? (
        <text x="180" y="248" textAnchor="middle" fill={RED} fontSize="13" fontWeight="700">
          {draw.next}
        </text>
      ) : null}
      <Badge n={n} />
    </g>
  );
}

function Form({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "form" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <rect x="28" y="24" width="304" height="232" rx="10" fill={PAPER} stroke={INK} strokeWidth="2" />
      <rect x="28" y="24" width="304" height="40" rx="10" fill={GOLD} />
      <text x="180" y="50" textAnchor="middle" fill={INK} fontSize="16" fontWeight="700">
        {draw.title}
      </text>
      {draw.fields.map((field, i) => {
        const y = 84 + i * 48;
        return (
          <g key={field.label}>
            <text x="46" y={y} fill={INK} fontSize="14" fontWeight="700">
              {field.label}
            </text>
            <text x="46" y={y + 20} fill={INK} fontSize="14">
              {field.value}
            </text>
          </g>
        );
      })}
      <Badge n={n} />
    </g>
  );
}

function Docs({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "docs" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      {draw.items.map((item, i) => {
        const x = 24 + i * 110;
        return (
          <g key={item}>
            <rect x={x} y="48" width="100" height="150" rx="8" fill={PAPER} stroke={INK} strokeWidth="2" />
            <rect x={x} y="48" width="100" height="28" fill={GOLD} />
            <text x={x + 50} y="118" textAnchor="middle" fill={INK} fontSize="13" fontWeight="700">
              {wrap(item, 11).map((line, li) => (
                <tspan key={line} x={x + 50} dy={li === 0 ? 0 : 16}>
                  {line}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}
      <Badge n={n} />
    </g>
  );
}

function Office({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "office" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <rect x="36" y="28" width="288" height="46" rx="8" fill={INK} />
      <text x="180" y="57" textAnchor="middle" fill={GOLD} fontSize="15" fontWeight="700">
        {draw.place}
      </text>
      <rect x="28" y="168" width="304" height="16" fill={INK} />
      {draw.handOver.map((item, i) => (
        <g key={item}>
          <rect x={40 + i * 104} y="96" width="92" height="64" rx="6" fill={PAPER} stroke={INK} strokeWidth="2" />
          <text x={86 + i * 104} y="132" textAnchor="middle" fill={INK} fontSize="12" fontWeight="700">
            {item}
          </text>
        </g>
      ))}
      <text x="180" y="214" textAnchor="middle" fill={INK} fontSize="14" fontWeight="600">
        Đưa các giấy tờ này tại quầy
      </text>
      <Badge n={n} />
    </g>
  );
}

function Calendar({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "calendar" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <rect x="48" y="28" width="264" height="220" rx="12" fill={PAPER} stroke={INK} strokeWidth="2" />
      <rect x="48" y="28" width="264" height="48" fill={RED} />
      <text x="180" y="60" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="700">
        Hạn cần nhớ
      </text>
      <text x="180" y="140" textAnchor="middle" fill={INK} fontSize="26" fontWeight="700">
        {draw.headline}
      </text>
      <text x="180" y="178" textAnchor="middle" fill={INK} fontSize="16">
        {draw.detail}
      </text>
      <Badge n={n} />
    </g>
  );
}

function Compare({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "compare" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <Paper x={18} title={draw.leftTitle} lines={draw.left} />
      <Paper x={190} title={draw.rightTitle} lines={draw.right} />
      <text x="180" y="250" textAnchor="middle" fill={RED} fontSize="14" fontWeight="700">
        Đặt cạnh nhau để đối chiếu
      </text>
      <Badge n={n} />
    </g>
  );
}

function Paper({ x, title, lines }: { x: number; title: string; lines: string[] }) {
  return (
    <g>
      <rect x={x} y="36" width="152" height="190" rx="8" fill={PAPER} stroke={INK} strokeWidth="2" />
      <rect x={x} y="36" width="152" height="36" fill={GOLD} />
      <text x={x + 76} y="60" textAnchor="middle" fill={INK} fontSize="13" fontWeight="700">
        {title}
      </text>
      {lines.map((line, i) => (
        <text key={line} x={x + 76} y={104 + i * 28} textAnchor="middle" fill={INK} fontSize="14">
          {line}
        </text>
      ))}
    </g>
  );
}

function Message({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "message" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <rect x="36" y="28" width="288" height="220" rx="14" fill={PAPER} stroke={INK} strokeWidth="2" />
      <text x="180" y="62" textAnchor="middle" fill={INK} fontSize="16" fontWeight="700">
        {draw.title}
      </text>
      {draw.lines.map((line, i) => (
        <g key={line}>
          <rect x="56" y={84 + i * 52} width="248" height="42" rx="10" fill={GOLD} />
          <text x="180" y={110 + i * 52} textAnchor="middle" fill={INK} fontSize="13" fontWeight="600">
            {line}
          </text>
        </g>
      ))}
      <Badge n={n} />
    </g>
  );
}

function Warn({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "warn" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <rect x="24" y="48" width="312" height="70" rx="10" fill="#F8D7D3" stroke={RED} strokeWidth="2" />
      <text x="180" y="78" textAnchor="middle" fill={RED} fontSize="14" fontWeight="700">
        Không làm
      </text>
      <text x="180" y="102" textAnchor="middle" fill={INK} fontSize="14">
        {draw.bad}
      </text>
      <rect x="24" y="140" width="312" height="70" rx="10" fill="#E7F6E7" stroke={INK} strokeWidth="2" />
      <text x="180" y="170" textAnchor="middle" fill={INK} fontSize="14" fontWeight="700">
        Nên làm
      </text>
      <text x="180" y="194" textAnchor="middle" fill={INK} fontSize="14">
        {draw.good}
      </text>
      <Badge n={n} />
    </g>
  );
}

function wrap(text: string, size: number): string[] {
  if (text.length <= size) return [text];
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > size && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}
