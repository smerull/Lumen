export default function AlthieraLogo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="lumg" x1="0" y1="0" x2="32" y2="32">
          <stop offset="0" stopColor="#7C3AED" />
          <stop offset="1" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="13" stroke="url(#lumg)" strokeWidth="2.5" />
      <circle cx="16" cy="16" r="5" fill="url(#lumg)" />
    </svg>
  )
}
