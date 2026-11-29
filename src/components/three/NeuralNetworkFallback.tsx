interface NeuralNetworkFallbackProps {
  variant: 'hero' | 'about'
}

/**
 * Lightweight SVG neural-network placeholder while the Three.js scene lazy-loads
 * or if WebGL is unavailable.
 */
export function NeuralNetworkFallback({ variant }: NeuralNetworkFallbackProps) {
  const nodes =
    variant === 'hero'
      ? [
          { cx: 180, cy: 180, r: 22, core: true },
          { cx: 95, cy: 105, r: 7 },
          { cx: 265, cy: 95, r: 8 },
          { cx: 295, cy: 195, r: 7 },
          { cx: 245, cy: 275, r: 8 },
          { cx: 108, cy: 265, r: 7 },
          { cx: 70, cy: 185, r: 6 },
        ]
      : [
          { cx: 180, cy: 180, r: 18, core: true },
          { cx: 105, cy: 118, r: 6 },
          { cx: 255, cy: 110, r: 7 },
          { cx: 262, cy: 238, r: 6 },
          { cx: 108, cy: 248, r: 7 },
        ]

  const core = nodes[0]

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center"
    >
      <div className="absolute h-56 w-56 rounded-full bg-radial from-[#8179CF]/30 via-[#6259A8]/15 to-transparent blur-2xl" />
      <svg
        viewBox="0 0 360 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-[88%] w-[88%]"
      >
        <defs>
          <radialGradient id={`aiCore-${variant}`} cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#F5F2FF" />
            <stop offset="45%" stopColor="#B1AAF0" />
            <stop offset="100%" stopColor="#6259A8" />
          </radialGradient>
        </defs>

        {nodes.slice(1).map((n, idx) => (
          <line
            key={idx}
            x1={core.cx}
            y1={core.cy}
            x2={n.cx}
            y2={n.cy}
            stroke="#B1AAF0"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
        ))}

        {nodes.map((n, idx) => (
          <circle
            key={idx}
            cx={n.cx}
            cy={n.cy}
            r={n.r}
            fill={n.core ? `url(#aiCore-${variant})` : '#E4E0FF'}
            opacity={n.core ? 0.95 : 0.78}
          />
        ))}
      </svg>
    </div>
  )
}
