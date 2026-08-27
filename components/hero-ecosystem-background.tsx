export function HeroEcosystemBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* base grid */}
      <div className="hero-eco-grid absolute inset-0" />

      {/* soft ambient product glows */}
      <div className="hero-eco-glow hero-eco-glow-progga absolute left-[-8%] top-[20%] h-[28rem] w-[28rem] rounded-full" />
      <div className="hero-eco-glow hero-eco-glow-zentix absolute left-[36%] top-[-10%] h-[24rem] w-[24rem] rounded-full" />
      <div className="hero-eco-glow hero-eco-glow-docnexa absolute right-[-8%] top-[26%] h-[30rem] w-[30rem] rounded-full" />

      {/* ecosystem network */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 820"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="ecoLineA" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22c55e" stopOpacity="0" />
            <stop offset="40%" stopColor="#22c55e" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="ecoLineB" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f43f5e" stopOpacity="0" />
            <stop offset="45%" stopColor="#f43f5e" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="ecoLineC" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
            <stop offset="45%" stopColor="#06b6d4" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="ecoNodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="white" stopOpacity="0.95" />
            <stop offset="60%" stopColor="white" stopOpacity="0.3" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>

          <filter id="softBlur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        {/* main ecosystem paths */}
        <path
          id="path-progga"
          className="hero-eco-line hero-eco-line-a"
          d="M -60 600 C 180 520, 320 640, 520 560 S 860 360, 1120 430 S 1340 520, 1500 470"
          stroke="url(#ecoLineA)"
          strokeWidth="1.4"
        />

        <path
          id="path-zentix"
          className="hero-eco-line hero-eco-line-b"
          d="M -40 210 C 200 120, 350 230, 560 250 S 900 210, 1120 160 S 1320 120, 1500 180"
          stroke="url(#ecoLineB)"
          strokeWidth="1.1"
        />

        <path
          id="path-docnexa"
          className="hero-eco-line hero-eco-line-c"
          d="M 120 760 C 300 680, 430 690, 620 620 S 940 500, 1120 570 S 1300 660, 1490 620"
          stroke="url(#ecoLineC)"
          strokeWidth="1.15"
        />

        {/* secondary faint network */}
        <path
          className="hero-eco-line hero-eco-line-faint"
          d="M 320 90 C 500 170, 520 320, 740 340 S 980 320, 1140 410"
          stroke="rgba(15,23,42,0.08)"
          strokeWidth="1"
        />
        <path
          className="hero-eco-line hero-eco-line-faint"
          d="M 240 500 C 430 470, 600 430, 760 470 S 1050 590, 1220 540"
          stroke="rgba(15,23,42,0.08)"
          strokeWidth="1"
        />

        {/* nodes */}
        {[
          { cx: 260, cy: 560, color: "#22c55e" },
          { cx: 520, cy: 560, color: "#22c55e" },
          { cx: 905, cy: 410, color: "#06b6d4" },
          { cx: 1180, cy: 430, color: "#06b6d4" },
          { cx: 420, cy: 235, color: "#f43f5e" },
          { cx: 780, cy: 230, color: "#f43f5e" },
          { cx: 1090, cy: 165, color: "#f43f5e" },
          { cx: 620, cy: 620, color: "#06b6d4" },
          { cx: 1020, cy: 550, color: "#06b6d4" },
        ].map((node, index) => (
          <g key={index} className="hero-eco-node">
            <circle
              cx={node.cx}
              cy={node.cy}
              r="16"
              fill="url(#ecoNodeGlow)"
              filter="url(#softBlur)"
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r="4.5"
              fill={node.color}
              fillOpacity="0.85"
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r="7"
              stroke={node.color}
              strokeOpacity="0.35"
              fill="none"
            />
          </g>
        ))}

        {/* moving pulses */}
        <circle r="5" fill="#22c55e" opacity="0.9">
          <animateMotion dur="11s" repeatCount="indefinite" rotate="auto">
            <mpath href="#path-progga" />
          </animateMotion>
        </circle>

        <circle r="4.5" fill="#86efac" opacity="0.85">
          <animateMotion
            dur="14s"
            begin="2s"
            repeatCount="indefinite"
            rotate="auto"
          >
            <mpath href="#path-progga" />
          </animateMotion>
        </circle>

        <circle r="5" fill="#fb7185" opacity="0.85">
          <animateMotion dur="12s" repeatCount="indefinite" rotate="auto">
            <mpath href="#path-zentix" />
          </animateMotion>
        </circle>

        <circle r="4.5" fill="#fda4af" opacity="0.8">
          <animateMotion
            dur="16s"
            begin="1.5s"
            repeatCount="indefinite"
            rotate="auto"
          >
            <mpath href="#path-zentix" />
          </animateMotion>
        </circle>

        <circle r="5" fill="#06b6d4" opacity="0.88">
          <animateMotion dur="13s" repeatCount="indefinite" rotate="auto">
            <mpath href="#path-docnexa" />
          </animateMotion>
        </circle>

        <circle r="4.5" fill="#67e8f9" opacity="0.82">
          <animateMotion
            dur="17s"
            begin="2.4s"
            repeatCount="indefinite"
            rotate="auto"
          >
            <mpath href="#path-docnexa" />
          </animateMotion>
        </circle>
      </svg>

      {/* readability fade */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(255,255,255,0.12)_55%,rgba(255,255,255,0.72)_100%)]" />
    </div>
  );
}
