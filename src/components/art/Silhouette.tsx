"use client";

import { useId } from "react";
import type { ArtKind } from "@/data/showroom";

/**
 * Technical side-profile silhouettes, muzzle facing left. These stand in for
 * product photos so a card can never show the wrong firearm. They are drawn
 * as generic platform outlines, not reproductions of any maker's artwork.
 */

type Tone = "light" | "dark";

type Paint = {
  metal: string;
  brass: string;
  copper: string;
  wood: string;
  glass: string;
  detail: string;
  rim: string;
};

const sw = { fill: "none", strokeWidth: 1.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/* ---------- Handguns ---------- */

function Pistol({
  p,
  front = 16,
  gripBottom = 158,
  hammer = false,
  comp = false,
  optic = false,
}: {
  p: Paint;
  front?: number;
  gripBottom?: number;
  hammer?: boolean;
  comp?: boolean;
  optic?: boolean;
}) {
  const gb = gripBottom;
  // Raked grip: both straps slant back toward the bottom (~18-20°).
  const frontBottom = 166 + (gb - 92) * 0.34;
  const backBottom = 229 + (gb - 72) * 0.21;
  const dust = comp ? front + 2 : front + 10;

  const slide = `M${front + 6} 30 H232 Q238 30 238 36 V62 Q238 66 234 66 H${front + 4} Q${front} 66 ${front} 62 V38 Q${front} 30 ${front + 6} 30 Z`;
  const frame = `M${dust} 66 H156 V82 H${dust + 10} Q${dust} 82 ${dust} 74 Z`;
  const tang = hammer ? 240 : 230;
  const grip = `M154 66 H${tang} Q${tang + 8} 66 ${tang + 9} 74 Q${tang + 4} 78 ${tang - 2} 80 L${backBottom} ${gb - 7} Q${backBottom + 1} ${gb} ${backBottom - 7} ${gb} H${frontBottom + 7} Q${frontBottom} ${gb} ${frontBottom - 1} ${gb - 7} L163 98 Q160 86 154 82 Z`;
  const guard =
    "M94 80 H160 V122 H112 Q94 122 94 104 Z M103 80 H153 V113 H116 Q103 113 103 100 Z";

  return (
    <g>
      <path d={grip} fill={p.metal} />
      <path d={frame} fill={p.metal} />
      <path d={guard} fill={p.metal} fillRule="evenodd" />
      <path d="M128 82 Q121 95 126 108 H131 Q128 95 134 82 Z" fill={p.metal} />
      <path d={slide} fill={p.metal} />
      {hammer && <path d="M234 40 L247 29 Q252 26 252 32 L243 50 Z" fill={p.metal} />}
      {comp && (
        <path
          d={`M${frontBottom - 6} ${gb - 4} H${backBottom + 6} V${gb + 4} H${frontBottom - 6} Z`}
          fill={p.metal}
        />
      )}
      <rect x={front + 8} y={24} width={7} height={6} rx={1} fill={p.metal} />
      {optic ? (
        <g>
          <path d="M176 30 V20 Q176 14 182 14 H204 L214 24 V30 Z" fill={p.metal} />
          <path d="M184 18 H202 L208 24" stroke={p.detail} {...sw} />
          <circle cx="197" cy="22" r="1.6" fill="#F97316" />
        </g>
      ) : (
        <rect x={214} y={23} width={14} height={7} rx={1} fill={p.metal} />
      )}
      {/* details */}
      <path d={`M${front + 6} 31.2 H232`} stroke={p.rim} {...sw} />
      <path d={`M${front} 66 H238`} stroke={p.detail} {...sw} />
      <rect x="124" y="37" width="38" height="13" rx="2" stroke={p.detail} {...sw} />
      <path
        d="M200 37 V59 M205 37 V59 M210 37 V59 M215 37 V59 M220 37 V59 M225 37 V59"
        stroke={p.detail}
        {...sw}
      />
      <rect x="133" y="66.5" width="20" height="4" rx="1" stroke={p.detail} {...sw} />
      <path
        d={`M${dust + 16} 70 V78 M${dust + 26} 70 V78 M${dust + 36} 70 V78`}
        stroke={p.detail}
        {...sw}
      />
      <path
        d={`M180 100 L${frontBottom + 12} ${gb - 16} M194 98 L${frontBottom + 26} ${gb - 16} M208 96 L${frontBottom + 40} ${gb - 16}`}
        stroke={p.detail}
        strokeDasharray="1.4 3.6"
        {...sw}
      />
      <rect
        x={frontBottom + 3}
        y={gb - 3}
        width={backBottom - frontBottom - 8}
        height={5}
        rx={2}
        fill={p.detail}
      />
    </g>
  );
}

/* ---------- Long guns ---------- */

function RifleAR({ p }: { p: Paint }) {
  return (
    <g>
      <path d="M8 74 H34 V86 H8 Q6 86 6 84 V76 Q6 74 8 74 Z" fill={p.metal} />
      <rect x="32" y="77" width="64" height="6" fill={p.metal} />
      <rect x="94" y="64" width="172" height="30" rx="4" fill={p.metal} />
      <rect x="94" y="57" width="262" height="7" rx="1" fill={p.metal} />
      <path d="M264 64 H354 V94 H264 Z" fill={p.metal} />
      <rect x="352" y="58" width="16" height="6" rx="1" fill={p.metal} />
      <path d="M268 94 H356 Q360 94 360 100 V108 H306 V118 H276 V106 Q268 104 268 98 Z" fill={p.metal} />
      <path
        d="M278 118 H304 Q302 146 294 172 Q293 176 288 175 L272 172 Q268 171 269 167 Q277 146 278 118 Z"
        fill={p.metal}
      />
      <path d="M306 110 V120 Q306 125 312 125 H336 L342 108" stroke={p.metal} strokeWidth="4" fill="none" />
      <path d="M318 108 Q315 115 318 121 H321 Q320 114 322 108 Z" fill={p.metal} />
      <path d="M334 106 H356 L368 152 Q369 158 363 158 H352 Q347 158 346 153 Z" fill={p.metal} />
      <rect x="358" y="72" width="66" height="13" rx="2" fill={p.metal} />
      <path d="M414 62 H484 Q500 62 503 78 L508 128 Q509 136 500 136 H486 Q478 136 477 128 L472 102 H414 Z" fill={p.metal} />
      {/* details */}
      <path d="M96 57.8 H354" stroke={p.detail} strokeDasharray="3 3" {...sw} />
      <path d="M94 58.6 H356" stroke={p.rim} {...sw} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={106 + i * 26} y={80} width={14} height={5} rx={2.5} stroke={p.detail} {...sw} />
      ))}
      <rect x="286" y="70" width="34" height="12" rx="2" stroke={p.detail} {...sw} />
      <circle cx="344" cy="86" r="4.5" stroke={p.detail} {...sw} />
      <path d="M264 94 H356" stroke={p.detail} {...sw} />
      <path d="M282 128 L300 130 M281 140 L298 143 M279 152 L295 156" stroke={p.detail} {...sw} />
      <path d="M420 72 H470 M478 70 Q494 70 496 86" stroke={p.detail} {...sw} />
    </g>
  );
}

