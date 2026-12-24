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

/* Navigation and numbers: thin ink lines, like the landing page's example screen. */
const thin = (d: string) =>
  function Icon({ size = 24, className }: IconProps) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
        <path d={d} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  };

export const LearnIcon = thin("M12 6.5C10 5 7 4.5 3.5 4.5V18c3.5 0 6.5.5 8.5 2 2-1.5 5-2 8.5-2V4.5C17 4.5 14 5 12 6.5zV20");
export const ScheduleIcon = thin("M6 5h12a2.5 2.5 0 0 1 2.5 2.5V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18V7.5A2.5 2.5 0 0 1 6 5zM3.5 10h17M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01");
export const HomeworkIcon = thin("M19 9.5V6a2.5 2.5 0 0 0-2.5-2.5h-9A2.5 2.5 0 0 0 5 6v12a2.5 2.5 0 0 0 2.5 2.5H10M9 8h6M9 12h3M13.5 20.5l.6-2.9 5.2-5.2 2.3 2.3-5.2 5.2z");
export const GradesIcon = thin("M12 3.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zM8.5 13.5 7 21l5-2.5L17 21l-1.5-7.5");
export const AttendanceIcon = thin("M20.3 10.5A8.5 8.5 0 1 1 15.5 4.2M8.5 11.5l3 3 9-9.5");
export const NewsIcon = thin("M4 10v4a1.5 1.5 0 0 0 1.5 1.5H8L17.5 20V4L8 8.5H5.5A1.5 1.5 0 0 0 4 10zM8 15.5V19a1.5 1.5 0 0 0 3 0v-2M21 10v4");
export const CanteenIcon = thin("M12 8c-1.5-1-3-1.3-4.5-.8C4.8 8 4 10.5 4.3 13c.4 3.5 2.7 7.5 5 7.5 1 0 1.7-.5 2.7-.5s1.7.5 2.7.5c2.3 0 4.6-4 5-7.5.3-2.5-.5-5-3.2-5.8C15 6.7 13.5 7 12 8zc0-2.5 1-4.5 3.5-5");
export const SupportIcon = thin("M20.5 11.5c0 4.1-3.8 7.5-8.5 7.5-1 0-2-.2-2.9-.4l-4.6 1.9 1.2-3.7c-1.4-1.4-2.2-3.2-2.2-5.3C3.5 7.4 7.3 4 12 4s8.5 3.4 8.5 7.5zM12 15c-4-2.6-2.8-5.7-1.2-5.7.7 0 1.2.6 1.2 1.2 0-.6.5-1.2 1.2-1.2 1.6 0 2.8 3.1-1.2 5.7z");
export const FlameIcon = thin("M12 3c.5 3 5.5 5 5.5 10.5a5.5 5.5 0 0 1-11 0c0-2.3 1-3.7 2-5 .8.6 1.3 1.3 1.5 2.3C11.5 9 12.3 6.5 12 3z");
export const StarIcon = thin("m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z");
export const WalletIcon = thin("M18.5 8V6A1.5 1.5 0 0 0 17 4.5H6A2.5 2.5 0 0 0 3.5 7v10.5A2.5 2.5 0 0 0 6 20h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 19 8H5M16.5 14h.01");

/** The Raiz wordmark, in the colour of the text around it. */
export function Wordmark({ height = 24, className }: { height?: number; className?: string }) {
  return (
    <svg viewBox="0 0 748 200" width={height * 3.74} height={height} fill="currentColor" className={className} role="img" aria-label="Raiz">
      <path d="M0 0H124A60 60 0 0 1 124 120H120A80 80 0 0 1 200 200H120A40 40 0 0 0 80 160V200H0Z" />
      <path d="M422 0V200H358A40 40 0 0 0 278 200H222A200 200 0 0 1 422 0Z" />
      <path d="M490 0A40 40 0 0 1 490 80A40 40 0 0 1 490 0ZM450 100H530V200H450Z" />
      <path d="M558 0H748A126 126 0 0 1 650 122.7H748V200H558A126 126 0 0 1 656 77.3H558Z" />
    </svg>
  );
}

