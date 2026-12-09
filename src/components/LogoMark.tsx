import Image from "next/image";
import logo from "../../public/brand/smd-logo.jpg";

/**
 * The store's own mark, taken from their Instagram profile (@smd_gunsnammo).
 * It is a busy square badge, so it is always masked to a circle and ringed with
 * a hairline so it sits cleanly against both the light and obsidian sections.
 */
export default function LogoMark({
  size = 38,
  tone = "light",
  className = "",
}: {
  size?: number;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={`relative inline-flex shrink-0 overflow-hidden rounded-full ring-1 ${
        tone === "dark" ? "ring-white/18" : "ring-ink/12"
      } ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src={logo}
        alt="SMD GUNS & AMMO logo"
        width={150}
        height={150}
        priority
        sizes={`${size}px`}
        className="h-full w-full object-cover"
      />
    </span>
  );
}