function RifleBolt({ p }: { p: Paint }) {
  return (
    <g>
      <rect x="6" y="68" width="26" height="14" rx="2" fill={p.metal} />
      <path d="M30 70.5 H250 V79.5 H30 Z" fill={p.metal} />
      <path d="M220 66 H316 L322 98 H232 Q222 98 220 88 Z" fill={p.metal} />
      <rect x="296" y="58" width="104" height="22" rx="3" fill={p.metal} />
      <rect x="300" y="52" width="96" height="6" rx="1" fill={p.metal} />
      {/* scope */}
      <rect x="258" y="29" width="42" height="24" rx="4" fill={p.metal} />
      <rect x="298" y="35" width="122" height="11" rx="5" fill={p.metal} />
      <rect x="418" y="31" width="30" height="20" rx="4" fill={p.metal} />
      <rect x="346" y="25" width="14" height="10" rx="2" fill={p.metal} />
      <rect x="318" y="45" width="10" height="8" fill={p.metal} />
      <rect x="388" y="45" width="10" height="8" fill={p.metal} />
      <path d="M390 72 L400 92" stroke={p.metal} strokeWidth="4" strokeLinecap="round" />
      <circle cx="402" cy="96" r="7" fill={p.metal} />
      <path
        d="M316 66 H410 Q424 66 434 72 L536 78 Q546 79 546 90 V140 Q546 148 538 148 H524 Q498 128 462 116 L432 112 Q418 112 412 124 Q404 136 394 128 L382 98 H322 Z"
        fill={p.metal}
      />
      <rect x="342" y="98" width="30" height="16" rx="2" fill={p.metal} />
      <path d="M376 98 V106 Q376 112 384 112 H396" stroke={p.metal} strokeWidth="4" fill="none" />
      {/* details */}
      <path d="M300 52.8 H396" stroke={p.detail} strokeDasharray="3 3" {...sw} />
      <path d="M262 41 H296 M422 41 H444" stroke={p.detail} {...sw} />
      <path d="M440 84 L534 88 M430 98 Q470 104 520 124" stroke={p.detail} {...sw} />
      <path d="M30 71.6 H250" stroke={p.rim} {...sw} />
    </g>
  );
}

