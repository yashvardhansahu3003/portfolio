/**
 * Miniature snowy ground + small Santa + pine trees placed cleanly
 * at the base of the portfolio just above the footer.
 */
export default function SantaBaseScene() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden pt-4 select-none"
    >
      <div className="relative h-24 sm:h-28">
        {/* Full-width edge-to-edge snow ridge & crisp snowbank base */}
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-full w-full"
        >
          <defs>
            <linearGradient id="snowRidgeBack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E293B" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0.96" />
            </linearGradient>
            <linearGradient id="snowGroundFront" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="55%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#BAE6FD" />
            </linearGradient>
          </defs>

          {/* Distant dark snow hill */}
          <path
            d="M0,78 Q220,44 460,72 T920,62 T1200,74 L1200,120 L0,120 Z"
            fill="url(#snowRidgeBack)"
          />

          {/* Foreground crisp snow base */}
          <path
            d="M0,96 Q180,74 380,92 T820,84 T1200,90 L1200,120 L0,120 Z"
            fill="url(#snowGroundFront)"
          />
        </svg>

        {/* Small Vector Santa + Trees + Gifts aligned inside page width */}
        <div className="relative mx-auto flex h-full max-w-6xl items-end justify-between px-4 pb-2 sm:px-6 lg:px-8">
            {/* Left tiny snow-dusted pines */}
            <svg
              viewBox="0 0 110 68"
              className="h-12 w-20 sm:h-14 sm:w-24"
            >
              {/* Tree 1 */}
              <rect x="20" y="52" width="6" height="10" rx="1" fill="#78350F" />
              <polygon points="23,12 6,42 40,42" fill="#065F46" />
              <polygon points="23,22 4,54 42,54" fill="#047857" />
              <polygon points="23,12 15,26 31,26" fill="#F8FAFC" />

              {/* Tree 2 (smaller) */}
              <rect x="58" y="55" width="5" height="8" rx="1" fill="#78350F" />
              <polygon points="60.5,24 46,48 75,48" fill="#065F46" />
              <polygon points="60.5,33 44,57 77,57" fill="#047857" />
              <polygon points="60.5,24 54,35 67,35" fill="#F8FAFC" />

              {/* Tiny glowing ornament dots */}
              <circle cx="19" cy="44" r="1.8" fill="#FBBF24" />
              <circle cx="29" cy="48" r="1.8" fill="#EF4444" />
              <circle cx="62" cy="49" r="1.6" fill="#38BDF8" />
            </svg>

            {/* Right: Small Snowman + Small Santa + Gift Box + Snow Pine */}
            <div className="flex items-end gap-2 sm:gap-3">
              {/* Small Snowman SVG */}
              <svg
                viewBox="0 0 70 82"
                className="h-14 w-14 drop-shadow-[0_4px_10px_rgba(11,19,43,0.35)] sm:h-16 sm:w-16"
              >
                {/* Twig Arms */}
                <path
                  d="M21 48 L9 39 M9 39 L6 34 M9 39 L4 41"
                  stroke="#78350F"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M49 48 L61 39 M61 39 L64 34 M61 39 L66 41"
                  stroke="#78350F"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />

                {/* Bottom & Middle Snowballs */}
                <circle
                  cx="35"
                  cy="62"
                  r="14.5"
                  fill="#F8FAFC"
                  stroke="#BAE6FD"
                  strokeWidth="1.2"
                />
                <circle
                  cx="35"
                  cy="45"
                  r="11"
                  fill="#FFFFFF"
                  stroke="#BAE6FD"
                  strokeWidth="1.2"
                />
                {/* Coal Buttons */}
                <circle cx="35" cy="44" r="1.4" fill="#1E293B" />
                <circle cx="35" cy="50" r="1.4" fill="#1E293B" />
                <circle cx="35" cy="60" r="1.5" fill="#1E293B" />

                {/* Cozy Red & Gold Scarf */}
                <rect x="25" y="34.5" width="20" height="4.5" rx="2.2" fill="#EF4444" />
                <path d="M40 37 L44 48 L39 49 L36 38 Z" fill="#DC2626" />
                <rect x="38" y="45" width="4.5" height="1.5" rx="0.5" fill="#FBBF24" />

                {/* Head */}
                <circle
                  cx="35"
                  cy="27"
                  r="8.5"
                  fill="#FFFFFF"
                  stroke="#BAE6FD"
                  strokeWidth="1.2"
                />
                {/* Eyes & Smile */}
                <circle cx="32" cy="24.5" r="1.2" fill="#0F172A" />
                <circle cx="38" cy="24.5" r="1.2" fill="#0F172A" />
                <path
                  d="M31.5 30 Q35 32.5 38.5 30"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                />
                {/* Carrot Nose */}
                <polygon points="35,26.5 42.5,28 35,29.5" fill="#F97316" />

                {/* Classic Top Hat */}
                <rect x="24" y="18" width="22" height="3" rx="1.5" fill="#0F172A" />
                <rect x="28" y="7" width="14" height="12" rx="2" fill="#1E293B" />
                <rect x="28" y="15.5" width="14" height="2.5" fill="#EF4444" />
                <circle cx="29.5" cy="16.5" r="1.5" fill="#10B981" />
              </svg>

              {/* Small Santa SVG */}
              <svg
                viewBox="0 0 80 86"
                className="h-16 w-16 drop-shadow-[0_4px_10px_rgba(11,19,43,0.45)] sm:h-[74px] sm:w-[74px]"
              >
                {/* Soft lantern glow */}
                <circle
                  cx="16"
                  cy="52"
                  r="11"
                  fill="#FBBF24"
                  fillOpacity="0.22"
                  className="animate-pulse"
                />

                {/* Boots */}
                <rect x="28" y="72" width="10" height="7" rx="3" fill="#0F172A" />
                <rect x="43" y="72" width="10" height="7" rx="3" fill="#0F172A" />

                {/* Red Coat Body */}
                <rect x="25" y="42" width="30" height="31" rx="10" fill="#DC2626" />
                {/* White center fur strip */}
                <rect x="37" y="44" width="6" height="27" rx="2" fill="#F8FAFC" />
                {/* Black Belt & Gold Buckle */}
                <rect x="25" y="57" width="30" height="5" fill="#0F172A" />
                <rect
                  x="36"
                  y="56"
                  width="8"
                  height="7"
                  rx="1.5"
                  fill="none"
                  stroke="#FBBF24"
                  strokeWidth="2"
                />
                {/* Coat bottom trim */}
                <rect x="24" y="69" width="32" height="5" rx="2.5" fill="#F8FAFC" />

                {/* Left Arm + Tiny Gold Lantern */}
                <path
                  d="M27 47 L17 51"
                  stroke="#DC2626"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <circle cx="16" cy="51" r="2.8" fill="#0F172A" />
                <rect x="13" y="52" width="6" height="8" rx="1.5" fill="#FDE68A" stroke="#B45309" strokeWidth="1.2" />

                {/* Right Waving Arm */}
                <path
                  d="M53 47 L63 39"
                  stroke="#DC2626"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <circle cx="64" cy="38" r="3.2" fill="#F8FAFC" />

                {/* Head */}
                <circle cx="40" cy="30" r="10.5" fill="#FED7AA" />
                {/* Rosy cheeks & Eyes */}
                <circle cx="35.5" cy="31" r="1.5" fill="#FB7185" fillOpacity="0.65" />
                <circle cx="44.5" cy="31" r="1.5" fill="#FB7185" fillOpacity="0.65" />
                <circle cx="36.5" cy="28" r="1.3" fill="#0F172A" />
                <circle cx="43.5" cy="28" r="1.3" fill="#0F172A" />

                {/* Fluffy Beard & Mustache */}
                <path
                  d="M29.5 31 Q40 48 50.5 31 Q46 37 40 37 Q34 37 29.5 31 Z"
                  fill="#F8FAFC"
                />
                <ellipse cx="40" cy="32.5" rx="5.5" ry="2.5" fill="#FFFFFF" />
                <circle cx="40" cy="30.5" r="1.8" fill="#F87171" />

                {/* Santa Hat */}
                <path d="M29 24 Q40 7 53 22 Z" fill="#DC2626" />
                <path d="M47 16 Q56 17 57 25" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" fill="none" />
                <circle cx="58" cy="26" r="3.5" fill="#F8FAFC" />
                <rect x="28" y="21" width="24" height="5" rx="2.5" fill="#F8FAFC" />
              </svg>

              {/* Small Gift Box & Festive Pine */}
              <svg viewBox="0 0 74 64" className="h-12 w-14 sm:h-14 sm:w-16">
                {/* Gift Box */}
                <rect x="6" y="42" width="18" height="16" rx="2" fill="#EF4444" />
                <rect x="13" y="42" width="4" height="16" fill="#FBBF24" />
                <rect x="6" y="48" width="18" height="4" fill="#FBBF24" />
                <circle cx="15" cy="41" r="2.2" fill="#FBBF24" />

                {/* Pine Tree */}
                <rect x="46" y="48" width="6" height="10" rx="1" fill="#78350F" />
                <polygon points="49,8 30,36 68,36" fill="#065F46" />
                <polygon points="49,19 27,50 71,50" fill="#047857" />
                <polygon points="49,8 41,21 57,21" fill="#F8FAFC" />
                {/* Star on top */}
                <circle cx="49" cy="7" r="3" fill="#FBBF24" />
                {/* Ornaments */}
                <circle cx="42" cy="39" r="1.8" fill="#EF4444" />
                <circle cx="55" cy="43" r="1.8" fill="#38BDF8" />
                <circle cx="49" cy="31" r="1.8" fill="#FBBF24" />
              </svg>
            </div>
          </div>
      </div>
    </div>
  );
}
