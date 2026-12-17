// The LAM owl, drawn as SVG so it stays sharp at any size. mood: 'wave' | 'happy' | 'idle'.
export default function Owl({ mood = 'wave', size = 260, className = '' }) {
  const arm = '#EBA00C';
  return (
    <svg className={className} overflow="visible" width={size} height={size * 1.25} viewBox="0 0 200 250" role="img" aria-label="LAM owl">
      {/* arms */}
      <rect x="14" y="108" width="22" height="78" rx="11" fill={arm} />
      {mood === 'wave'
        ? <rect x="164" y="64" width="22" height="78" rx="11" fill={arm} transform="rotate(28 175 142)" />
        : <rect x="164" y="108" width="22" height="78" rx="11" fill={arm} />}
      {/* ears + body */}
      <polygon points="46,76 56,14 96,54" fill="#FFB800" />
      <polygon points="154,76 144,14 104,54" fill="#FFB800" />
      <rect x="34" y="40" width="132" height="176" rx="62" fill="#FFB800" />
      {/* belly + mark */}
      <ellipse cx="100" cy="165" rx="46" ry="46" fill="#FFE29A" />
      <path d="M92 138 L106 172 Q110 184 98 184 L86 184" fill="none" stroke="#1E4FD0" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      {/* eyes */}
      {mood === 'happy' ? (
        <>
          <path d="M54 100 Q74 78 94 100" fill="none" stroke="#1E4FD0" strokeWidth="7" strokeLinecap="round" />
          <path d="M106 100 Q126 78 146 100" fill="none" stroke="#1E4FD0" strokeWidth="7" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="74" cy="96" r="24" fill="#fff" />
          <circle cx="126" cy="96" r="24" fill="#fff" />
          <circle cx="77" cy="99" r="11" fill="#1E4FD0" />
          <circle cx="123" cy="99" r="11" fill="#1E4FD0" />
          <circle cx="81" cy="94" r="3.4" fill="#fff" />
          <circle cx="127" cy="94" r="3.4" fill="#fff" />
        </>
      )}
      {/* beak + feet */}
      <polygon points="93,118 107,118 100,132" fill="#FF6B6B" />
      <ellipse cx="78" cy="220" rx="17" ry="7" fill="#FF6B6B" />
      <ellipse cx="122" cy="220" rx="17" ry="7" fill="#FF6B6B" />
    </svg>
  );
}
