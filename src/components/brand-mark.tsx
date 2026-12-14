export function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 512 512" focusable="false">
        <defs>
          <linearGradient id="bmBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F1312" />
            <stop offset="100%" stopColor="#060807" />
          </linearGradient>
          <linearGradient id="bmGold" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#FFF2C6" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#8A5E14" />
          </linearGradient>
          <linearGradient id="bmGreen" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1B4332" />
            <stop offset="55%" stopColor="#40916C" />
            <stop offset="100%" stopColor="#74C69D" />
          </linearGradient>
          <linearGradient id="bmBronze" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E08E45" />
            <stop offset="55%" stopColor="#B55D22" />
            <stop offset="100%" stopColor="#6E320C" />
          </linearGradient>
        </defs>
        <path
          d="M 256 14 C 340 14, 418 52, 468 122 C 432 140, 424 196, 456 238 C 496 290, 488 378, 430 432 C 386 410, 336 432, 314 476 C 242 506, 152 486, 98 424 C 124 382, 108 326, 66 300 C 14 268, 12 178, 66 122 C 112 142, 168 122, 192 78 C 208 48, 230 14, 256 14 Z"
          fill="url(#bmBg)"
          stroke="url(#bmGold)"
          strokeWidth="6"
          strokeOpacity="0.65"
        />
        <path d="M 294 114 A 148 148 0 1 1 218 114" fill="none" stroke="url(#bmGold)" strokeWidth="14" strokeLinecap="round" />
        <line x1="256" y1="84" x2="256" y2="428" stroke="url(#bmGold)" strokeWidth="3" strokeOpacity="0.45" strokeLinecap="round" />
        <path d="M 158 266 C 158 330, 202 374, 256 374 C 230 348, 212 316, 212 276 C 212 246, 224 220, 242 200 C 192 206, 158 232, 158 266 Z" fill="url(#bmGreen)" />
        <path d="M 354 266 C 354 330, 310 374, 256 374 C 282 348, 300 316, 300 276 C 300 246, 288 220, 270 200 C 320 206, 354 232, 354 266 Z" fill="url(#bmBronze)" />
        <path d="M 192 212 C 210 184, 232 172, 256 172 C 280 172, 302 184, 320 212 C 298 194, 278 188, 256 188 C 234 188, 214 194, 192 212 Z" fill="url(#bmGold)" fillOpacity="0.85" />
        <circle cx="256" cy="264" r="28" fill="url(#bmGold)" />
      </svg>
    </span>
  );
}
