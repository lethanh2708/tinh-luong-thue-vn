import { WORKER_GUIDES, type WorkerGuide } from "./worker-guides";

/** Bỏ dấu để tìm được khi người xem gõ không dấu. */
export function foldVi(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const SYNONYMS: Record<string, string[]> = {
  "dang-ky-nguoi-phu-thuoc": [
    "nguoi phu thuoc",
    "npt",
    "giam tru gia canh",
    "dang ky nguoi phu thuoc",
    "con nho",
    "bo me gia",
  ],
  "quyet-toan-thue-tncn": [
    "quyet toan thue",
    "hoan thue",
    "thue tncn",
    "tu quyet toan",
    "nop thue",
  ],
  "xem-qua-trinh-dong-bhxh": [
    "qua trinh dong bhxh",
    "xem bhxh",
    "so bhxh",
    "cong ty dong bao hiem",
    "vssid",
  ],
  "rut-bhxh-mot-lan": [
    "rut bhxh",
    "bhxh mot lan",
    "rut bao hiem xa hoi",
    "lanh bhxh",
  ],
  "tro-cap-that-nghiep": [
    "that nghiep",
    "tro cap that nghiep",
    "bao hiem that nghiep",
    "mat viec",
    "bhtn",
  ],
  "quyen-loi-bhyt": [
    "bhyt",
    "bao hiem y te",
    "the bhyt",
    "kham bao hiem",
    "5 nam lien tuc",
  ],
  "thu-viec": ["thu viec", "luong thu viec", "het thu viec"],
  "phep-nam": ["phep nam", "nghi phep", "ngay phep", "phep chua nghi"],
  "tang-ca": ["tang ca", "lam them gio", "lam them", "tien tang ca"],
  "cong-ty-cham-tra-luong": [
    "cham luong",
    "no luong",
    "cham tra luong",
    "cong ty no luong",
  ],
  "thuong-tet-thang-13": [
    "thuong tet",
    "thang 13",
    "luong thang 13",
    "thuong cuoi nam",
  ],
  "nghi-viec-dung-luat": [
    "nghi viec",
    "bao truoc",
    "xin nghi",
    "thoi viec",
    "don xin nghi",
  ],
  "sa-thai-ep-nghi-trai-luat": [
    "sa thai",
    "duoi viec",
    "ep nghi",
    "cho nghi trai luat",
    "boi thuong",
  ],
  "tai-nan-lao-dong": ["tai nan lao dong", "tai nan", "tai nan khi lam"],
  "doi-can-cuoc-het-han": [
    "can cuoc",
    "can cuoc het han",
    "doi can cuoc",
    "cccd",
    "the can cuoc",
  ],
  "tra-no-xau-cic": ["no xau", "cic", "tra no xau", "thong tin tin dung"],
  "doi-lai-coc-thue-tro": [
    "tien coc",
    "coc thue tro",
    "doi coc",
    "chu nha giu coc",
    "tra phong",
  ],
};

export type SearchHit = {
  guide: WorkerGuide;
  score: number;
};

function haystack(guide: WorkerGuide): string {
  const extra = SYNONYMS[guide.slug] ?? [];
  return foldVi(
    [guide.title, guide.summary, guide.group, ...extra, ...guide.steps].join(" ")
  );
}

export function searchGuides(query: string): SearchHit[] {
  const q = foldVi(query);
  if (!q) return [];
  const words = q.split(" ").filter(Boolean);
  const hits: SearchHit[] = [];
  for (const guide of WORKER_GUIDES) {
    const text = haystack(guide);
    const title = foldVi(guide.title);
    let score = 0;
    if (title.includes(q)) score += 8;
    if (text.includes(q)) score += 4;
    const matched = words.filter((w) => text.includes(w)).length;
    if (matched === words.length) score += matched;
    else if (matched > 0 && words.length > 1) score += matched * 0.2;
    if (score > 0 && (matched === words.length || title.includes(q) || text.includes(q))) {
      hits.push({ guide, score });
    }
  }
  return hits.sort((a, b) => b.score - a.score);
}

export const SEARCH_SUGGESTIONS = [
  "rut bhxh",
  "quyet toan thue",
  "cham luong",
  "nghi viec",
  "tien coc",
  "can cuoc",
  "that nghiep",
  "nguoi phu thuoc",
] as const;
