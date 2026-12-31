import { existsSync, readFileSync } from "node:fs";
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

const images = JSON.parse(
  readFileSync(new URL("../lib/step-images.json", import.meta.url), "utf8")
);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const problems = [];
let figures = 0;

for (const slug of slugs) {
  await page.goto(`${base}/goc-nguoi-di-lam/${slug}`, { waitUntil: "networkidle" });
  const consent = page.getByRole("button", { name: "Chỉ phần cần thiết" });
  if (await consent.count()) await consent.click();
  const expected = images.filter((image) => image.guide === slug);
  const stepItems = page.locator("article > section ol > li");
  const stepCount = await stepItems.count();
  if (stepCount !== expected.length) {
    problems.push(`${slug}: có ${stepCount} bước, cần ${expected.length}`);
  }
  for (let i = 0; i < stepCount; i++) {
    const label = `${slug} bước ${i + 1}`;
    const step = stepItems.nth(i);
    const imgs = step.locator("img");
    const count = await imgs.count();
    if ((await step.locator("svg").count()) > 0) {
      problems.push(`${label}: còn hình SVG`);
    }
    if ((await step.locator("figcaption").count()) > 0) {
      problems.push(`${label}: còn chú thích thừa dưới hình`);
    }
    if (count !== 1) {
      problems.push(`${label}: có ${count} ảnh, cần đúng 1`);
      continue;
    }
    const img = imgs.first();
    await img.scrollIntoViewIfNeeded();
    await img.evaluate(async (el) => {
      if (!el.complete) {
        await new Promise((resolve) => {
          el.addEventListener("load", resolve, { once: true });
          el.addEventListener("error", resolve, { once: true });
          setTimeout(resolve, 5000);
        });
      }
    });
    const result = await img.evaluate((el) => {
      const box = el.getBoundingClientRect();
      return {
        naturalWidth: el.naturalWidth,
        alt: el.getAttribute("alt") ?? "",
        width: el.getAttribute("width"),
        height: el.getAttribute("height"),
        loading: el.getAttribute("loading"),
        src: el.getAttribute("src"),
        left: box.left,
        right: box.right,
        renderedWidth: box.width,
        viewport: document.documentElement.clientWidth,
      };
    });
    figures += 1;
    if (!(result.naturalWidth > 0)) problems.push(`${label}: ảnh không tải được`);
    if (!result.alt.trim()) problems.push(`${label}: thiếu alt`);
    if (!result.width || !result.height) problems.push(`${label}: thiếu width hoặc height`);
    if (result.loading !== "lazy") problems.push(`${label}: thiếu loading="lazy"`);
    if (
      result.renderedWidth <= 0 ||
      result.left < -0.5 ||
      result.right > result.viewport + 0.5
    ) {
      problems.push(`${label}: ảnh không vừa chiều rộng màn hình`);
    }
    const want = expected[i];
    if (
      !want ||
      result.src !== `/hinh-buoc/${want.file}` ||
      result.alt !== want.alt ||
      !existsSync(new URL(`../public/hinh-buoc/${want.file}`, import.meta.url))
    ) {
      problems.push(`${label}: ảnh hoặc alt không khớp dữ liệu`);
    }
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
