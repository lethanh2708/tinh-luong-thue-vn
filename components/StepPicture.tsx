import stepImages from "@/lib/step-images.json";

export function StepPicture({
  slug,
  stepNumber,
}: {
  slug: string;
  stepNumber: number;
}) {
  const image = stepImages.find(
    (item) => item.guide === slug && item.step === stepNumber
  );
  if (!image) return null;

  return (
    <figure className="m-0 mx-auto w-full max-w-[640px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/hinh-buoc/${image.file}`}
        alt={image.alt}
        width={720}
        height={840}
        loading="lazy"
        className="block h-auto w-full"
      />
    </figure>
  );
}