/* Drawn in the colour of the text around them. */
export const GlyphStar = icon(<path d="m16 5 3.4 7 7.6 1.1-5.5 5.4 1.3 7.6L16 22.5l-6.8 3.6 1.3-7.6L5 13.1l7.6-1.1z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />);
export const GlyphCheck = icon(<path d="m7 17 6 6L25 10" {...line} strokeWidth={5} />);
export const GlyphPencil = icon(<path d="m6 26 1.5-6.5L20 7l5 5-12.5 12.5z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />);
export const GlyphTrophy = icon(
  <>
    <path d="M9 5h14v8a7 7 0 0 1-14 0z" fill="currentColor" />
    <path d="M9 8H5q0 7 5 7M23 8h4q0 7-5 7" fill="none" stroke="currentColor" strokeWidth="2.5" />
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
      <path d="M7 27q3-9 10-6 4-8 12-4 6-6 12 0 9-3 10 5 7 0 6 7z" fill="#9bd8a9" />
      <circle cx="19" cy="24" r="7" fill="#a8734a" />
      <circle cx="34" cy="22" r="7.5" fill="#a8734a" />
      <circle cx="47" cy="25" r="6" fill="#ea7d61" />
      <path d="M4 28q0-2 2-2h52q2 0 2 2c0 16-12 28-28 28S4 44 4 28z" fill="#ecc48a" />
      <path d="M12 34q3 13 15 16" stroke="#fbe3bd" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <circle cx="42" cy="38" r="2.5" fill="#d9a25f" />
      <circle cx="34" cy="45" r="2" fill="#d9a25f" />
      <circle cx="49" cy="33" r="1.8" fill="#d9a25f" />
    </>
  ),
  pie: (
    <>
      <path d="M6 44 32 12l26 32q0 6-6 6H12q-6 0-6-6z" fill="#e2a24a" />
      <path d="M14 42 32 20l18 22z" fill="#ffe08a" />
      <circle cx="28" cy="36" r="3" fill="#fff6d6" />
      <circle cx="37" cy="37" r="2.5" fill="#fff6d6" />
      <circle cx="32" cy="29" r="2" fill="#fff6d6" />
    </>
  ),
  salad: (
    <>
      <circle cx="21" cy="25" r="10" fill="#6fb884" />
      <circle cx="42" cy="24" r="11" fill="#9bd8a9" />
      <circle cx="32" cy="20" r="9" fill="#bfe6c8" />
      <circle cx="26" cy="27" r="5" fill="#ea7d61" />
      <circle cx="41" cy="28" r="4" fill="#f7d868" />
      <path d="M6 30h52q0 24-26 24T6 30z" fill="#8dcbe8" />
      <path d="M13 37q3 10 12 12" stroke="#d1eef9" strokeWidth="3" strokeLinecap="round" fill="none" />
    </>
  ),
  juice: (
    <>
      <path d="m37 18 5-14 8 2" stroke="#93adf0" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M14 16h36l-4 38q-.5 4-4 4H22q-3.5 0-4-4z" fill="#e6f1f5" />
      <path d="M16 26h32l-3 26q-.4 3-3 3H22q-2.6 0-3-3z" fill="#f9b46c" />
      <circle cx="16" cy="18" r="9" fill="#fccf95" />
      <path d="M16 11v14M9 18h14" stroke="#f9b46c" strokeWidth="2" />
    </>
  ),
  water: (
    <>
      <rect x="25" y="4" width="14" height="8" rx="2" fill="#4c93b8" />
      <path d="M26 12h12q0 5 6 9v33q0 5-5 5H25q-5 0-5-5V21q6-4 6-9z" fill="#bfe4f8" />
      <path d="M20 32h24v14H20z" fill="#8dcbe8" />
      <path d="M32 34q5 6 0 9-5-3 0-9z" fill="#fff" />
    </>
  ),
  fruit: (
    <>
      <path d="M32 20c10-8 24-2 24 12 0 14-10 26-17 26-3 0-4-1.5-7-1.5S28 58 25 58C18 58 8 46 8 32c0-14 14-20 24-12z" fill="#ea7d61" />
      <path d="M32 20q0-10 10-14 2 10-10 14z" fill="#4f9c66" />
      <path d="M17 32q0-6 6-8" stroke="#ffdbc5" strokeWidth="4" strokeLinecap="round" fill="none" />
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

/** Hudhud, the hoopoe: the student app's own mascot, cut from paper with a white edge like the landing page's collage. */
export function Hudhud({ size = 110, className }: IconProps) {
  const ink = "#030302";
  const feathers = [-62, -36, -10, 16, 42];
  const legs = "M50 114v11M66 114v11M44 126h12M60 126h12";
  const tail = "M84 86 114 110 98 118 74 104z";
  const body = "M28 82c0-16 8-24 8-38a22 22 0 0 1 44 0c0 12 14 22 14 42 0 20-14 32-34 32S28 104 28 82z";
  const beak = "M38 46Q20 46 6 60q18-6 34-4z";
  return (
    <svg viewBox="-6 -10 132 144" width={size} height={(size * 144) / 132} className={className} aria-hidden="true">
      <g fill="#fff" stroke="#fff" strokeWidth="9" strokeLinejoin="round" style={{ filter: "drop-shadow(0 3px 3px rgb(0 0 0 / 0.2))" }}>
        {feathers.map((angle) => <ellipse key={angle} cx="56" cy="18" rx="7" ry="17" transform={`rotate(${angle} 56 44)`} />)}
        <path d={tail} /><path d={body} /><path d={beak} />
      </g>
      <path d={legs} stroke={ink} strokeWidth="4" strokeLinecap="round" />
      <path d={tail} fill={ink} />
      <path d="M92 95l11 14" stroke="#fff" strokeWidth="5" />
      {feathers.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 56 44)`}>
          <ellipse cx="56" cy="18" rx="7" ry="17" fill="#ffb9a0" />
          <path d="M49.5 12a7 17 0 0 1 13 0q-6.5 4-13 0z" fill={ink} />
        </g>
      ))}
      <path d={body} fill="#ffb9a0" />
      <path d="M34 90c0-12 7-20 16-20s16 9 16 22-7 22-16 22-16-10-16-24z" fill="#ffe7da" />
      <path d="M68 74c14-4 28 6 26 26-14 4-28-4-26-26z" fill={ink} />
      <path d="M70 82q12-2 23 7M70 92q11-1 20 6" stroke="#fff" strokeWidth="4" fill="none" />
      <path d={beak} fill={ink} />
      <circle cx="50" cy="44" r="8" fill="#fff" />
      <circle cx="48" cy="45" r="4.5" fill={ink} />
    </svg>
  );
}
