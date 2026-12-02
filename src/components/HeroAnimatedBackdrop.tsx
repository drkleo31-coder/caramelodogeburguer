import { motion } from 'motion/react';

export function HeroAnimatedBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden select-none"
    >
      {/* Top ambient lane: passing burger & hot dog silhouettes drifting across */}
      <div className="absolute left-0 right-0 top-[14%] opacity-25 sm:opacity-30">
        <div className="animate-passing-right flex items-center gap-24">
          {[0, 1].map((idx) => (
            <div key={idx} className="flex shrink-0 items-center gap-20">
              {/* Deconstructed / Animated Hot Dog Assembly in motion */}
              <svg viewBox="0 0 220 110" className="h-24 w-48 sm:h-28 sm:w-56">
                {/* Bun */}
                <motion.rect
                  x="16"
                  y="54"
                  width="188"
                  height="34"
                  rx="17"
                  fill="#D97706"
                  stroke="#110D0A"
                  strokeWidth="3"
                  animate={{ y: [54, 52, 54] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                />
                {/* Mashed potato / purê wave */}
                <motion.path
                  d="M28 54 Q48 44 68 54 T108 54 T148 54 T190 54"
                  fill="none"
                  stroke="#FDE68A"
                  strokeWidth="10"
                  strokeLinecap="round"
                  animate={{ y: [0, -3, 0], opacity: [0.85, 1, 0.85] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                />
                {/* Two sausages */}
                <motion.g
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3.0, repeat: Infinity, ease: 'easeInOut', delay: 0.25 }}
                >
                  <rect x="22" y="36" width="176" height="15" rx="7.5" fill="#DC2626" stroke="#110D0A" strokeWidth="2.5" />
                  <rect x="28" y="44" width="164" height="14" rx="7" fill="#B91C1C" stroke="#110D0A" strokeWidth="2.5" />
                </motion.g>
                {/* Melted cheese + mustard/ketchup waves */}
                <motion.path
                  d="M36 37 Q54 27 72 37 T108 37 T144 37 T180 37"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="5"
                  strokeLinecap="round"
                  animate={{ y: [-4, 0, -4] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.45 }}
                />
                {/* Batata palha strands dropping in */}
                <motion.g
                  stroke="#FBBF24"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  animate={{ y: [-6, 0, -6], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                >
                  <line x1="65" y1="26" x2="79" y2="20" />
                  <line x1="86" y1="24" x2="100" y2="27" />
                  <line x1="108" y1="27" x2="122" y2="20" />
                  <line x1="128" y1="23" x2="144" y2="26" />
                  <line x1="150" y1="26" x2="162" y2="21" />
                </motion.g>
              </svg>

              {/* Floating Angus Burger layers assembling */}
              <svg viewBox="0 0 150 120" className="h-24 w-32 sm:h-28 sm:w-36">
                {/* Bottom bun */}
                <rect x="22" y="84" width="106" height="20" rx="10" fill="#B45309" stroke="#110D0A" strokeWidth="2.5" />
                {/* Lettuce */}
                <motion.path
                  d="M20 79 Q34 71 48 79 T76 79 T104 79 T130 79"
                  fill="none"
                  stroke="#22C55E"
                  strokeWidth="7"
                  strokeLinecap="round"
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                />
                {/* Angus patty */}
                <motion.rect
                  x="20"
                  y="60"
                  width="110"
                  height="16"
                  rx="8"
                  fill="#7C2D12"
                  stroke="#110D0A"
                  strokeWidth="2.5"
                  animate={{ y: [60, 56, 60] }}
                  transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
                />
                {/* Melted cheddar */}
                <motion.path
                  d="M24 58 L126 58 L122 68 L108 62 L94 71 L76 61 L58 70 L40 62 L28 67 Z"
                  fill="#F59E0B"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.35 }}
                />
                {/* Top brioche bun */}
                <motion.path
                  d="M22 50 C22 24, 128 24, 128 50 Z"
                  fill="#D97706"
                  stroke="#110D0A"
                  strokeWidth="2.5"
                  animate={{ y: [0, -7, 0] }}
                  transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                />
                <circle cx="52" cy="36" r="2" fill="#FDE68A" />
                <circle cx="76" cy="31" r="2" fill="#FDE68A" />
                <circle cx="98" cy="37" r="2" fill="#FDE68A" />
              </svg>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom ambient lane: continuous hot dog assembly parade passing opposite way */}
      <div className="absolute bottom-[6%] left-0 right-0 opacity-20 sm:opacity-25">
        <div className="animate-passing-left flex items-center gap-24">
          {[0, 1, 2].map((idx) => (
            <div key={idx} className="flex shrink-0 items-center gap-16">
              {/* Hot Dog assembly stage */}
              <svg viewBox="0 0 210 96" className="h-20 w-44 sm:h-24 sm:w-52">
                <rect x="14" y="48" width="182" height="30" rx="15" fill="#D97706" stroke="#110D0A" strokeWidth="2.5" />
                <motion.rect
                  x="20"
                  y="33"
                  width="170"
                  height="15"
                  rx="7.5"
                  fill="#DC2626"
                  stroke="#110D0A"
                  strokeWidth="2.5"
                  animate={{ y: [33, 27, 33] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: idx * 0.3 }}
                />
                <motion.path
                  d="M30 34 Q48 25 66 34 T102 34 T138 34 T174 34"
                  fill="none"
                  stroke="#FBBF24"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  animate={{ y: [-3, 1, -3] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: idx * 0.2 }}
                />
              </svg>

              {/* Floating golden fries / batata palha cluster */}
              <svg viewBox="0 0 80 80" className="h-14 w-14 opacity-80">
                <motion.g
                  stroke="#F59E0B"
                  strokeWidth="5"
                  strokeLinecap="round"
                  animate={{ y: [0, -6, 0], rotate: [-3, 3, -3] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <line x1="22" y1="54" x2="18" y2="24" />
                  <line x1="34" y1="56" x2="33" y2="18" />
                  <line x1="46" y1="56" x2="48" y2="20" />
                  <line x1="58" y1="54" x2="62" y2="26" />
                </motion.g>
              </svg>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
