import type { ArtworkId } from "@/content/merch/products";

const FOREST = "#1F3A2E";
const CREAM = "#F7F4EE";
const RUST = "#B55A2D";
const STONE = "#D6CEBE";

export function ProductArtwork({
  artwork,
  title,
}: {
  artwork: ArtworkId;
  title: string;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-stone-border bg-stone">
      <svg
        viewBox="0 0 320 220"
        role="img"
        aria-label={`${title} artwork`}
        className="h-auto w-full"
      >
        <rect width="320" height="220" fill={CREAM} />
        <rect x="16" y="16" width="288" height="188" fill="none" stroke={STONE} />
        {artwork === "field-point" ? <FieldPoint /> : null}
        {artwork === "versatile-hoodie" ? <VersatileHoodie /> : null}
        {artwork === "line-art-cap" ? <LineArtCap /> : null}
        {artwork === "zero-off-switch" ? <ZeroOffSwitch /> : null}
        {artwork === "waxed-hat" ? <WaxedHat /> : null}
        {artwork === "liver-roan" ? <LiverRoan /> : null}
        {artwork === "trail-pocket" ? <TrailPocket /> : null}
      </svg>
    </div>
  );
}

function FieldPoint() {
  return (
    <g fill="none" stroke={FOREST} strokeWidth="2">
      <path d="M78 138c18-28 46-46 78-48 22-2 40 8 58 22" />
      <path d="M214 112c10 4 18 14 20 26" />
      <circle cx="232" cy="108" r="3" fill={FOREST} />
      <path d="M96 150h92" />
      <text
        x="160"
        y="184"
        textAnchor="middle"
        fill={RUST}
        stroke="none"
        fontSize="14"
        fontFamily="Georgia, serif"
      >
        FIELD POINT
      </text>
    </g>
  );
}

function VersatileHoodie() {
  return (
    <g>
      <path
        d="M110 70h100l18 28v78H92V98z"
        fill="none"
        stroke={FOREST}
        strokeWidth="2"
      />
      <path d="M130 70c8-18 52-18 60 0" fill="none" stroke={FOREST} strokeWidth="2" />
      <text
        x="160"
        y="130"
        textAnchor="middle"
        fill={FOREST}
        fontSize="13"
        fontFamily="Georgia, serif"
      >
        VERSATILE
      </text>
      <text
        x="160"
        y="150"
        textAnchor="middle"
        fill={RUST}
        fontSize="11"
        fontFamily="Arial, sans-serif"
      >
        HUNTING DOG
      </text>
    </g>
  );
}

function LineArtCap() {
  return (
    <g fill="none" stroke={FOREST} strokeWidth="2">
      <path d="M78 128c20-36 144-36 164 0" />
      <path d="M70 130c30 10 150 10 180 0 8 10-8 22-90 22s-98-12-90-22z" />
      <path d="M128 96c10-16 28-22 46-16 8 10 6 22-4 28" />
      <circle cx="176" cy="92" r="2.5" fill={FOREST} />
    </g>
  );
}

function ZeroOffSwitch() {
  return (
    <g>
      <text
        x="160"
        y="108"
        textAnchor="middle"
        fill={FOREST}
        fontSize="20"
        fontFamily="Georgia, serif"
      >
        ZERO
      </text>
      <text
        x="160"
        y="136"
        textAnchor="middle"
        fill={RUST}
        fontSize="20"
        fontFamily="Georgia, serif"
      >
        OFF-SWITCH
      </text>
      <path d="M96 154h128" stroke={FOREST} strokeWidth="2" />
    </g>
  );
}

function WaxedHat() {
  return (
    <g fill="none" stroke={FOREST} strokeWidth="2">
      <path d="M92 118c12-28 124-28 136 0v18H92z" />
      <path d="M78 136h164c-10 16-154 16-164 0z" />
      <text
        x="160"
        y="176"
        textAnchor="middle"
        fill={RUST}
        stroke="none"
        fontSize="12"
        fontFamily="Arial, sans-serif"
      >
        UPLAND SEASON
      </text>
    </g>
  );
}

function LiverRoan() {
  return (
    <g>
      <circle cx="124" cy="112" r="28" fill="#6B3A2A" />
      <circle cx="196" cy="112" r="28" fill="#C8C2B6" stroke={FOREST} />
      <text
        x="160"
        y="170"
        textAnchor="middle"
        fill={FOREST}
        fontSize="13"
        fontFamily="Georgia, serif"
      >
        LIVER & ROAN
      </text>
    </g>
  );
}

function TrailPocket() {
  return (
    <g fill="none" stroke={FOREST} strokeWidth="2">
      <rect x="118" y="70" width="84" height="96" />
      <rect x="168" y="86" width="34" height="28" />
      <path d="M132 150h56" />
      <text
        x="160"
        y="188"
        textAnchor="middle"
        fill={RUST}
        stroke="none"
        fontSize="12"
        fontFamily="Arial, sans-serif"
      >
        TRAIL & FIELD
      </text>
    </g>
  );
}
