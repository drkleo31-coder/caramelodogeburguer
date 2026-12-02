export function CarameloMascotScene() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[360px] select-none overflow-hidden rounded-2xl border border-[#F59E0B]/25 bg-[#1B140F]/90 p-5 shadow-2xl backdrop-blur-md"
    >
      {/* Subtle warm radial glow behind mascot */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#F59E0B]/15 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-[#EA580C]/15 blur-2xl" />

      {/* Top melted cheese wave accent */}
      <svg
        viewBox="0 0 360 32"
        className="animate-sauce-drip pointer-events-none absolute left-0 top-0 w-full text-[#F59E0B]/25"
        fill="currentColor"
      >
        <path d="M0,0 L360,0 L360,14 C330,28 310,6 280,20 C250,32 230,8 200,18 C170,28 150,10 120,24 C90,34 60,12 30,20 C15,24 5,16 0,12 Z" />
      </svg>

      {/* Floating culinary accents */}
      <div className="animate-float-slow pointer-events-none absolute left-5 top-10 h-2.5 w-4 rotate-12 rounded-full bg-[#FBBF24]/75" />
      <div className="animate-float-delayed pointer-events-none absolute right-7 top-14 h-2 w-3.5 -rotate-12 rounded-full bg-[#F59E0B]/65" />
      <div className="animate-float-slow pointer-events-none absolute bottom-12 right-6 h-3 w-3 rounded-full border-2 border-[#EA580C]/60" />

      {/* Mascot + Hot Dog Automated Vector Choreography */}
      <div className="relative z-10 flex flex-col items-center pt-2">
        <svg
          viewBox="0 0 280 190"
          className="animate-mascot-bob h-auto w-full max-w-[270px] drop-shadow-[0_14px_24px_rgba(0,0,0,0.55)]"
        >
          {/* Ground shadow */}
          <ellipse cx="140" cy="174" rx="88" ry="10" fill="#0A0705" opacity="0.65" />

          {/* Dachshund Mascot (inspired by Caramelo logo) */}
          <g>
            {/* Wagging tail */}
            <path
              className="animate-tail-wag"
              d="M198 112 C218 96, 226 76, 218 66 C212 72, 206 94, 192 106 Z"
              fill="#B45309"
              stroke="#110D0A"
              strokeWidth="3"
              strokeLinejoin="round"
            />

            {/* Back legs */}
            <rect
              x="176"
              y="130"
              width="16"
              height="32"
              rx="8"
              fill="#B45309"
              stroke="#110D0A"
              strokeWidth="3"
            />
            <rect
              x="154"
              y="132"
              width="16"
              height="30"
              rx="8"
              fill="#D97706"
              stroke="#110D0A"
              strokeWidth="3"
            />

            {/* Torso */}
            <rect
              x="112"
              y="98"
              width="86"
              height="44"
              rx="22"
              fill="#D97706"
              stroke="#110D0A"
              strokeWidth="3.5"
            />
            {/* Warm belly highlight */}
            <path
              d="M128 130 Q155 138 182 128"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.55"
            />

            {/* Front legs */}
            <rect
              x="118"
              y="132"
              width="16"
              height="32"
              rx="8"
              fill="#D97706"
              stroke="#110D0A"
              strokeWidth="3"
            />

            {/* Collar */}
            <path
              d="M114 96 Q128 106 138 94"
              fill="none"
              stroke="#78350F"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <circle cx="122" cy="103" r="4.5" fill="#FBBF24" stroke="#110D0A" strokeWidth="2" />

            {/* Head */}
            <ellipse
              cx="114"
              cy="76"
              rx="32"
              ry="28"
              fill="#D97706"
              stroke="#110D0A"
              strokeWidth="3.5"
            />
            {/* Snout */}
            <ellipse
              cx="84"
              cy="84"
              rx="20"
              ry="13"
              fill="#F59E0B"
              stroke="#110D0A"
              strokeWidth="3"
            />
            {/* Nose */}
            <ellipse cx="67" cy="80" rx="7" ry="5.5" fill="#110D0A" />
            <ellipse cx="65.5" cy="78.5" rx="2.2" ry="1.3" fill="#FAF4EC" opacity="0.7" />

            {/* Happy Eyes */}
            <circle cx="96" cy="68" r="6.5" fill="#FAF4EC" stroke="#110D0A" strokeWidth="2" />
            <circle cx="94.5" cy="68" r="3.6" fill="#1C1510" />
            <circle cx="93.5" cy="66.5" r="1.3" fill="#FAF4EC" />

            <circle cx="114" cy="67" r="6.5" fill="#FAF4EC" stroke="#110D0A" strokeWidth="2" />
            <circle cx="112.5" cy="67" r="3.6" fill="#1C1510" />
            <circle cx="111.5" cy="65.5" r="1.3" fill="#FAF4EC" />

            {/* Eyebrows */}
            <path d="M90 58 Q97 54 103 57" fill="none" stroke="#110D0A" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M108 57 Q115 53 121 57" fill="none" stroke="#110D0A" strokeWidth="2.5" strokeLinecap="round" />

            {/* Floppy Caramel Ear */}
            <path
              className="animate-ear-flap"
              d="M132 58 C154 56, 158 92, 144 102 C132 104, 124 88, 127 68 Z"
              fill="#B45309"
              stroke="#110D0A"
              strokeWidth="3"
              strokeLinejoin="round"
            />

            {/* Gourmet Hot Dog Held by Mascot */}
            <g transform="translate(26, 86) rotate(-5)">
              {/* Bottom bun */}
              <rect
                x="0"
                y="14"
                width="90"
                height="24"
                rx="12"
                fill="#F59E0B"
                stroke="#110D0A"
                strokeWidth="3"
              />
              {/* Lettuce wave */}
              <path
                d="M6 16 Q16 8 26 16 T46 16 T66 16 T84 16"
                fill="none"
                stroke="#22C55E"
                strokeWidth="6"
                strokeLinecap="round"
              />
              {/* Double Sausages */}
              <rect
                x="4"
                y="5"
                width="82"
                height="13"
                rx="6.5"
                fill="#DC2626"
                stroke="#110D0A"
                strokeWidth="2.5"
              />
              {/* Melted cheese + mustard wave */}
              <path
                d="M12 11 Q22 4 32 11 T52 11 T72 11"
                fill="none"
                stroke="#FDE047"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Ketchup wave */}
              <path
                d="M18 13 Q28 7 38 13 T58 13 T76 13"
                fill="none"
                stroke="#EF4444"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.85"
              />
              {/* Batata palha strands */}
              <line x1="25" y1="6" x2="34" y2="2" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
              <line x1="38" y1="5" x2="49" y2="3" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
              <line x1="52" y1="6" x2="63" y2="2" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
            </g>

            {/* Front paw supporting the hot dog */}
            <circle cx="96" cy="119" r="8" fill="#F59E0B" stroke="#110D0A" strokeWidth="2.5" />
          </g>
        </svg>

        <div className="mt-2 flex items-center justify-between gap-4 border-t border-[#FAF4EC]/10 pt-3 w-full text-xs text-[#D6C7B8]">
          <span className="font-semibold text-[#F59E0B]">Na chapa &amp; no pão</span>
          <span aria-hidden="true">·</span>
          <span>Monte sem complicação</span>
        </div>
      </div>
    </div>
  );
}
