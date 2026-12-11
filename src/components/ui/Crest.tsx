import Image from "next/image";
import logo from "../../../public/brand/smd-logo.jpg";

/**
 * Custom SVG shield framing the store's own lion logo (taken from their
 * Instagram profile). The logo only exists at 150×150, so it is always
 * masked to a circle and never shown much past ~100px.
 */
export default function Crest({ size = 44, className = "" }: { size?: number; className?: string }) {
  const inner = Math.round(size * 0.66);
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: Math.round(size * 1.12) }}
    >
      <svg viewBox="0 0 100 112" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path
          d="M50 2 L95 16 V55 Q95 89 50 110 Q5 89 5 55 V16 Z"
          fill="#14110E"
          stroke="#F59E0B"
          strokeWidth="3.2"
        />
        <path
          d="M50 10 L87 21.5 V55 Q87 83 50 101 Q13 83 13 55 V21.5 Z"
          fill="none"
          stroke="rgba(249,115,22,0.55)"
          strokeWidth="1.1"
        />
        <path d="M30 94 L50 104 L70 94" fill="none" stroke="#F59E0B" strokeWidth="1.6" />
      </svg>
      <span
        className="relative overflow-hidden rounded-full ring-1 ring-brass-bright/60"
        style={{ width: inner, height: inner, marginTop: -Math.round(size * 0.07) }}
      >
        <Image
          src={logo}
          alt="SMD GUNS & AMMO logo"
          width={150}
          height={150}
          sizes={`${inner}px`}
          priority
          className="h-full w-full object-cover"
        />
      </span>
    </span>
  );
}
