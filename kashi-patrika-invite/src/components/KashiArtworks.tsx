import React from "react";

export function KashiMonogramCrest({
  className = "w-14 h-14",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const stroke = light ? "#F0CA86" : "#9E221B";
  const accent = light ? "#D4A359" : "#D4A359";
  const textFill = light ? "#FAF0E1" : "#1D1410";

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Sunburst & Lotus Octagram */}
      <circle
        cx="60"
        cy="60"
        r="54"
        stroke={accent}
        strokeWidth="1"
        strokeDasharray="3 4"
        opacity="0.7"
      />
      <circle cx="60" cy="60" r="46" stroke={stroke} strokeWidth="1.2" opacity="0.85" />
      {/* 8 Sacred Lotus Petals */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <path
          key={deg}
          d="M60 12 C64 20 64 24 60 28 C56 24 56 20 60 12 Z"
          fill={accent}
          opacity="0.55"
          transform={`rotate(${deg} 60 60)`}
        />
      ))}
      {/* Inner Crescent Moon of Kashi */}
      <path
        d="M46 37 C52 33 68 33 74 37 C66 41 54 41 46 37 Z"
        fill={accent}
        opacity="0.85"
      />
      <text
        x="60"
        y="68"
        textAnchor="middle"
        fill={textFill}
        fontSize="24"
        fontFamily="var(--font-bodoni), Georgia, serif"
        fontStyle="italic"
        fontWeight="700"
      >
        N·A
      </text>
      <path
        d="M38 82 Q60 90 82 82"
        stroke={accent}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DeepamVesselSvg({
  lit = true,
  className = "w-28 h-28",
}: {
  lit?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 140 130" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="diyaHalo" cx="50%" cy="35%" r="50%">
          <stop offset="0%" stopColor="#FFE99B" stopOpacity="0.92" />
          <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="brassBowl" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5D793" />
          <stop offset="50%" stopColor="#C88D32" />
          <stop offset="100%" stopColor="#7C4D12" />
        </linearGradient>
        <linearGradient id="flameGrad" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF2" />
          <stop offset="45%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
      </defs>

      {lit && <circle cx="70" cy="42" r="40" fill="url(#diyaHalo)" />}

      {/* Lotus Petal Leaf Base */}
      <path
        d="M22 86 C36 96 52 100 70 100 C88 100 104 96 118 86 C104 108 86 114 70 114 C54 114 36 108 22 86 Z"
        fill="#1B5E48"
        stroke="#73B38E"
        strokeWidth="0.9"
      />

      {/* Brass Bowl */}
      <path
        d="M32 76 C36 95 52 102 70 102 C88 102 104 95 108 76 C95 82 82 83 70 83 C58 83 45 82 32 76 Z"
        fill="url(#brassBowl)"
      />
      <ellipse
        cx="70"
        cy="76"
        rx="38"
        ry="7"
        fill="#A46A1B"
        stroke="#F7DA96"
        strokeWidth="1.1"
      />
      {/* Wick Spout */}
      <path d="M67 74 L70 59 L73 74 Z" fill="#3D220D" />

      {/* Animated Sacred Flame */}
      {lit && (
        <g className="animate-flame">
          <path
            d="M70 20 C79 34 81 48 70 60 C59 48 61 34 70 20 Z"
            fill="url(#flameGrad)"
          />
          <path
            d="M70 34 C74 42 74 50 70 57 C66 50 66 42 70 34 Z"
            fill="#FFFBEB"
          />
        </g>
      )}

      {/* Subtle Water Ripple beneath Deepam */}
      <ellipse
        cx="70"
        cy="118"
        rx="44"
        ry="4.5"
        stroke="#F0CA86"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <ellipse
        cx="70"
        cy="124"
        rx="28"
        ry="2.5"
        stroke="#F0CA86"
        strokeOpacity="0.25"
        strokeWidth="0.9"
      />
    </svg>
  );
}

