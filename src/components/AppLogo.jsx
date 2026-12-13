import { useId } from 'react';

export function AppLogo({
  size = 36,
  className = '',
  viewBox = '330 300 1460 1460',
  partClasses = {},
}) {
  const waterClipId = useId();
  const waterGradId = useId();
  const pillClipId = useId();

  const crossStrokePath =
    'M 1236,363 H 1336 C 1364,363 1379,378 1379,406 V 495 C 1379,507 1387,515 1399,515 H 1488 C 1516,515 1531,530 1531,558 V 656 C 1531,684 1516,699 1488,699 H 1399 C 1387,699 1379,707 1379,719 V 808 C 1379,836 1364,851 1336,851 H 1236 C 1208,851 1193,836 1193,808 V 719 C 1193,707 1185,699 1173,699 H 1084 C 1056,699 1041,684 1041,656 V 558 C 1041,530 1056,515 1084,515 H 1173 C 1185,515 1193,507 1193,495 V 406 C 1193,378 1208,363 1236,363 Z';

  return (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Prescribe Logo"
    >
      <defs>
        <clipPath id={waterClipId}>
          <path d="M 455,665 L 1188,665 L 1126,1585 C 1110,1660 985,1690 820,1690 C 660,1690 558,1665 544,1595 Z" />
        </clipPath>
        <linearGradient id={waterGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#008689" stopOpacity="0.72" />
          <stop offset="50%" stopColor="#00A295" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#008689" stopOpacity="0.28" />
        </linearGradient>
        <clipPath id={pillClipId}>
          <rect x="-445" y="-190" width="890" height="380" rx="190" />
        </clipPath>
      </defs>

      {/* Layer 1: Clipped Water Body & Tide Roll Meniscus */}
      <g clipPath={`url(#${waterClipId})`}>
        <g className={partClasses.wave}>
          <g className={partClasses.waveIdle}>
            <path
              d="M 250,940 Q 600,1055 860,960 Q 1120,875 1400,950 L 1400,1950 L 250,1950 Z"
              fill={`url(#${waterGradId})`}
            />
            <path
              d="M 250,940 Q 600,1055 860,960 Q 1120,875 1400,950 L 1400,997 Q 1120,922 860,1007 Q 600,1102 250,987 Z"
              fill="#008689"
            />
          </g>
        </g>
      </g>

      {/* Layer 2: Unbroken Glass Outline, Rim & White Shine */}
      <g className={partClasses.glass}>
        <path
          className="prescribe-logo-navy-stroke"
          d="M 432,612 L 542,1595 C 554,1672 662,1698 822,1698 C 982,1698 1090,1672 1102,1595 L 1212,612"
          fill="none"
          strokeWidth="48"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <ellipse
          className="prescribe-logo-navy-stroke"
          cx="822"
          cy="612"
          rx="390"
          ry="114"
          fill="none"
          strokeWidth="48"
        />
        <path
          className="prescribe-logo-glass-shine"
          d="M 553,973 C 585,973 612,974 626,976 L 656,1585 C 632,1582 612,1566 604,1538 Z"
        />
      </g>

      {/* Layer 3: Diagonal Capsule */}
      <g className={partClasses.capsule}>
        <g transform="translate(1355, 1340) rotate(-45)">
          <g clipPath={`url(#${pillClipId})`}>
            <rect className="prescribe-logo-white" x="-445" y="-190" width="890" height="380" />
            <rect x="0" y="-190" width="445" height="380" fill="#00A295" />
            <rect x="0" y="38" width="445" height="152" fill="#008689" opacity="0.68" />
            <path d="M 95,-102 L 265,-102" stroke="#FBFDFD" strokeWidth="32" strokeLinecap="round" />
            <path className="prescribe-logo-navy-stroke" d="M -295,64 L -120,64" strokeWidth="32" strokeLinecap="round" />
          </g>
          <rect
            className="prescribe-logo-navy-stroke"
            x="-445"
            y="-190"
            width="890"
            height="380"
            rx="190"
            fill="none"
            strokeWidth="48"
          />
        </g>
      </g>

      {/* Layer 4: Medical Cross */}
      <g className={partClasses.cross}>
        <path
          className="prescribe-logo-cross-fill"
          d={crossStrokePath}
          stroke="#008689"
          strokeWidth="48"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
