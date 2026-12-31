import type { Metadata } from "next";

/** Canonical theo metadataBase đã cấu hình, không gắn thêm tên miền mới. */
export function canonical(path: string): Metadata {
  return {
    alternates: {
      canonical: path,
    },
  };
}