export function ChunarArchDivider({
  color = "#D4A359",
  className = "w-full max-w-xs mx-auto",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 320 34" fill="none" className={className} aria-hidden="true">
      <line x1="0" y1="17" x2="112" y2="17" stroke={color} strokeOpacity="0.45" strokeWidth="1" />
      <line x1="208" y1="17" x2="320" y2="17" stroke={color} strokeOpacity="0.45" strokeWidth="1" />
      <path
        d="M126 17 C134 9 144 6 160 6 C176 6 186 9 194 17 C186 25 176 28 160 28 C144 28 134 25 126 17 Z"
        stroke={color}
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d="M160 9 C164 14 164 20 160 25 C156 20 156 14 160 9 Z"
        fill={color}
        opacity="0.8"
      />
      <circle cx="118" cy="17" r="2.2" fill={color} opacity="0.7" />
      <circle cx="202" cy="17" r="2.2" fill={color} opacity="0.7" />
    </svg>
  );
}

/**
 * Hand-crafted miniature-inspired couple silhouette inside a Chunar sandstone jharokha
 * layered gracefully with subtle architectural stone geometry.
 */
export function CoupleJharokhaArtwork({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 460 600"
      fill="none"
      className={className}
      role="img"
      aria-label="Painted illustration of Nandini and Agastya beneath a carved Chunar sandstone jharokha overlooking the Ganga"
    >
      <defs>
        <linearGradient id="twilightSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#08242B" />
          <stop offset="55%" stopColor="#124752" />
          <stop offset="85%" stopColor="#D68E49" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#09272E" />
        </linearGradient>
        <linearGradient id="chunarStone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EAD6B7" />
          <stop offset="50%" stopColor="#D6B98E" />
          <stop offset="100%" stopColor="#B89365" />
        </linearGradient>
        <linearGradient id="bridalBanarasi" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B82921" />
          <stop offset="55%" stopColor="#861613" />
          <stop offset="100%" stopColor="#580C0B" />
        </linearGradient>
        <linearGradient id="groomSilk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FAF0DE" />
          <stop offset="100%" stopColor="#DEC59B" />
        </linearGradient>
      </defs>

      {/* River & Dusk Horizon inside Arch */}
      <rect x="34" y="34" width="392" height="532" fill="url(#twilightSky)" />
      {/* Crescent Moon */}
      <path d="M322 104 A16 16 0 1 0 340 124 A13 13 0 1 1 322 104 Z" fill="#FBE6B2" opacity="0.9" />
      {/* Distant Temple Silhouettes */}
      <path
        d="M40 370 L95 370 L102 320 L110 370 L150 370 L150 345 L168 345 L168 370 L420 370 L420 420 L40 420 Z"
        fill="#0A2B33"
        opacity="0.7"
      />
      {/* River Water & Floating Diyas */}
      <rect x="34" y="405" width="392" height="160" fill="#08242C" />
      {[
        [105, 438],
        [165, 458],
        [295, 444],
        [342, 466],
        [232, 476],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <ellipse cx={cx} cy={cy + 4} rx="14" ry="2.2" fill="#F59E0B" opacity="0.3" />
          <ellipse cx={cx} cy={cy} rx="5" ry="2" fill="#C88A32" />
          <path d={`M${cx} ${cy - 7} Q${cx + 3} ${cy - 2} ${cx} ${cy} Q${cx - 3} ${cy - 2} ${cx} ${cy - 7} Z`} fill="#FDE68A" />
        </g>
      ))}

      {/* Marigold & Jasmine Garlands hanging inside Jharokha */}
      <path d="M72 152 Q150 212 230 165 Q310 212 388 152" stroke="#E59822" strokeWidth="9" strokeDasharray="3 7" strokeLinecap="round" />
      <path d="M90 156 Q160 200 230 170 Q300 200 370 156" stroke="#FAF3E6" strokeWidth="5" strokeDasharray="2 6" strokeLinecap="round" />

      {/* Groom (Agastya) in Ivory Banarasi Achkan & Saffron Stole */}
      <g>
        {/* Safa / Pagdi */}
        <path d="M168 258 C168 232 206 232 206 258 C206 266 168 266 168 258 Z" fill="#C83222" />
        <path d="M180 238 L184 224 L190 238 Z" fill="#F0CA86" />
        {/* Face */}
        <ellipse cx="187" cy="274" rx="14" ry="17" fill="#C68B63" />
        {/* Achkan Robe */}
        <path
          d="M150 315 C155 296 172 292 187 292 C202 292 219 298 225 318 L236 475 L140 475 Z"
          fill="url(#groomSilk)"
        />
        {/* Zari Saffron Angavastram */}
        <path
          d="M162 298 Q186 355 224 415 L212 426 Q174 366 152 308 Z"
          fill="#D98A1A"
          opacity="0.92"
        />
        <path d="M187 294 L187 430" stroke="#C89B4B" strokeWidth="1.5" strokeDasharray="3 4" />
      </g>

      {/* Bride (Nandini) in Crimson Banarasi Katan Silk & Gold Pallu */}
      <g>
        {/* Gajra & Hair */}
        <circle cx="272" cy="270" r="16" fill="#231511" />
        <path d="M256 268 Q272 252 288 268" stroke="#FAF3E6" strokeWidth="4" strokeDasharray="2 3" strokeLinecap="round" />
        {/* Face */}
        <ellipse cx="271" cy="283" rx="13" ry="15" fill="#CF966E" />
        {/* Maang Tikka */}
        <circle cx="271" cy="271" r="2.2" fill="#F5D793" />
        {/* Banarasi Saree Drape */}
        <path
          d="M238 320 C244 303 257 298 272 298 C288 298 302 306 308 324 L328 485 L220 485 Z"
          fill="url(#bridalBanarasi)"
        />
        {/* Gold Zari Pallu & Borders */}
        <path
          d="M250 302 Q284 345 316 420 L302 428 Q270 356 242 310 Z"
          fill="#D4A359"
          opacity="0.9"
        />
        <path
          d="M222 465 L326 465"
          stroke="#F0CA86"
          strokeWidth="6"
          strokeDasharray="4 3"
        />
      </g>

      {/* Joined Hands holding Lotus Garland */}
      <path d="M208 358 Q232 372 250 356" stroke="#F8F1E3" strokeWidth="5" strokeLinecap="round" />
      <path d="M208 358 Q232 374 250 356" stroke="#E59822" strokeWidth="2.5" strokeDasharray="3 4" />

      {/* Outer Chunar Sandstone Cusped Jharokha Frame */}
      <path
        d="M0 0 H460 V600 H0 Z M48 220 C48 165 82 140 112 140 C124 108 158 92 182 92 C196 66 218 52 230 44 C242 52 264 66 278 92 C302 92 336 108 348 140 C378 140 412 165 412 220 V520 H48 Z"
        fill="url(#chunarStone)"
        fillRule="evenodd"
      />
      {/* Carved Inner Arch Rim */}
      <path
        d="M48 520 V220 C48 165 82 140 112 140 C124 108 158 92 182 92 C196 66 218 52 230 44 C242 52 264 66 278 92 C302 92 336 108 348 140 C378 140 412 165 412 220 V520"
        stroke="#8C6239"
        strokeWidth="3"
        fill="none"
      />
      {/* Carved Sandstone Balustrade Base */}
      <rect x="30" y="512" width="400" height="58" fill="#C9A87C" stroke="#8C6239" strokeWidth="1.5" />
      {[65, 115, 165, 215, 265, 315, 365].map((x) => (
        <rect
          key={x}
          x={x}
          y="524"
          width="28"
          height="34"
          rx="14"
          fill="#9E794E"
          opacity="0.65"
        />
      ))}
    </svg>
  );
}

