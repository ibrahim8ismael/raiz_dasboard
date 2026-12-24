import type { ReactNode } from "react";
import type { MenuItem } from "@/lib/data";

type IconProps = { size?: number; className?: string };

const icon = (children: ReactNode) =>
  function Icon({ size = 32, className }: IconProps) {
    return (
      <svg viewBox="0 0 32 32" width={size} height={size} className={className} aria-hidden="true">
        {children}
      </svg>
    );
  };

const line = {
  fill: "none", stroke: "currentColor", strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round",
} as const;

/* Navigation: flat, in full colour. */
export const LearnIcon = icon(
  <>
    <path d="M3 8q7-3 13 1v18q-6-4-13-1z" fill="#43a800" />
    <path d="M29 8q-7-3-13 1v18q6-4 13-1z" fill="#6fce2e" />
    <path d="M7 13q3-1 5 0M7 18q3-1 5 0M25 13q-3-1-5 0M25 18q-3-1-5 0" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" />
  </>,
);
export const ScheduleIcon = icon(
  <>
    <rect x="4" y="6" width="24" height="22" rx="5" fill="#cfe9f9" />
    <path d="M4 14v-3a5 5 0 0 1 5-5h14a5 5 0 0 1 5 5v3z" fill="#0e8fd6" />
    <path d="M11 3.500v5M21 3.500v5" stroke="#0a6da3" strokeWidth="3" strokeLinecap="round" />
    <rect x="9" y="18" width="5" height="5" rx="1.500" fill="#0e8fd6" />
    <rect x="18" y="18" width="5" height="5" rx="1.500" fill="#7cc4ec" />
  </>,
);
export const HomeworkIcon = icon(
  <>
    <rect x="5" y="4" width="19" height="25" rx="4" fill="#e8590c" />
    <rect x="9" y="8" width="11" height="7" rx="2" fill="#ffd9c2" />
    <path d="m27.500 12 2 2-9 11-4 2 1-4.500z" fill="#ffc800" />
    <path d="m17.500 22.500-1 4.500 4-2z" fill="#5a3d00" />
  </>,
);
export const GradesIcon = icon(
  <>
    <path d="m10 18-3 12 9-4 9 4-3-12z" fill="#a62050" />
    <circle cx="16" cy="12" r="10" fill="#d6336c" />
    <path d="m16 6 1.900 3.800 4.200.6-3 3 .7 4.100-3.800-2-3.800 2 .7-4.100-3-3 4.200-.6z" fill="#ffd9e6" />
  </>,
);
export const AttendanceIcon = icon(
  <>
    <rect x="4" y="5" width="24" height="24" rx="6" fill="#ffc800" />
    <path d="m10.500 17.500 4 4 7.500-9" fill="none" stroke="#5a3d00" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </>,
);
export const NewsIcon = icon(
  <>
    <path d="M7 19h6l2 8a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2z" fill="#0a6da3" />
    <path d="M4 12a3 3 0 0 1 3-3h6v11H7a3 3 0 0 1-3-3z" fill="#7cc4ec" />
    <path d="M13 9 25 3v23l-12-6z" fill="#0e8fd6" />
    <path d="M28 11q2 3.500 0 7" fill="none" stroke="#ffc800" strokeWidth="3" strokeLinecap="round" />
  </>,
);
export const CanteenIcon = icon(
  <>
    <path d="M16 10c5-4 12-1 12 6 0 7-5 13-8.500 13-1.500 0-2-.8-3.500-.8s-2 .8-3.500.8C9 29 4 23 4 16c0-7 7-10 12-6z" fill="#e23b3b" />
    <path d="M16 10q0-5 5-7 1 5-5 7z" fill="#43a800" />
    <path d="M8.500 16q0-3 3-4" fill="none" stroke="#ffb3b3" strokeWidth="2.500" strokeLinecap="round" />
  </>,
);
export const SupportIcon = icon(
  <>
    <path d="M9 4h14a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6h-7l-7 5v-5a6 6 0 0 1-6-6v-8a6 6 0 0 1 6-6z" fill="#0c9a8d" />
    <path d="M16 20c-8-5-5-11-2-11 1.300 0 2 1 2 2 0-1 .7-2 2-2 3 0 6 6-2 11z" fill="#d5f5f1" />
  </>,
);

