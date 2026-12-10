export default function CornerGlow() {
  return (
    <svg className="corner-glow" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="cgTeal" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#5eead4" stopOpacity=".55" />
          <stop offset=".6" stopColor="#0f766e" stopOpacity=".18" />
          <stop offset="1" stopColor="#0f766e" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cgCyan" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#5eead4" stopOpacity=".3" />
          <stop offset="1" stopColor="#5eead4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cgLine" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#5eead4" stopOpacity="0" />
          <stop offset=".5" stopColor="#5eead4" stopOpacity=".6" />
          <stop offset="1" stopColor="#5eead4" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle className="cg-blob cg-blob-1" cx="140" cy="150" r="200" fill="url(#cgTeal)" />
      <circle className="cg-blob cg-blob-2" cx="70" cy="90" r="120" fill="url(#cgCyan)" />
      <rect className="cg-line cg-line-1" x="100" y="0" width="1" height="400" fill="url(#cgLine)" />
      <rect className="cg-line cg-line-2" x="50" y="0" width="1" height="300" fill="url(#cgLine)" />
    </svg>
  );
}
