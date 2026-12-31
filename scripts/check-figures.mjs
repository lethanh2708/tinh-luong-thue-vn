import { chromium } from "playwright";

const base = process.env.FIGURE_BASE_URL ?? "http://127.0.0.1:3000";
const slugs = [
  "dang-ky-nguoi-phu-thuoc",
  "quyet-toan-thue-tncn",
  "xem-qua-trinh-dong-bhxh",
  "rut-bhxh-mot-lan",
  "tro-cap-that-nghiep",
  "quyen-loi-bhyt",
  "thu-viec",
  "phep-nam",
  "tang-ca",
  "cong-ty-cham-tra-luong",
  "thuong-tet-thang-13",
  "nghi-viec-dung-luat",
  "sa-thai-ep-nghi-trai-luat",
  "tai-nan-lao-dong",
  "doi-can-cuoc-het-han",
  "tra-no-xau-cic",
  "doi-lai-coc-thue-tro",
];

function overlaps(a, b) {
  return a.left < b.right - 0.5 && a.right > b.left + 0.5 && a.top < b.bottom - 0.5 && a.bottom > b.top + 0.5;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const problems = [];
let figures = 0;

for (const slug of slugs) {
  await page.goto(`${base}/goc-nguoi-di-lam/${slug}`, { waitUntil: "networkidle" });
  const consent = page.getByRole("button", { name: "Chỉ phần cần thiết" });
  if (await consent.count()) await consent.click();
  const count = await page.locator("figure").count();
  for (let i = 0; i < count; i++) {
    figures += 1;
    const label = `${String(figures).padStart(2, "0")} ${slug} bước ${i + 1}`;
    const result = await page.locator("figure").nth(i).locator("svg").evaluate((svg) => {
      const svgBox = svg.getBoundingClientRect();
      const scale = svgBox.width / (svg.viewBox.baseVal.width || 400);
      const issues = [];
      for (const text of svg.querySelectorAll("text")) {
        const rendered = parseFloat(getComputedStyle(text).fontSize) * scale;
        if (rendered < 15.9) issues.push(`chữ nhỏ ${rendered.toFixed(1)}px: ${text.textContent}`);
        const box = text.getBoundingClientRect();
        if (box.left < svgBox.left - 1 || box.right > svgBox.right + 1 || box.top < svgBox.top - 1 || box.bottom > svgBox.bottom + 1) {
          issues.push(`chữ tràn khung: ${text.textContent}`);
        }
      }
      const sheets = [...svg.querySelectorAll("[data-sheet]")];
      const names = [...svg.querySelectorAll("[data-sheet-name]")];
      names.forEach((name, index) => {
        const nameBox = name.getBoundingClientRect();
        const own = sheets[index]?.getBoundingClientRect();
        if (own && (nameBox.left < own.left - 1 || nameBox.right > own.right + 1 || nameBox.top < own.top - 1 || nameBox.bottom > own.bottom + 1)) {
          issues.push(`tên giấy tờ tràn tờ: ${name.textContent}`);
        }
        for (let later = index + 1; later < sheets.length; later++) {
          const sheetBox = sheets[later].getBoundingClientRect();
          const hit =
            nameBox.left < sheetBox.right - 0.5 &&
            nameBox.right > sheetBox.left + 0.5 &&
            nameBox.top < sheetBox.bottom - 0.5 &&
            nameBox.bottom > sheetBox.top + 0.5;
          if (hit) issues.push(`tên bị tờ sau che: ${name.textContent}`);
        }
      });
      const boxes = [...svg.querySelectorAll("[data-box]")];
      const texts = [...svg.querySelectorAll("[data-box-text]")];
      for (const text of texts) {
        const textBox = text.getBoundingClientRect();
        const owner = boxes.find((box) => {
          const b = box.getBoundingClientRect();
          return textBox.left >= b.left - 1 && textBox.right <= b.right + 1 && textBox.top >= b.top - 1 && textBox.bottom <= b.bottom + 1;
        });
        if (!owner) {
          issues.push(`chữ không nằm trong hộp: ${text.textContent}`);
          continue;
        }
        const b = owner.getBoundingClientRect();
        const pad = 12;
        if (
          textBox.left < b.left + pad ||
          textBox.right > b.right - pad ||
          textBox.top < b.top + pad ||
          textBox.bottom > b.bottom - pad
        ) {
          issues.push(`chữ sát mép hộp: ${text.textContent}`);
        }
      }
      return issues;
    });
    for (const issue of result) problems.push(`${label}: ${issue}`);
  }
}

await browser.close();
if (figures !== 74) {
  console.error(`expected 74 figures, got ${figures}`);
  process.exit(1);
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`checked ${figures} figures`);