/* The three numbers at the top of the screen. */
export const FlameIcon = icon(
  <>
    <path d="M17 2c2 5 9 8 9 17a10 10 0 0 1-20 0c0-4 2-6 3-9 2 1 3 2 3 4 3-3 5-7 5-12z" fill="#f0700f" />
    <path d="M16 16c1 3 5 4 5 8a5 5 0 0 1-10 0c0-3 4-4 5-8z" fill="#ffc800" />
  </>,
);
export const StarIcon = icon(
  <path d="m16 3 4 8.200 9 1.300-6.500 6.300 1.500 9L16 23.500l-8 4.300 1.500-9L3 12.500l9-1.300z" fill="#ffc800" stroke="#ffc800" strokeWidth="2" strokeLinejoin="round" />,
);
export const WalletIcon = icon(
  <>
    <path d="M4 10a4 4 0 0 1 4-4h15v6H4z" fill="#327f00" />
    <rect x="4" y="9" width="24" height="18" rx="4" fill="#43a800" />
    <path d="M20 15h8v6h-8a3 3 0 0 1 0-6z" fill="#cdf0b0" />
    <circle cx="21" cy="18" r="1.500" fill="#327f00" />
  </>,
);

/* Drawn in the colour of the text around them. */
export const GlyphStar = icon(<path d="m16 5 3.400 7 7.600 1.100-5.500 5.400 1.300 7.600L16 22.500l-6.800 3.600 1.300-7.600L5 13.100l7.600-1.100z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />);
export const GlyphCheck = icon(<path d="m7 17 6 6L25 10" {...line} strokeWidth={5} />);
export const GlyphPencil = icon(<path d="m6 26 1.500-6.500L20 7l5 5-12.500 12.500z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />);
export const GlyphTrophy = icon(
  <>
    <path d="M9 5h14v8a7 7 0 0 1-14 0z" fill="currentColor" />
    <path d="M9 8H5q0 7 5 7M23 8h4q0 7-5 7" fill="none" stroke="currentColor" strokeWidth="2.500" />
    <path d="M14 19h4v4h4v4H10v-4h4z" fill="currentColor" />
  </>,
);
export const GlyphLock = icon(
  <>
    <rect x="7" y="14" width="18" height="13" rx="3" fill="currentColor" />
    <path d="M11 15v-4a5 5 0 0 1 10 0v4" {...line} strokeWidth={3.5} />
  </>,
);
export const GlyphClose = icon(<path d="m8 8 16 16M24 8 8 24" {...line} />);
export const GlyphBack = icon(<path d="M27 16H6m9-9-9 9 9 9" {...line} />);
export const GlyphList = icon(
  <>
    <path d="M13 8h13M13 16h13M13 24h13" {...line} />
    <path d="M6 8h.01M6 16h.01M6 24h.01" {...line} strokeWidth={5} />
  </>,
);
export const GlyphPerson = icon(
  <>
    <circle cx="16" cy="10" r="6" fill="currentColor" />
    <path d="M4 28a12 9 0 0 1 24 0z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </>,
);
export const GlyphMore = icon(
  <>
    <circle cx="7" cy="16" r="3" fill="currentColor" />
    <circle cx="16" cy="16" r="3" fill="currentColor" />
    <circle cx="25" cy="16" r="3" fill="currentColor" />
  </>,
);

const food: Record<MenuItem["drawing"], ReactNode> = {
  wrap: (
    <>
      <path d="M7 27q3-9 10-6 4-8 12-4 6-6 12 0 9-3 10 5 7 0 6 7z" fill="#6fce2e" />
      <circle cx="19" cy="24" r="7" fill="#8a5a24" />
      <circle cx="34" cy="22" r="7.500" fill="#8a5a24" />
      <circle cx="47" cy="25" r="6" fill="#e23b3b" />
      <path d="M4 28q0-2 2-2h52q2 0 2 2c0 16-12 28-28 28S4 44 4 28z" fill="#ecc48a" />
      <path d="M12 34q3 13 15 16" stroke="#fbe3bd" strokeWidth="3.500" strokeLinecap="round" fill="none" />
      <circle cx="42" cy="38" r="2.500" fill="#d9a25f" />
      <circle cx="34" cy="45" r="2" fill="#d9a25f" />
      <circle cx="49" cy="33" r="1.800" fill="#d9a25f" />
    </>
  ),
  pie: (
    <>
      <path d="M6 44 32 12l26 32q0 6-6 6H12q-6 0-6-6z" fill="#e2a24a" />
      <path d="M14 42 32 20l18 22z" fill="#ffe08a" />
      <circle cx="28" cy="36" r="3" fill="#fff6d6" />
      <circle cx="37" cy="37" r="2.500" fill="#fff6d6" />
      <circle cx="32" cy="29" r="2" fill="#fff6d6" />
    </>
  ),
  salad: (
    <>
      <circle cx="21" cy="25" r="10" fill="#57ad2b" />
      <circle cx="42" cy="24" r="11" fill="#6fce2e" />
      <circle cx="32" cy="20" r="9" fill="#8bdc50" />
      <circle cx="26" cy="27" r="5" fill="#e23b3b" />
      <circle cx="41" cy="28" r="4" fill="#ffc800" />
      <path d="M6 30h52q0 24-26 24T6 30z" fill="#0e8fd6" />
      <path d="M13 37q3 10 12 12" stroke="#7cc4ec" strokeWidth="3" strokeLinecap="round" fill="none" />
    </>
  ),
  juice: (
    <>
      <path d="m37 18 5-14 8 2" stroke="#d6336c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M14 16h36l-4 38q-.5 4-4 4H22q-3.500 0-4-4z" fill="#e6f1f5" />
      <path d="M16 26h32l-3 26q-.4 3-3 3H22q-2.600 0-3-3z" fill="#ff9d1c" />
      <circle cx="16" cy="18" r="9" fill="#ffb84d" />
      <path d="M16 11v14M9 18h14" stroke="#ff9d1c" strokeWidth="2" />
    </>
  ),
  water: (
    <>
      <rect x="25" y="4" width="14" height="8" rx="2" fill="#0a6da3" />
      <path d="M26 12h12q0 5 6 9v33q0 5-5 5H25q-5 0-5-5V21q6-4 6-9z" fill="#bfe4f8" />
      <path d="M20 32h24v14H20z" fill="#0e8fd6" />
      <path d="M32 34q5 6 0 9-5-3 0-9z" fill="#fff" />
    </>
  ),
  fruit: (
    <>
      <path d="M32 20c10-8 24-2 24 12 0 14-10 26-17 26-3 0-4-1.500-7-1.500S28 58 25 58C18 58 8 46 8 32c0-14 14-20 24-12z" fill="#e23b3b" />
      <path d="M32 20q0-10 10-14 2 10-10 14z" fill="#43a800" />
      <path d="M17 32q0-6 6-8" stroke="#ffb3b3" strokeWidth="4" strokeLinecap="round" fill="none" />
    </>
  ),
};

export function Food({ drawing, size = 72 }: { drawing: MenuItem["drawing"]; size?: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      {food[drawing]}
    </svg>
  );
}

/** Hudhud, the hoopoe: the School OS mascot, drawn for this app. */
export function Hudhud({ size = 110, className }: IconProps) {
  const feathers = [-62, -36, -10, 16, 42];
  return (
    <svg viewBox="0 0 120 130" width={size} height={(size * 130) / 120} className={className} aria-hidden="true">
      <path d="M48 116v9M64 116v9M42 126h11M58 126h11" stroke="#7a4a1c" strokeWidth="4" strokeLinecap="round" />
      <path d="M84 88 112 112 96 118 74 104z" fill="#2f3a2c" />
      <path d="M92 97l11 14" stroke="#fff" strokeWidth="5" />
      {feathers.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 56 44)`}>
          <ellipse cx="56" cy="18" rx="7" ry="17" fill="#f0a04b" />
          <path d="M49.500 12a7 17 0 0 1 13 0q-6.500 4-13 0z" fill="#2f3a2c" />
        </g>
      ))}
      <path d="M28 82c0-16 8-24 8-38a22 22 0 0 1 44 0c0 12 14 22 14 42 0 20-14 32-34 32S28 104 28 82z" fill="#f0a04b" />
      <path d="M34 90c0-12 7-20 16-20s16 9 16 22-7 22-16 22-16-10-16-24z" fill="#ffd9a8" />
      <path d="M68 74c14-4 28 6 26 26-14 4-28-4-26-26z" fill="#2f3a2c" />
      <path d="M70 82q12-2 23 7M70 92q11-1 20 6" stroke="#fff" strokeWidth="4" fill="none" />
      <path d="M38 46Q20 46 6 60q18-6 34-4z" fill="#5a4632" />
      <circle cx="50" cy="44" r="8" fill="#fff" />
      <circle cx="48" cy="45" r="4.500" fill="#2f3a2c" />
      <circle cx="46.500" cy="43" r="1.500" fill="#fff" />
    </svg>
  );
}
