import { useEffect, useRef, useState } from 'react'

interface CircularProgressProps {
  percentage: number
  size?: number
  strokeWidth?: number
  durationMs?: number
}

export default function CircularProgress({ percentage, size = 140, strokeWidth = 12, durationMs = 2000 }: CircularProgressProps) {
  const [animated, setAnimated] = useState(0)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)

    const start = performance.now()
    const startValue = 0
    const endValue = Math.max(0, Math.min(percentage, 100))

    const tick = (now: number) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / Math.max(1, durationMs))
      // Linear easing to match arc and number
      const current = startValue + (endValue - startValue) * t
      setAnimated(current)
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [percentage, durationMs])

  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference * (1 - Math.max(0, Math.min(animated, 100)) / 100)

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="circular-progress">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="#e5e7eb"
        strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="#10b981"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        style={{
          transform: 'rotate(-90deg)',
          transformOrigin: '50% 50%',
        }}
      />
      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        fontSize={Math.round(size * 0.22)}
        fontWeight={700}
        fill="#111827"
      >
        {Math.round(animated)}%
      </text>
    </svg>
  )
} 