function RifleLever({ p }: { p: Paint }) {
  return (
    <g>
      <rect x="10" y="60" width="292" height="10" rx="1" fill={p.metal} />
      <rect x="40" y="72" width="262" height="8" rx="4" fill={p.metal} />
      <rect x="18" y="54" width="5" height="6" fill={p.metal} />
      <rect x="200" y="58" width="6" height="24" rx="1" fill={p.metal} />
      <path d="M206 64 H300 V88 H214 Q206 88 206 80 Z" fill={p.wood} />
      <path d="M300 56 H372 Q376 56 376 60 V96 H306 Q300 96 300 90 Z" fill={p.brass} />
      <path d="M368 56 L376 44 Q379 41 381 45 L376 58 Z" fill={p.metal} />
      <path
        d="M318 96 H366 Q370 96 370 100 L372 120 Q372 132 360 132 H332 Q320 132 318 120 Z M326 100 H362 L364 118 Q364 124 358 124 H334 Q328 124 327 118 Z"
        fill={p.metal}
        fillRule="evenodd"
      />
      <path d="M346 98 Q343 106 346 114 H349 Q347 106 350 98 Z" fill={p.metal} />
      <path d="M374 60 Q430 62 540 72 Q550 73 550 84 V128 Q550 138 540 137 Q470 120 414 106 L374 98 Z" fill={p.wood} />
      <rect x="544" y="72" width="8" height="64" rx="2" fill={p.brass} />
      {/* details */}
      <path d="M10 65 H302" stroke={p.detail} {...sw} />
      <path d="M312 66 H366 M312 86 H366" stroke="rgba(9,8,7,0.25)" {...sw} />
      <path d="M392 78 Q460 84 536 90 M400 92 Q470 100 534 112" stroke="rgba(9,8,7,0.22)" {...sw} />
      <path d="M10 60.8 H302" stroke={p.rim} {...sw} />
    </g>
  );
}

