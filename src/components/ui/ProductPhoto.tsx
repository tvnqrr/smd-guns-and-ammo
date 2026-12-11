import Image from "next/image";
import type { ItemPhoto } from "@/data/showroom";

/**
 * Real product photo in a frame. "cover" photos fill the frame; long guns and
 * white-background shots use "contain" over a soft, blurred copy of the same
 * photo so every card reads as one consistent stage.
 */
export default function ProductPhoto({
  photo,
  alt,
  sizes = "(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw",
  className = "",
  hoverZoom = true,
  priority = false,
}: {
  photo: ItemPhoto;
  alt: string;
  sizes?: string;
  className?: string;
  hoverZoom?: boolean;
  priority?: boolean;
}) {
  const zoom = hoverZoom
    ? "transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
    : "";

  if (photo.fit === "contain") {
    return (
      <div className={`relative overflow-hidden bg-carbon-2 ${className}`}>
        <Image
          src={photo.src}
          alt=""
          aria-hidden="true"
          fill
          sizes="200px"
          className="scale-125 object-cover opacity-45 blur-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/10 to-obsidian/50" />
        <Image
          src={photo.src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-contain p-[6%] drop-shadow-[0_18px_24px_rgba(0,0,0,0.55)] ${zoom}`}
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-carbon-2 ${className}`}>
      <Image
        src={photo.src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${zoom}`}
        style={{ objectPosition: photo.position ?? "50% 50%" }}
      />
    </div>
  );
}
