import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkerGuideView } from "@/components/WorkerGuideView";
import { CHANNEL } from "@/lib/channel";
import { canonical } from "@/lib/seo";
import { WORKER_GUIDES, guideBySlug } from "@/lib/worker-guides";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return WORKER_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) return { title: "Không tìm thấy hướng dẫn" };
  return {
    title: guide.title,
    description: `${guide.summary} Thông tin chung của ${CHANNEL.name}, cập nhật 31/12/2026.`,
    ...canonical(`/goc-nguoi-di-lam/${guide.slug}`),
  };
}

export default async function WorkerGuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) notFound();
  return <WorkerGuideView guide={guide} />;
}