/**
 * Sacred Riverfront Havan Mandap & Agni Illustration
 * Designed to pair with our twilight river & floating diyas backdrop.
 */
export function VivahMandapArtwork({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 400"
      fill="none"
      className={className}
      role="img"
      aria-label="Sacred riverbank sandstone mandap with mogra garlands and glowing Vedic havan fire"
    >
      <defs>
        <radialGradient id="agniGlow" cx="50%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#FFEFA8" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#9E221B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pillarSand" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E9D3B2" />
          <stop offset="50%" stopColor="#C9A271" />
          <stop offset="100%" stopColor="#966C41" />
        </linearGradient>
      </defs>

      {/* Atmospheric Agni Aura */}
      <circle cx="280" cy="250" r="170" fill="url(#agniGlow)" />

      {/* Crimson & Gold Canopy Roof */}
      <path d="M55 76 L280 28 L505 76 L488 94 L72 94 Z" fill="#8C1D18" stroke="#F0CA86" strokeWidth="1.8" />
      <path d="M90 94 Q185 134 280 94 Q375 134 470 94" stroke="#F0CA86" strokeWidth="3" fill="#63110E" />

      {/* Four Mandap Pillars */}
      {[88, 152, 386, 450].map((x, idx) => (
        <g key={x}>
          <rect
            x={x}
            y="94"
            width={idx === 1 || idx === 2 ? 16 : 20}
            height="245"
            fill="url(#pillarSand)"
            opacity={idx === 1 || idx === 2 ? 0.72 : 1}
          />
          {/* Marigold spiral wraps */}
          {[120, 155, 190, 225, 260, 295].map((y) => (
            <path
              key={y}
              d={`M${x - 2} ${y} Q${x + 10} ${y + 12} ${x + 22} ${y + 4}`}
              stroke="#F59E0B"
              strokeWidth="4.5"
              strokeLinecap="round"
              opacity={idx === 1 || idx === 2 ? 0.6 : 0.95}
            />
          ))}
        </g>
      ))}

      {/* Hanging Mogra Jasmine Curtains */}
      {[130, 175, 220, 265, 310, 355, 400, 430].map((x, i) => (
        <line
          key={x}
          x1={x}
          y1="96"
          x2={x}
          y2={i % 2 === 0 ? 185 : 158}
          stroke="#FAF4E8"
          strokeWidth="3.5"
          strokeDasharray="2 5"
          strokeLinecap="round"
        />
      ))}

      {/* Sandstone Plinth */}
      <rect x="64" y="334" width="432" height="22" rx="3" fill="#D5B890" stroke="#8C6239" strokeWidth="1.2" />
      <rect x="44" y="356" width="472" height="18" rx="3" fill="#B59164" />

      {/* Sacred Havan Kund & Rising Flame */}
      <polygon points="242,334 318,334 305,302 255,302" fill="#9E221B" stroke="#F0CA86" strokeWidth="1.5" />
      <g className="animate-flame">
        <path
          d="M280 226 C298 254 304 282 280 302 C256 282 262 254 280 226 Z"
          fill="#F59E0B"
        />
        <path
          d="M280 248 C290 266 292 285 280 300 C268 285 270 266 280 248 Z"
          fill="#FFFBEB"
        />
      </g>

      {/* Mangal Kalash with Coconut & Mango Leaves flanking Mandap */}
      {[126, 418].map((kx) => (
        <g key={kx}>
          <path d={`M${kx} 312 C${kx - 10} 318 ${kx - 10} 332 ${kx} 334 L${kx + 18} 334 C${kx + 28} 332 ${kx + 28} 318 ${kx + 18} 312 Z`} fill="#D4A359" />
          <path d={`M${kx - 2} 312 L${kx + 4} 298 L${kx + 9} 312 L${kx + 14} 298 L${kx + 20} 312`} stroke="#2E6F40" strokeWidth="2.5" fill="none" />
          <circle cx={kx + 9} cy="307" r="6.5" fill="#8C5230" />
        </g>
      ))}
    </svg>
  );
}
