import {
  ExampleStamp,
  PaperSheet,
  PhoneButton,
  PhoneDevice,
  SAMPLE_FS,
  SampleDefs,
  TapMark,
} from "@/components/illustration-sample";
import { STEP_SCENES, type SceneDraw } from "@/lib/step-scenes";

const INK = "#181818";
const GOLD = "#F5C518";
const CREAM = "#FFF8E8";
const RED = "#C0392B";
const PAPER = "#FFFFFF";
const MUTED = "#3F3A33";

/** viewBox 400 rộng; trên máy 390px hình còn ~358px nên 18px SVG ≈ 16px thật. */
const VB_W = 400;
const VB_H = 360;
const FS = 19;
const FS_SM = 19;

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
        {scene.look === "sample" ? (
          <SampleScene draw={scene.draw} n={stepNumber} />
        ) : (
          <Scene draw={scene.draw} n={stepNumber} />
        )}
      </svg>
      <figcaption className="border-t border-ink/10 px-3 py-2">
        <p className="text-base font-semibold text-ink">Hình minh họa</p>
      </figcaption>
    </figure>
  );
}

function SampleScene({ draw, n }: { draw: SceneDraw; n: number }) {
  if (draw.kind === "phone") return <SamplePhone draw={draw} n={n} />;
  if (draw.kind === "docs") return <SampleDocs draw={draw} n={n} />;
  if (draw.kind === "form") return <SampleForm draw={draw} n={n} />;
  return <Scene draw={draw} n={n} />;
}

function SamplePhone({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "phone" }>;
  n: number;
}) {
  const phoneX = 14;
  const phoneY = 8;
  const phoneW = 250;
  const btnX = 34;
  const btnW = 210;
  const btnH = 52;
  const firstY = 82;
  const gap = 60;
  const tapCy = firstY + btnH / 2;
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <SampleDefs />
      <PhoneDevice x={phoneX} y={phoneY} w={phoneW} h={300} title={draw.screen}>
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
        rx={btnW / 2 + 16}
        ry={btnH / 2 + 12}
        labelX={276}
        labelY={176}
      />
      <Badge n={n} />
    </g>
  );
}

function SampleDocs({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "docs" }>;
  n: number;
}) {
  const rotations = [-2, 1.5, 3];
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <SampleDefs />
      {draw.items.slice(0, 3).map((item, i) => (
        <PaperSheet
          key={item}
          x={36 + i * 10}
          y={28 + i * 92}
          w={300}
          h={108}
          rotate={rotations[i] ?? 0}
          title={item}
        />
      ))}
      <Badge n={n} />
    </g>
  );
}

