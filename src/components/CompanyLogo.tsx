interface CompanyLogoProps {
  size?: number;
  variant?: 'light' | 'dark';
  className?: string;
}

export function CompanyLogo({
  size = 36,
  variant = 'light',
  className = '',
}: CompanyLogoProps) {
  const isDark = variant === 'dark';
  const frameFill = isDark ? '#132844' : '#0B192C';
  const frameStroke = isDark ? '#E2A740' : '#C08422';
  const accentGold = isDark ? '#E2A740' : '#E2A740';
  const structureWhite = '#FFFFFF';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Precision octagonal industrial shield */}
      <path
        d="M20 4H44L60 20V44L44 60H20L4 44V20L20 4Z"
        fill={frameFill}
        stroke={frameStroke}
        strokeWidth="2.5"
      />
      {/* Inner recessed bevel */}
      <path
        d="M22.5 9H41.5L55 22.5V41.5L41.5 55H22.5L9 41.5V22.5L22.5 9Z"
        stroke={accentGold}
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      {/* Heavy lifting crane boom & structural pillar forming stylized P / K monogram */}
      <path
        d="M20 46V18H31.5C36.7 18 40 21 40 25.6C40 30.2 36.7 33.2 31.5 33.2H25.5"
        stroke={structureWhite}
        strokeWidth="4.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Diagonal crane jib arm */}
      <path
        d="M28 33.2L45 16.5"
        stroke={accentGold}
        strokeWidth="3.6"
        strokeLinecap="square"
      />
      {/* Crane hoist hook line */}
      <path
        d="M44.5 18V33"
        stroke={accentGold}
        strokeWidth="2.2"
        strokeLinecap="square"
      />
      {/* Base foundation bar */}
      <path
        d="M17 46H47"
        stroke={accentGold}
        strokeWidth="3"
        strokeLinecap="square"
      />
      {/* Diagonal K leg */}
      <path
        d="M32 34.5L43 44.5"
        stroke={structureWhite}
        strokeWidth="3.8"
        strokeLinecap="square"
      />
    </svg>
  );
}
