import { ReactNode, CSSProperties } from "react";

type IconProps = {
  size?: number;
  color?: string;
  stroke?: number;
  fill?: string;
  style?: CSSProperties;
};

function makeIcon(d: ReactNode, defaultStroke = 2) {
  return ({ size = 18, color = "currentColor", stroke = defaultStroke, fill = "none", style }: IconProps) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
    >
      {d}
    </svg>
  );
}

export const IconHome = makeIcon(
  <>
    <path d="M3 11.5L12 4l9 7.5" />
    <path d="M5 10v9.5a.5.5 0 0 0 .5.5H9v-6h6v6h3.5a.5.5 0 0 0 .5-.5V10" />
  </>
);
export const IconList = makeIcon(
  <>
    <path d="M8 6h13" />
    <path d="M8 12h13" />
    <path d="M8 18h13" />
    <circle cx="4" cy="6" r="1.5" />
    <circle cx="4" cy="12" r="1.5" />
    <circle cx="4" cy="18" r="1.5" />
  </>
);
export const IconTrophy = makeIcon(
  <>
    <path d="M7 4h10v4a5 5 0 0 1-10 0V4z" />
    <path d="M17 6h3v2a3 3 0 0 1-3 3" />
    <path d="M7 6H4v2a3 3 0 0 0 3 3" />
    <path d="M10 13v3a2 2 0 0 1-2 2h-1v2h10v-2h-1a2 2 0 0 1-2-2v-3" />
  </>
);
export const IconUser = makeIcon(
  <>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
  </>
);
export const IconPlus = makeIcon(<path d="M12 5v14M5 12h14" />, 2.4);
export const IconCheck = makeIcon(<path d="M5 12.5l4.5 4.5L19 7" />, 2.8);
export const IconBell = makeIcon(
  <>
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10.5 21a1.7 1.7 0 0 0 3 0" />
  </>
);
export const IconClock = makeIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </>
);
export const IconX = makeIcon(
  <>
    <path d="M6 6l12 12M18 6L6 18" />
  </>,
  2.4
);
export const IconEdit = makeIcon(
  <>
    <path d="M4 20h4l10-10-4-4L4 16v4z" />
    <path d="M14 6l4 4" />
  </>
);
export const IconTrash = makeIcon(
  <>
    <path d="M4 7h16M9 7V4h6v3" />
    <path d="M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13" />
  </>
);
export const IconSearch = makeIcon(
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="M21 21l-4.3-4.3" />
  </>
);
export const IconArrowLeft = makeIcon(
  <>
    <path d="M19 12H5" />
    <path d="M11 18l-6-6 6-6" />
  </>,
  2.2
);
export const IconChevronRight = makeIcon(<path d="M9 6l6 6-6 6" />, 2.2);
export const IconSparkles = makeIcon(
  <>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
    <path d="M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18" />
  </>
);
export const IconSun = makeIcon(
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5" />
  </>
);
export const IconMoon = makeIcon(<path d="M20 14.5A8 8 0 1 1 9.5 4 7 7 0 0 0 20 14.5z" />);
export const IconGlobe = makeIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" />
  </>
);
export const IconLogout = makeIcon(
  <>
    <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" />
    <path d="M10 17l-5-5 5-5" />
    <path d="M5 12h12" />
  </>
);
export const IconEye = makeIcon(
  <>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </>
);
export const IconCrown = makeIcon(
  <>
    <path d="M3 8l4 4 5-7 5 7 4-4-1 11H4z" />
    <path d="M4 19h16" />
  </>
);

// Custom flame
export const Flame = ({ size = 28, intense = false, style }: { size?: number; intense?: boolean; style?: CSSProperties }) => {
  const id = `flame-${size}-${intense ? "i" : "n"}`;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" style={{ overflow: "visible", ...style }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFD27A" />
          <stop offset="55%" stopColor="#FFB347" />
          <stop offset="100%" stopColor="#FF4D2E" />
        </linearGradient>
      </defs>
      <g
        style={{
          transformOrigin: "16px 24px",
          animation: `${intense ? "flicker-fast" : "flicker"} ${intense ? "0.6s" : "1.4s"} ease-in-out infinite`,
        }}
      >
        <path
          d="M16 2 C14 8, 9 9, 9 16 C9 22 12 26 16 26 C20 26 23 22 23 17 C23 13 21 13 19 11 C19 14 18 15 17 15 C17 12 17 8 16 2 Z"
          fill={`url(#${id})`}
          stroke="#FF4D2E"
          strokeWidth="0.6"
          strokeLinejoin="round"
        />
        <path
          d="M16 14 C15 17, 13 17.5, 13 20 C13 22.5 14.5 24 16 24 C17.5 24 19 22.5 19 20.2 C19 18.5 18 18 17.5 16.5 C17 17.5 16.5 17.5 16 17 C16 16 16 15 16 14 Z"
          fill="#FFEEB4"
          opacity="0.9"
        />
      </g>
    </svg>
  );
};

export const Snowflake = ({ size = 22, style, spin = false }: { size?: number; style?: CSSProperties; spin?: boolean }) => {
  const id = `ice-${size}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      style={{ ...style, animation: spin ? "spin 6s linear infinite" : undefined }}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5EC2FF" />
          <stop offset="100%" stopColor="#B388FF" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${id})`} strokeWidth="1.8" strokeLinecap="round" fill="none">
        <line x1="12" y1="2" x2="12" y2="22" />
        <line x1="3.5" y1="7" x2="20.5" y2="17" />
        <line x1="3.5" y1="17" x2="20.5" y2="7" />
        <path d="M9 4l3 2 3-2M9 20l3-2 3 2" />
        <path d="M4 9l1 3-1 3M20 9l-1 3 1 3" />
      </g>
      <circle cx="12" cy="12" r="2" fill={`url(#${id})`} />
    </svg>
  );
};

export const TinyCheck = ({ size = 14, color = "white" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
    <path d="M3 7.5l3 3 5-6" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