function SampleForm({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "form" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <SampleDefs />
      <PaperSheet x={36} y={10} w={328} h={338} rotate={-2} title={draw.title} motto>
        <ExampleStamp x={322} y={128} />
        {draw.fields.map((field, i) => (
          <g key={field.label}>
            <text x={62} y={196 + i * 46} fill="#6B645A" fontSize={SAMPLE_FS} fontWeight="700">
              {field.label}
            </text>
            <text
              x={62}
              y={220 + i * 46}
              fill="#181818"
              fontSize="20"
              fontStyle="italic"
            >
              {field.value}
            </text>
          </g>
        ))}
      </PaperSheet>
      <Badge n={n} />
    </g>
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
  if (draw.kind === "warn") return <Warn draw={draw} n={n} />;
  if (draw.kind === "calc") return <Calc draw={draw} n={n} />;
  if (draw.kind === "notebook") return <Notebook draw={draw} n={n} />;
  if (draw.kind === "idcard") return <IdCard draw={draw} n={n} />;
  if (draw.kind === "photo") return <Photo draw={draw} n={n} />;
  return <Payslip draw={draw} n={n} />;
}

function Badge({ n }: { n: number }) {
  return (
    <g>
      <circle cx="368" cy="28" r="20" fill={RED} />
      <text
        x="368"
        y="35"
        textAnchor="middle"
        fill="#fff"
        fontSize="20"
        fontWeight="700"
      >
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
  const tapY = 108 + draw.tap * 58;
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <rect x="36" y="8" width="248" height="292" rx="22" fill={INK} />
      <rect x="50" y="24" width="220" height="260" rx="10" fill={PAPER} />
      <text
        x="160"
        y="52"
        textAnchor="middle"
        fill={INK}
        fontSize={FS}
        fontWeight="700"
      >
        {clip(draw.screen, 20)}
      </text>
      {draw.rows.map((row, i) => {
        const y = 64 + i * 58;
        const tapped = i === draw.tap;
        const lines = wrap(row, 18);
        return (
          <g key={row}>
            <rect
              x="62"
              y={y}
              width="196"
              height="50"
              rx="8"
              fill={tapped ? GOLD : "#F3EFE6"}
            />
            {lines.map((line, li) => (
              <text
                key={`${row}-${li}`}
                x="160"
                y={y + (lines.length === 1 ? 32 : 22 + li * 20)}
                textAnchor="middle"
                fill={INK}
                fontSize={FS_SM}
                fontWeight="600"
              >
                {line}
              </text>
            ))}
          </g>
        );
      })}
      <ellipse
        cx="160"
        cy={tapY}
        rx="108"
        ry="30"
        fill="none"
        stroke={RED}
        strokeWidth="4"
      />
      <path
        d={`M 268 ${tapY} L 300 ${tapY}`}
        stroke={RED}
        strokeWidth="3"
        fill="none"
      />
      <polygon
        points={`300,${tapY} 288,${tapY - 7} 288,${tapY + 7}`}
        fill={RED}
      />
      <text
        x="200"
        y="328"
        textAnchor="middle"
        fill={RED}
        fontSize={FS}
        fontWeight="700"
      >
        Bấm vào đây
      </text>
      {draw.next
        ? wrap(draw.next, 28).map((line, i) => (
            <text
              key={line}
              x="200"
              y={348 + i * 0}
              textAnchor="middle"
              fill={INK}
              fontSize={FS}
              fontWeight="600"
            >
              {line}
            </text>
          ))
        : null}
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
      <rect
        x="24"
        y="18"
        width="352"
        height="324"
        rx="10"
        fill={PAPER}
        stroke={INK}
        strokeWidth="2"
      />
      <rect x="24" y="18" width="352" height="48" rx="10" fill={GOLD} />
      <text
        x="200"
        y="50"
        textAnchor="middle"
        fill={INK}
        fontSize="20"
        fontWeight="700"
      >
        {clip(draw.title, 22)}
      </text>
      <g transform="rotate(-8 338 108)">
        <rect
          x="304"
          y="92"
          width="68"
          height="28"
          rx="4"
          fill="none"
          stroke={RED}
          strokeWidth="2"
        />
        <text
          x="338"
          y="112"
          textAnchor="middle"
          fill={RED}
          fontSize={FS}
          fontWeight="700"
        >
          Ví dụ
        </text>
      </g>
      {draw.fields.map((field, i) => {
        const y = 118 + i * 68;
        return (
          <g key={field.label}>
            <text x="44" y={y} fill={MUTED} fontSize={FS} fontWeight="700">
              {field.label}
            </text>
            <text
              x="44"
              y={y + 28}
              fill={INK}
              fontSize="20"
              fontStyle="italic"
              fontFamily="Be Vietnam Pro, cursive"
            >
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
  const items = draw.items.slice(0, 4);
  const stacked = items.length !== 2;
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      {items.map((item, i) => {
        if (!stacked) {
          const w = 168;
          const x = 24 + i * 184;
          return (
            <g key={item}>
              <rect x={x} y="48" width={w} height="250" rx="8" fill={PAPER} stroke={INK} strokeWidth="2" />
              <rect x={x} y="48" width={w} height="40" fill={GOLD} />
              <text x={x + w / 2} y="76" textAnchor="middle" fill={INK} fontSize={FS} fontWeight="700">
                Giấy tờ
              </text>
              {wrap(item, 14).map((line, li) => (
                <text
                  key={`${item}-${li}`}
                  x={x + w / 2}
                  y={140 + li * 26}
                  textAnchor="middle"
                  fill={INK}
                  fontSize={FS}
                  fontWeight="700"
                >
                  {line}
                </text>
              ))}
            </g>
          );
        }
        const y = 28 + i * 80;
        return (
          <g key={item}>
            <rect x="28" y={y} width="344" height="70" rx="8" fill={PAPER} stroke={INK} strokeWidth="2" />
            <rect x="28" y={y} width="18" height="70" fill={GOLD} />
            {wrap(item, 24).map((line, li, arr) => (
              <text
                key={`${item}-${li}`}
                x="64"
                y={y + (arr.length === 1 ? 44 : 30 + li * 24)}
                fill={INK}
                fontSize={FS}
                fontWeight="700"
              >
                {line}
              </text>
            ))}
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
      <rect x="28" y="20" width="344" height="56" rx="8" fill={INK} />
      {wrap(draw.place, 24).map((line, i) => (
        <text
          key={line}
          x="200"
          y={44 + i * 20}
          textAnchor="middle"
          fill={GOLD}
          fontSize={FS}
          fontWeight="700"
        >
          {line}
        </text>
      ))}
      <rect x="20" y="214" width="360" height="18" fill={INK} />
      {draw.handOver.map((item, i) => {
        const count = draw.handOver.length;
        if (count >= 3) {
          const y = 88 + i * 42;
          return (
            <g key={item}>
              <rect
                x="48"
                y={y}
                width="304"
                height="38"
                rx="6"
                fill={PAPER}
                stroke={INK}
                strokeWidth="2"
              />
              <text
                x="200"
                y={y + 26}
                textAnchor="middle"
                fill={INK}
                fontSize={FS}
                fontWeight="700"
              >
                {item}
              </text>
            </g>
          );
        }
        const w = count === 1 ? 220 : 160;
        const gap = 12;
        const total = count * w + (count - 1) * gap;
        const x = (VB_W - total) / 2 + i * (w + gap);
        return (
          <g key={item}>
            <rect
              x={x}
              y="100"
              width={w}
              height="100"
              rx="6"
              fill={PAPER}
              stroke={INK}
              strokeWidth="2"
            />
            {wrap(item, 13).map((line, li) => (
              <text
                key={`${item}-${li}`}
                x={x + w / 2}
                y={140 + li * 22}
                textAnchor="middle"
                fill={INK}
                fontSize={FS}
                fontWeight="700"
              >
                {line}
              </text>
            ))}
          </g>
        );
      })}
      <text
        x="200"
        y="268"
        textAnchor="middle"
        fill={INK}
        fontSize={FS}
        fontWeight="600"
      >
        Đưa giấy tờ tại quầy
      </text>
      <circle cx="200" cy="310" r="22" fill={GOLD} stroke={INK} strokeWidth="2" />
      <text
        x="200"
        y="317"
        textAnchor="middle"
        fill={INK}
        fontSize={FS}
        fontWeight="700"
      >
        Bạn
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
      <rect
        x="40"
        y="24"
        width="320"
        height="312"
        rx="12"
        fill={PAPER}
        stroke={INK}
        strokeWidth="2"
      />
      <rect x="40" y="24" width="320" height="56" fill={RED} />
      <text
        x="200"
        y="60"
        textAnchor="middle"
        fill="#fff"
        fontSize="20"
        fontWeight="700"
      >
        {clip(draw.mark ?? "Hạn cần nhớ", 20)}
      </text>
      {wrap(draw.headline, 18).map((line, i) => (
        <text
          key={line}
          x="200"
          y={140 + i * 28}
          textAnchor="middle"
          fill={INK}
          fontSize="24"
          fontWeight="700"
        >
          {line}
        </text>
      ))}
      {wrap(draw.detail, 24).map((line, i) => (
        <text
          key={line}
          x="200"
          y={220 + i * 24}
          textAnchor="middle"
          fill={INK}
          fontSize={FS}
        >
          {line}
        </text>
      ))}
      <ellipse
        cx="200"
        cy="168"
        rx="130"
        ry="48"
        fill="none"
        stroke={RED}
        strokeWidth="3"
      />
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
      <Paper x={16} title={draw.leftTitle} lines={draw.left} />
      <Paper x={208} title={draw.rightTitle} lines={draw.right} />
      <text
        x="200"
        y="338"
        textAnchor="middle"
        fill={RED}
        fontSize={FS}
        fontWeight="700"
      >
        Đặt cạnh nhau để đối chiếu
      </text>
      <Badge n={n} />
    </g>
  );
}

function Paper({
  x,
  title,
  lines,
}: {
  x: number;
  title: string;
  lines: string[];
}) {
  return (
    <g>
      <rect
        x={x}
        y="28"
        width="176"
        height="286"
        rx="8"
        fill={PAPER}
        stroke={INK}
        strokeWidth="2"
      />
      <rect x={x} y="28" width="176" height="48" fill={GOLD} />
      {wrap(title, 12).map((line, i) => (
        <text
          key={line}
          x={x + 88}
          y={48 + i * 18}
          textAnchor="middle"
          fill={INK}
          fontSize={FS}
          fontWeight="700"
        >
          {line}
        </text>
      ))}
      {lines.flatMap((line, i) =>
        wrap(line, 13).map((part, li) => (
          <text
            key={`${line}-${li}`}
            x={x + 88}
            y={108 + i * 52 + li * 22}
            textAnchor="middle"
            fill={INK}
            fontSize={FS}
          >
            {part}
          </text>
        ))
      )}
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
      <rect
        x="28"
        y="20"
        width="344"
        height="320"
        rx="16"
        fill={PAPER}
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="200"
        y="56"
        textAnchor="middle"
        fill={INK}
        fontSize="20"
        fontWeight="700"
      >
        {draw.title}
      </text>
      {draw.lines.map((line, i) => (
        <g key={line}>
          <rect
            x="48"
            y={80 + i * 80}
            width="304"
            height="68"
            rx="12"
            fill={GOLD}
          />
          {wrap(line, 24).map((part, li) => (
            <text
              key={`${line}-${li}`}
              x="200"
              y={108 + i * 80 + li * 22}
              textAnchor="middle"
              fill={INK}
              fontSize={FS}
              fontWeight="600"
            >
              {part}
            </text>
          ))}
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
      <rect
        x="24"
        y="36"
        width="352"
        height="120"
        rx="12"
        fill="#F8D7D3"
        stroke={RED}
        strokeWidth="2"
      />
      <text
        x="200"
        y="72"
        textAnchor="middle"
        fill={RED}
        fontSize="20"
        fontWeight="700"
      >
        Không làm
      </text>
      {wrap(draw.bad, 26).map((line, i) => (
        <text
          key={line}
          x="200"
          y={104 + i * 22}
          textAnchor="middle"
          fill={INK}
          fontSize={FS}
        >
          {line}
        </text>
      ))}
      <rect
        x="24"
        y="180"
        width="352"
        height="120"
        rx="12"
        fill="#E7F6E7"
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="200"
        y="216"
        textAnchor="middle"
        fill={INK}
        fontSize="20"
        fontWeight="700"
      >
        Nên làm
      </text>
      {wrap(draw.good, 26).map((line, i) => (
        <text
          key={line}
          x="200"
          y={248 + i * 22}
          textAnchor="middle"
          fill={INK}
          fontSize={FS}
        >
          {line}
        </text>
      ))}
      <Badge n={n} />
    </g>
  );
}

function Calc({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "calc" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <rect
        x="36"
        y="20"
        width="328"
        height="320"
        rx="16"
        fill={PAPER}
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="200"
        y="56"
        textAnchor="middle"
        fill={INK}
        fontSize="20"
        fontWeight="700"
      >
        Máy tính trên trang
      </text>
      {draw.fields.map((field, i) => (
        <g key={field.label}>
          <text x="56" y={92 + i * 64} fill={MUTED} fontSize={FS} fontWeight="700">
            {field.label}
          </text>
          <rect
            x="56"
            y={100 + i * 64}
            width="288"
            height="36"
            rx="8"
            fill="#F3EFE6"
            stroke={INK}
            strokeWidth="1.5"
          />
          <text
            x="68"
            y={125 + i * 64}
            fill={INK}
            fontSize={FS}
            fontStyle="italic"
          >
            {field.value}
          </text>
        </g>
      ))}
      <rect x="56" y="268" width="288" height="48" rx="10" fill={GOLD} />
      <text
        x="200"
        y="300"
        textAnchor="middle"
        fill={INK}
        fontSize="20"
        fontWeight="700"
      >
        {draw.button}
      </text>
      <ellipse
        cx="200"
        cy="292"
        rx="150"
        ry="30"
        fill="none"
        stroke={RED}
        strokeWidth="3"
      />
      <Badge n={n} />
    </g>
  );
}

function Notebook({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "notebook" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <rect
        x="48"
        y="20"
        width="304"
        height="320"
        rx="6"
        fill="#FFFDF6"
        stroke={INK}
        strokeWidth="2"
      />
      <rect x="48" y="20" width="28" height="320" fill={GOLD} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx="62" cy={56 + i * 48} r="6" fill={CREAM} stroke={INK} />
      ))}
      <text x="96" y="56" fill={INK} fontSize="20" fontWeight="700">
        {draw.title}
      </text>
      {draw.lines.map((line, i) => (
        <g key={line}>
          <line
            x1="96"
            y1={92 + i * 48}
            x2="332"
            y2={92 + i * 48}
            stroke="#D9CBB0"
            strokeWidth="2"
          />
          <text
            x="96"
            y={84 + i * 48}
            fill={INK}
            fontSize={FS}
            fontStyle="italic"
          >
            {clip(line, 22)}
          </text>
        </g>
      ))}
      <Badge n={n} />
    </g>
  );
}

function IdCard({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "idcard" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <rect
        x="36"
        y="48"
        width="328"
        height="200"
        rx="16"
        fill={PAPER}
        stroke={INK}
        strokeWidth="3"
      />
      <rect x="36" y="48" width="328" height="44" rx="16" fill={INK} />
      <text
        x="200"
        y="78"
        textAnchor="middle"
        fill={GOLD}
        fontSize="20"
        fontWeight="700"
      >
        Thẻ căn cước
      </text>
      <rect x="56" y="112" width="72" height="96" rx="6" fill="#EFE4CC" />
      <text x="148" y="132" fill={MUTED} fontSize={FS}>
        Họ tên
      </text>
      <text x="148" y="158" fill={INK} fontSize="20" fontStyle="italic">
        {draw.name}
      </text>
      <text x="148" y="190" fill={MUTED} fontSize={FS}>
        Ngày sinh
      </text>
      <text x="148" y="216" fill={INK} fontSize="20" fontStyle="italic">
        {draw.birth}
      </text>
      <text
        x="200"
        y="286"
        textAnchor="middle"
        fill={INK}
        fontSize={FS}
        fontWeight="700"
      >
        {draw.ages}
      </text>
      <text
        x="200"
        y="322"
        textAnchor="middle"
        fill={RED}
        fontSize={FS}
        fontWeight="700"
      >
        Ví dụ
      </text>
      <Badge n={n} />
    </g>
  );
}

function Photo({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "photo" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <rect
        x="70"
        y="36"
        width="260"
        height="180"
        rx="12"
        fill={INK}
      />
      <circle cx="200" cy="126" r="48" fill="#2A2A2A" stroke={GOLD} strokeWidth="6" />
      <circle cx="200" cy="126" r="22" fill={CREAM} />
      <rect x="292" y="52" width="22" height="14" rx="3" fill={GOLD} />
      <text
        x="200"
        y="248"
        textAnchor="middle"
        fill={INK}
        fontSize="20"
        fontWeight="700"
      >
        {draw.subject}
      </text>
      {draw.items.map((item, i) => (
        <text
          key={item}
          x="200"
          y={280 + i * 24}
          textAnchor="middle"
          fill={INK}
          fontSize={FS}
        >
          {item}
        </text>
      ))}
      <Badge n={n} />
    </g>
  );
}

function Payslip({
  draw,
  n,
}: {
  draw: Extract<SceneDraw, { kind: "payslip" }>;
  n: number;
}) {
  return (
    <g fontFamily="Be Vietnam Pro, sans-serif">
      <rect
        x="40"
        y="20"
        width="320"
        height="320"
        rx="8"
        fill={PAPER}
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="200"
        y="56"
        textAnchor="middle"
        fill={INK}
        fontSize="20"
        fontWeight="700"
      >
        {draw.title}
      </text>
      <text
        x="200"
        y="82"
        textAnchor="middle"
        fill={RED}
        fontSize={FS}
        fontWeight="700"
      >
        Ví dụ
      </text>
      {draw.lines.map((line, i) => (
        <g key={line.label}>
          <text x="60" y={120 + i * 48} fill={MUTED} fontSize={FS}>
            {line.label}
          </text>
          <text
            x="340"
            y={120 + i * 48}
            textAnchor="end"
            fill={INK}
            fontSize={FS}
            fontStyle="italic"
            fontWeight="700"
          >
            {line.value}
          </text>
          <line
            x1="60"
            y1={132 + i * 48}
            x2="340"
            y2={132 + i * 48}
            stroke="#E6DCC8"
          />
        </g>
      ))}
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
  return lines.slice(0, 3);
}

function clip(text: string, size: number): string {
  return text.length <= size ? text : `${text.slice(0, size - 1)}…`;
}