function RifleRimfire({ p }: { p: Paint }) {
  return (
    <g>
      <rect x="10" y="66" width="230" height="9" rx="1" fill={p.metal} />
      <rect x="16" y="59" width="5" height="7" fill={p.metal} />
      <path d="M168 66 H290 V92 H186 Q170 92 168 80 Z" fill={p.wood} />
      <rect x="180" y="62" width="8" height="30" rx="1" fill={p.metal} />
      <rect x="282" y="54" width="80" height="30" rx="4" fill={p.metal} />
      <rect x="290" y="50" width="64" height="4" rx="1" fill={p.metal} />
      <rect x="300" y="84" width="24" height="12" rx="2" fill={p.metal} />
      <path
        d="M330 92 H366 V112 H346 Q330 112 330 100 Z M336 92 H360 V106 H348 Q336 106 336 98 Z"
        fill={p.metal}
        fillRule="evenodd"
      />
      <path d="M346 94 Q343 100 346 106 H349 Q347 100 350 94 Z" fill={p.metal} />
      <path
        d="M362 60 Q400 62 480 70 Q490 71 490 82 V124 Q490 134 480 133 Q430 118 400 108 Q384 104 376 112 Q368 120 360 110 L350 86 Z"
        fill={p.wood}
      />
      <rect x="484" y="70" width="6" height="62" rx="2" fill={p.metal} />
      {/* details */}
      <path d="M290 51.2 H354" stroke={p.detail} strokeDasharray="2.5 2.5" {...sw} />
      <path d="M288 70 H356" stroke={p.detail} {...sw} />
      <path d="M392 80 Q440 86 482 92 M404 98 Q446 106 478 118" stroke="rgba(9,8,7,0.2)" {...sw} />
      <path d="M10 66.8 H240" stroke={p.rim} {...sw} />
    </g>
  );
}

function ShotgunPump({ p }: { p: Paint }) {
  return (
    <g>
      <rect x="10" y="53" width="330" height="4" fill={p.metal} />
      <rect x="10" y="58" width="330" height="9" rx="1" fill={p.metal} />
      <circle cx="14" cy="51" r="2.5" fill={p.brass} />
      <rect x="100" y="69" width="240" height="10" rx="5" fill={p.metal} />
      <rect x="94" y="68" width="10" height="12" rx="2" fill={p.metal} />
      <path d="M150 64 H272 Q278 64 278 70 V88 Q278 94 272 94 H156 Q150 94 150 88 Z" fill={p.wood} />
      <path d="M338 54 H428 Q432 54 432 58 V98 H344 Q338 98 338 92 Z" fill={p.metal} />
      <rect x="424" y="49" width="10" height="5" rx="1" fill={p.metal} />
      <path
        d="M372 96 H410 V118 H388 Q372 118 372 106 Z M378 96 H404 V112 H390 Q378 112 378 104 Z"
        fill={p.metal}
        fillRule="evenodd"
      />
      <path d="M390 98 Q387 105 390 112 H393 Q391 105 394 98 Z" fill={p.metal} />
      <path
        d="M432 58 Q480 62 588 74 Q598 75 598 86 V130 Q598 140 588 139 Q520 120 470 108 Q450 104 440 112 Q430 120 424 108 L420 98 Z"
        fill={p.wood}
      />
      <rect x="592" y="74" width="7" height="66" rx="2" fill={p.detail} />
      {/* details */}
      <path d="M12 53.6 H338" stroke={p.detail} strokeDasharray="2 6" {...sw} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <path key={i} d={`M${166 + i * 12} 68 V90`} stroke="rgba(9,8,7,0.3)" {...sw} />
      ))}
      <path d="M346 64 H424 M346 88 H424" stroke={p.detail} {...sw} />
      <path d="M456 84 Q520 92 584 100" stroke="rgba(9,8,7,0.2)" {...sw} />
      <path d="M10 58.8 H340" stroke={p.rim} {...sw} />
    </g>
  );
}

