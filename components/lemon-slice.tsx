'use client'

import { cn } from '@/lib/utils'

interface LemonSliceProps {
  className?: string
  animate?: boolean
  size?: number
}

export function LemonSlice({ className, animate = false, size = 64 }: LemonSliceProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(animate && 'animate-spin-slow', className)}
      aria-hidden="true"
    >
      {/* Outer rind */}
      <circle cx="32" cy="32" r="30" fill="#f5e642" stroke="#c4a62d" strokeWidth="2" />
      
      {/* Inner white pith */}
      <circle cx="32" cy="32" r="24" fill="#faf6e9" />
      
      {/* Center */}
      <circle cx="32" cy="32" r="4" fill="#f5e642" />
      
      {/* Segments */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <line
          key={angle}
          x1="32"
          y1="32"
          x2={32 + 20 * Math.cos((angle * Math.PI) / 180)}
          y2={32 + 20 * Math.sin((angle * Math.PI) / 180)}
          stroke="#f5e642"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
      
      {/* Segment fills */}
      {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((angle) => (
        <path
          key={angle}
          d={`M 32 32 L ${32 + 20 * Math.cos(((angle - 20) * Math.PI) / 180)} ${32 + 20 * Math.sin(((angle - 20) * Math.PI) / 180)} A 20 20 0 0 1 ${32 + 20 * Math.cos(((angle + 20) * Math.PI) / 180)} ${32 + 20 * Math.sin(((angle + 20) * Math.PI) / 180)} Z`}
          fill="#f5e642"
          opacity="0.3"
        />
      ))}
    </svg>
  )
}

export function LemonIcon({ className, size = 24 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse
        cx="12"
        cy="12"
        rx="8"
        ry="10"
        fill="#f5e642"
        stroke="#c4a62d"
        strokeWidth="1.5"
      />
      <path
        d="M12 2C12 2 14 4 14 6"
        stroke="#6b8c42"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="5"
        ry="7"
        fill="#faf6e9"
        opacity="0.4"
      />
    </svg>
  )
}
