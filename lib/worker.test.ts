import { describe, expect, it } from "vitest";
import { GUIDE_ACTIONS } from "./guide-actions";
import { STEP_SCENES } from "./step-scenes";
import { GUIDE_FACTS } from "./guide-facts";
import { foldVi, searchGuides } from "./guide-search";
import { ALL_VIDEOS, HIDDEN_VIDEO_IDS } from "./videos";
import { WORKER_CALENDAR } from "./worker-calendar";
import { GUIDE_GROUPS, WORKER_GUIDES } from "./worker-guides";

const slugs = new Set(WORKER_GUIDES.map((g) => g.slug));

describe("góc người đi làm", () => {
  it("có đủ nhóm và mỗi bài có các mục bắt buộc", () => {
    expect(WORKER_GUIDES.length).toBe(17);
    for (const group of GUIDE_GROUPS) {
      expect(WORKER_GUIDES.some((g) => g.group === group)).toBe(true);
    }
    for (const guide of WORKER_GUIDES) {
      expect(guide.steps.length).toBeGreaterThan(2);
      expect(guide.documents.length).toBeGreaterThan(0);
      expect(guide.deadlines.length).toBeGreaterThan(0);
      expect(guide.mistakes.length).toBeGreaterThan(0);
      expect(guide.citations.length).toBeGreaterThan(0);
      expect(guide.guideVideoId).toBeNull();
    }
  });

  it("lịch đủ 12 tháng và mọi liên kết nội bộ đều có trang", () => {
    expect(WORKER_CALENDAR).toHaveLength(12);
    const known = new Set([
      "/tinh-luong",
      "/thue-ho-kinh-doanh",
      "/luong-toi-thieu",
      ...WORKER_GUIDES.map((g) => `/goc-nguoi-di-lam/${g.slug}`),
    ]);
    for (const month of WORKER_CALENDAR) {
      expect(month.items.length).toBeGreaterThan(0);
      for (const item of month.items) {
        expect(item.citation.length).toBeGreaterThan(8);
        expect(known.has(item.href)).toBe(true);
      }
    }
    expect(slugs.size).toBe(WORKER_GUIDES.length);
  });

  it("tìm không dấu ra đúng bài, và mỗi bài có tóm tắt", () => {
    expect(foldVi("Rút BHXH")).toBe("rut bhxh");
    const hits = searchGuides("rut bhxh");
    expect(hits[0]?.guide.slug).toBe("rut-bhxh-mot-lan");
    expect(searchGuides("xyz-khong-co")).toHaveLength(0);
    for (const guide of WORKER_GUIDES) {
      expect(GUIDE_FACTS[guide.slug]?.where.length).toBeGreaterThan(4);
      expect(GUIDE_ACTIONS[guide.slug]).toHaveLength(guide.steps.length);
      expect(STEP_SCENES[guide.slug]).toHaveLength(guide.steps.length);
      for (const scene of STEP_SCENES[guide.slug] ?? []) {
        expect(scene.alt.length).toBeGreaterThan(12);
        const drawn = JSON.stringify(scene.draw);
        expect(drawn).not.toMatch(/Ghi số thật|Đọc kỹ|Giấy tờ điều kiện|Các khoản khác|Giấy tờ đang có|có thể khác/);
        expect(drawn.toLowerCase()).not.toContain("chuyển khoản");
        if (scene.draw.kind === "phone") {
          expect(scene.draw.sourceUrl.startsWith("https://")).toBe(true);
        }
        if (scene.draw.kind === "form") {
          for (const field of scene.draw.fields) {
            expect(field.value).not.toMatch(/^(Ghi số thật|Đọc kỹ|Số tiền|Tên việc)$/);
          }
        }
      }
    }
  });

  it("chỉ 3 hình mẫu dùng style mới", () => {
    const samples = Object.values(STEP_SCENES)
      .flat()
      .filter((scene) => scene.look === "sample");
    expect(samples).toHaveLength(3);
  });

  it("ẩn hai video có chữ chuyển khoản khỏi danh sách trên trang", () => {
    expect(HIDDEN_VIDEO_IDS).toEqual(["0nNIuaaXKkk", "vf2mg_M9Q4M"]);
    expect(ALL_VIDEOS.some((video) => video.title.toLowerCase().includes("chuyển khoản"))).toBe(
      false
    );
    expect(ALL_VIDEOS.some((video) => HIDDEN_VIDEO_IDS.includes(video.id as (typeof HIDDEN_VIDEO_IDS)[number]))).toBe(
      false
    );
  });
});