function ShotgunSemi({ p }: { p: Paint }) {
  return (
    <g>
      <rect x="10" y="64" width="244" height="9" rx="1" fill={p.metal} />
      <rect x="16" y="56" width="6" height="8" fill={p.metal} />
      <rect x="60" y="75" width="194" height="11" rx="5" fill={p.metal} />
      <path d="M150 62 H262 V96 H158 Q150 96 150 88 Z" fill={p.metal} />
      <path d="M260 56 H356 V96 H266 Q260 96 260 90 Z" fill={p.metal} />
      <rect x="264" y="50" width="88" height="6" rx="1" fill={p.metal} />
      <circle cx="344" cy="42" r="7" stroke={p.metal} strokeWidth="3" fill="none" />
      <path
        d="M300 96 H336 V118 H316 Q300 118 300 106 Z M306 96 H330 V112 H318 Q306 112 306 104 Z"
        fill={p.metal}
        fillRule="evenodd"
      />
      <path d="M316 98 Q313 105 316 112 H319 Q317 105 320 98 Z" fill={p.metal} />
      <path d="M330 96 H352 L364 140 Q365 146 359 146 H348 Q343 146 342 141 Z" fill={p.metal} />
      <rect x="352" y="68" width="70" height="12" rx="2" fill={p.metal} />
      <path d="M412 58 H496 Q512 58 515 74 L520 126 Q521 134 512 134 H498 Q490 134 489 126 L484 98 H412 Z" fill={p.metal} />
      {/* details */}
      <path d="M264 50.8 H352" stroke={p.detail} strokeDasharray="3 3" {...sw} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${168 + i * 14} 70 V90`} stroke={p.detail} {...sw} />
      ))}
      <path d="M270 66 H350 M260 96 H356" stroke={p.detail} {...sw} />
      <path d="M424 70 H480 M488 68 Q506 68 508 86" stroke={p.detail} {...sw} />
      <path d="M10 64.8 H254" stroke={p.rim} {...sw} />
    </g>
  );
}

/* ---------- Optics ---------- */

function OpticReflex({ p }: { p: Paint }) {
  return (
    <g>
      <rect x="10" y="120" width="200" height="10" rx="2" fill={p.detail} />
      <path
        d="M24 120 H196 Q204 120 204 112 V88 L172 32 Q168 26 160 26 H60 Q52 26 48 32 L16 88 V112 Q16 120 24 120 Z M66 42 H154 L182 88 V104 H38 V88 Z"
        fill={p.metal}
        fillRule="evenodd"
      />
      <path d="M66 42 H154 L182 88 V104 H38 V88 Z" fill={p.glass} />
      <rect x="6" y="94" width="10" height="13" rx="2" fill={p.metal} />
      <rect x="204" y="94" width="10" height="13" rx="2" fill={p.metal} />
      <circle cx="110" cy="74" r="10" fill="rgba(249,115,22,0.22)" />
      <circle cx="110" cy="74" r="17" fill="none" stroke="#F97316" strokeWidth="1.6" opacity="0.8" />
      <circle cx="110" cy="74" r="3.4" fill="#F97316" />
      <path d="M60 36 H160" stroke={p.rim} {...sw} />
      <path d="M24 112 H196" stroke={p.detail} {...sw} />
    </g>
  );
}

function OpticLPVO({ p }: { p: Paint }) {
  return (
    <g>
      <path d="M44 50 H104 L114 62 V84 L104 94 H44 Q38 94 38 88 V56 Q38 50 44 50 Z" fill={p.metal} />
      <rect x="110" y="62" width="196" height="22" rx="3" fill={p.metal} />
      <path d="M300 56 H368 Q378 56 378 66 V82 Q378 92 368 92 H300 L292 84 V64 Z" fill={p.metal} />
      <rect x="330" y="43" width="6" height="14" rx="2" fill={p.metal} />
      <rect x="194" y="36" width="34" height="10" rx="3" fill={p.metal} />
      <rect x="198" y="44" width="26" height="18" fill={p.metal} />
      <circle cx="211" cy="73" r="13" fill={p.metal} />
      <circle cx="211" cy="73" r="8" stroke={p.detail} {...sw} />
      <rect x="246" y="45" width="22" height="18" rx="3" fill={p.metal} />
      <rect x="150" y="58" width="14" height="30" rx="2" fill={p.metal} />
      <rect x="262" y="58" width="14" height="30" rx="2" fill={p.metal} />
      <rect x="140" y="92" width="150" height="10" rx="2" fill={p.metal} />
      <rect x="180" y="102" width="70" height="10" rx="2" fill={p.metal} />
      <path d="M46 72 H104" stroke="rgba(249,115,22,0.6)" strokeWidth="1.2" />
      <path d="M310 64 V84 M318 62 V86 M326 62 V86 M334 62 V86" stroke={p.detail} {...sw} />
      <path d="M110 63.2 H306" stroke={p.rim} {...sw} />
      <path d="M196 39 H226" stroke={p.detail} {...sw} />
    </g>
  );
}

/* ---------- Ammunition ---------- */

function AmmoPistol({ p }: { p: Paint }) {
  const xs = [42, 88, 134, 180];
  return (
    <g>
      <ellipse cx="130" cy="136" rx="108" ry="6" fill="rgba(0,0,0,0.25)" />
      {xs.map((x) => (
        <g key={x}>
          <path d={`M${x} 70 V58 Q${x} 34 ${x + 16} 32 Q${x + 32} 34 ${x + 32} 58 V70 Z`} fill={p.copper} />
          <rect x={x} y={70} width={32} height={58} fill={p.brass} />
          <rect x={x - 1} y={126} width={34} height={7} rx={1} fill={p.brass} />
          <path d={`M${x} 121 H${x + 32}`} stroke="rgba(9,8,7,0.35)" {...sw} />
          <path d={`M${x + 6} 74 V118`} stroke="rgba(255,255,255,0.35)" {...sw} />
        </g>
      ))}
    </g>
  );
}

function AmmoRifle({ p }: { p: Paint }) {
  const xs = [34, 74, 114, 154, 194];
  return (
    <g>
      <ellipse cx="130" cy="138" rx="112" ry="6" fill="rgba(0,0,0,0.25)" />
      {xs.map((x) => (
        <g key={x}>
          <path d={`M${x + 6} 40 V30 Q${x + 8} 14 ${x + 13} 6 Q${x + 18} 14 ${x + 20} 30 V40 Z`} fill={p.copper} />
          <path d={`M${x} 132 V62 L${x + 6} 50 V40 H${x + 20} V50 L${x + 26} 62 V132 Z`} fill={p.brass} />
          <rect x={x - 1} y={128} width={28} height={6} rx={1} fill={p.brass} />
          <path d={`M${x} 124 H${x + 26}`} stroke="rgba(9,8,7,0.35)" {...sw} />
          <path d={`M${x + 5} 66 V120`} stroke="rgba(255,255,255,0.35)" {...sw} />
        </g>
      ))}
    </g>
  );
}

function AmmoRimfire({ p }: { p: Paint }) {
  const xs = [38, 64, 90, 116, 142, 168, 194];
  return (
    <g>
      <ellipse cx="130" cy="137" rx="108" ry="5" fill="rgba(0,0,0,0.25)" />
      {xs.map((x) => (
        <g key={x}>
          <path d={`M${x + 1} 96 V88 Q${x + 1} 78 ${x + 8} 76 Q${x + 15} 78 ${x + 15} 88 V96 Z`} fill={p.copper} />
          <rect x={x} y={96} width={16} height={34} fill={p.brass} />
          <rect x={x - 2} y={128} width={20} height={5} rx={1} fill={p.brass} />
          <path d={`M${x + 4} 99 V124`} stroke="rgba(255,255,255,0.35)" {...sw} />
        </g>
      ))}
    </g>
  );
}

const VIEWBOX: Record<ArtKind, string> = {
  "pistol-compact": "0 0 260 170",
  "pistol-subcompact": "0 0 260 170",
  "pistol-full": "0 0 260 170",
  "pistol-competition": "0 0 260 170",
  "rifle-ar": "0 0 520 180",
  "rifle-bolt": "0 0 560 170",
  "rifle-lever": "0 0 560 150",
  "rifle-rimfire": "0 0 500 150",
  "shotgun-pump": "0 0 604 150",
  "shotgun-semi": "0 0 530 160",
  "optic-reflex": "0 0 220 140",
  "optic-lpvo": "0 0 420 130",
  "ammo-pistol": "0 0 260 150",
  "ammo-rifle": "0 0 260 150",
  "ammo-rimfire": "0 0 260 150",
};

function Shape({ kind, p }: { kind: ArtKind; p: Paint }) {
  switch (kind) {
    case "pistol-compact":
      return <Pistol p={p} front={16} gripBottom={158} optic />;
    case "pistol-subcompact":
      return <Pistol p={p} front={48} gripBottom={140} optic />;
    case "pistol-full":
      return <Pistol p={p} front={8} gripBottom={162} />;
    case "pistol-competition":
      return <Pistol p={p} front={4} gripBottom={160} hammer comp />;
    case "rifle-ar":
      return <RifleAR p={p} />;
    case "rifle-bolt":
      return <RifleBolt p={p} />;
    case "rifle-lever":
      return <RifleLever p={p} />;
    case "rifle-rimfire":
      return <RifleRimfire p={p} />;
    case "shotgun-pump":
      return <ShotgunPump p={p} />;
    case "shotgun-semi":
      return <ShotgunSemi p={p} />;
    case "optic-reflex":
      return <OpticReflex p={p} />;
    case "optic-lpvo":
      return <OpticLPVO p={p} />;
    case "ammo-pistol":
      return <AmmoPistol p={p} />;
    case "ammo-rifle":
      return <AmmoRifle p={p} />;
    case "ammo-rimfire":
      return <AmmoRimfire p={p} />;
  }
}

export default function Silhouette({
  kind,
  tone = "light",
  className = "",
  label,
}: {
  kind: ArtKind;
  tone?: Tone;
  className?: string;
  /** Accessible description; omit to mark the art decorative. */
  label?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (name: string) => `${name}-${uid}`;
  const light = tone === "light";

  const paint: Paint = {
    metal: `url(#${id("metal")})`,
    brass: `url(#${id("brass")})`,
    copper: `url(#${id("copper")})`,
    wood: `url(#${id("wood")})`,
    glass: `url(#${id("glass")})`,
    detail: light ? "rgba(9,8,7,0.4)" : "rgba(244,237,226,0.28)",
    rim: light ? "rgba(255,255,255,0.7)" : "rgba(244,237,226,0.18)",
  };

  return (
    <svg
      viewBox={VIEWBOX[kind]}
      className={className}
      preserveAspectRatio="xMidYMid meet"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <linearGradient id={id("metal")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={light ? "#F6F0E6" : "#40372E"} />
          <stop offset="0.55" stopColor={light ? "#D6CCBD" : "#2A241E"} />
          <stop offset="1" stopColor={light ? "#A99E8F" : "#14110E"} />
        </linearGradient>
        <linearGradient id={id("brass")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9A6D12" />
          <stop offset="0.35" stopColor="#F6D57E" />
          <stop offset="0.7" stopColor="#C9971F" />
          <stop offset="1" stopColor="#8A6414" />
        </linearGradient>
        <linearGradient id={id("copper")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7A4022" />
          <stop offset="0.4" stopColor="#F0B08A" />
          <stop offset="1" stopColor="#8E4E2C" />
        </linearGradient>
        <linearGradient id={id("wood")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B57A4E" />
          <stop offset="1" stopColor="#6B3F24" />
        </linearGradient>
        <linearGradient id={id("glass")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgba(249,115,22,0.16)" />
          <stop offset="0.6" stopColor="rgba(20,17,14,0.55)" />
          <stop offset="1" stopColor="rgba(245,158,11,0.18)" />
        </linearGradient>
      </defs>
      <Shape kind={kind} p={paint} />
    </svg>
  );
}
