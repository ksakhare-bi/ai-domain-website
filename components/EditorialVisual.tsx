import Image from "next/image";

interface EditorialVisualProps {
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
  aspectClassName?: string;
}

export function EditorialVisual({
  src,
  alt,
  caption,
  priority = false,
  aspectClassName = "aspect-[16/9]",
}: EditorialVisualProps) {
  return (
    <figure className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 sm:p-2.5">
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] ${aspectClassName}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 92vw, 1120px"
          className="object-cover"
        />
      </div>
      {caption && (
        <figcaption className="small-note px-3 pb-1 pt-3 text-center text-[var(--fg-muted)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
