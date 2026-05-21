// Spark — tiny flame mascot. 5 moods.
// Drawn with simple primitives: teardrop body + face dots + cheek blush.
// Each mood = same body shape, different face + ambient effects.

const SparkMascot = ({ mood = "happy", size = 120, breathing = true, style }) => {
  const w = size, h = size * 1.15;
  const id = React.useId();

  // Body shape (slightly bouncier than the regular flame)
  const body = (
    <g>
      <ellipse cx="60" cy="105" rx="32" ry="6" fill="rgba(27,19,64,.10)" />
      <path
        d="M60 12
           C45 30, 22 40, 22 70
           C22 92, 38 108, 60 108
           C82 108, 98 92, 98 72
           C98 56, 88 50, 80 42
           C80 50, 75 54, 70 54
           C70 42, 70 28, 60 12 Z"
        fill={`url(#${id}-body)`}
        stroke="#FF4D2E"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Inner lighter flame */}
      <path
        d="M60 36
           C52 50, 40 56, 40 76
           C40 90, 48 100, 60 100
           C72 100, 82 90, 82 76
           C82 62, 75 60, 72 52
           C70 60, 65 62, 60 60
           C60 52, 60 44, 60 36 Z"
        fill={`url(#${id}-inner)`}
        opacity="0.95"
      />
    </g>
  );

  // Face by mood
  const face = (() => {
    switch (mood) {
      case "sleepy":
        return (
          <g>
            {/* Closed eyes (arcs) */}
            <path d="M44 72 q4 -4 8 0" stroke="#1B1340" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <path d="M68 72 q4 -4 8 0" stroke="#1B1340" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            {/* tiny zzz */}
            <text x="84" y="48" fontFamily="var(--display)" fontSize="14" fill="#7A6FA0" fontWeight="700">z</text>
            <text x="92" y="38" fontFamily="var(--display)" fontSize="11" fill="#7A6FA0" fontWeight="700">z</text>
            {/* small smile */}
            <path d="M54 84 q6 4 12 0" stroke="#1B1340" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </g>
        );
      case "worried":
        return (
          <g>
            {/* eyes - small dots */}
            <ellipse cx="48" cy="74" rx="3" ry="4" fill="#1B1340" />
            <ellipse cx="72" cy="74" rx="3" ry="4" fill="#1B1340" />
            {/* tiny tear on cheek */}
            <path d="M76 80 q2 6 -1 8 -3 -2 -1 -8" fill="#5EC2FF" opacity=".75" />
            {/* worried brows */}
            <path d="M42 64 q4 -3 10 -1" stroke="#1B1340" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M68 63 q6 -2 10 1" stroke="#1B1340" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            {/* slight frown */}
            <path d="M54 90 q6 -3 12 0" stroke="#1B1340" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </g>
        );
      case "frozen":
        return (
          <g>
            {/* eyes - sparkly stars */}
            <g fill="#1B1340">
              <circle cx="48" cy="74" r="2.5" />
              <circle cx="72" cy="74" r="2.5" />
              <circle cx="51" cy="71.5" r="1" fill="white" />
              <circle cx="75" cy="71.5" r="1" fill="white" />
            </g>
            {/* O mouth — cute frozen surprise */}
            <ellipse cx="60" cy="88" rx="4" ry="5" fill="#1B1340" />
            <ellipse cx="60" cy="86" rx="2" ry="2" fill="#FF7A59" />
            {/* ice crystals overlay */}
            <g stroke="#5EC2FF" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity=".9">
              <path d="M22 50 l3 -3 M22 50 l-3 -3 M22 50 l0 -5" />
              <path d="M98 60 l3 -3 M98 60 l-3 -3 M98 60 l0 -5" />
              <path d="M50 32 l3 -3 M50 32 l-3 -3" />
            </g>
          </g>
        );
      case "celebrating":
        return (
          <g>
            {/* eyes -- crescent happy */}
            <path d="M42 74 q6 6 12 0" stroke="#1B1340" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            <path d="M66 74 q6 6 12 0" stroke="#1B1340" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            {/* big mouth */}
            <path d="M48 84 q12 14 24 0 q-6 -2 -12 -2 q-6 0 -12 2 z" fill="#1B1340" />
            <path d="M52 86 q8 8 16 0" fill="#FF4D2E" />
            {/* tongue */}
            {/* hands up */}
            <g fill={`url(#${id}-body)`} stroke="#FF4D2E" strokeWidth="1.4">
              <circle cx="18" cy="56" r="6" />
              <circle cx="102" cy="56" r="6" />
            </g>
            {/* sparkles around */}
            <g fill="#FBBF24">
              <circle cx="15" cy="32" r="2.5" />
              <circle cx="105" cy="34" r="2" />
              <circle cx="60" cy="6" r="2.5" />
            </g>
          </g>
        );
      case "happy":
      default:
        return (
          <g>
            {/* eyes — closed crescents */}
            <path d="M44 72 q4 5 8 0" stroke="#1B1340" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            <path d="M68 72 q4 5 8 0" stroke="#1B1340" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            {/* cheek blush */}
            <ellipse cx="40" cy="82" rx="4" ry="2.5" fill="#FF7A59" opacity=".55" />
            <ellipse cx="80" cy="82" rx="4" ry="2.5" fill="#FF7A59" opacity=".55" />
            {/* smile */}
            <path d="M52 86 q8 8 16 0" stroke="#1B1340" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          </g>
        );
    }
  })();

  // Frozen overlay icy tint
  const frostOverlay = mood === "frozen" ? (
    <g opacity=".55">
      <path
        d="M60 12 C45 30, 22 40, 22 70 C22 92, 38 108, 60 108 C82 108, 98 92, 98 72 C98 56, 88 50, 80 42 C80 50, 75 54, 70 54 C70 42, 70 28, 60 12 Z"
        fill={`url(#${id}-frost)`}
      />
    </g>
  ) : null;

  return (
    <div style={{
      display: "inline-block",
      animation: breathing ? "spark-breathe 3.4s ease-in-out infinite" : undefined,
      ...style,
    }}>
      <svg width={w} height={h} viewBox="0 0 120 130" style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFD27A" />
            <stop offset="50%" stopColor="#FFB347" />
            <stop offset="100%" stopColor="#FF4D2E" />
          </linearGradient>
          <linearGradient id={`${id}-inner`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF0BE" />
            <stop offset="100%" stopColor="#FFD27A" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id={`${id}-frost`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5EC2FF" />
            <stop offset="100%" stopColor="#B388FF" />
          </linearGradient>
        </defs>
        {body}
        {frostOverlay}
        {face}
      </svg>
    </div>
  );
};

Object.assign(window, { SparkMascot });
