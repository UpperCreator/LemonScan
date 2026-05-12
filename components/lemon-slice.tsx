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
      {/* Outer glow */}
      <circle cx="32" cy="32" r="30" fill="url(#glowGradient)" opacity="0.3" />
      
      {/* Outer rind - emerald */}
      <circle cx="32" cy="32" r="28" fill="#10b981" stroke="#059669" strokeWidth="2" />
      
      {/* Inner pith - lighter */}
      <circle cx="32" cy="32" r="22" fill="#0a0a0a" stroke="#1a1a1a" strokeWidth="1" />
      
      {/* Center */}
      <circle cx="32" cy="32" r="4" fill="#10b981" />
      
      {/* Segments */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <line
          key={angle}
          x1="32"
          y1="32"
          x2={32 + 18 * Math.cos((angle * Math.PI) / 180)}
          y2={32 + 18 * Math.sin((angle * Math.PI) / 180)}
          stroke="#10b981"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.6"
        />
      ))}
      
      {/* Segment fills */}
      {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((angle) => (
        <path
          key={angle}
          d={`M 32 32 L ${32 + 18 * Math.cos(((angle - 18) * Math.PI) / 180)} ${32 + 18 * Math.sin(((angle - 18) * Math.PI) / 180)} A 18 18 0 0 1 ${32 + 18 * Math.cos(((angle + 18) * Math.PI) / 180)} ${32 + 18 * Math.sin(((angle + 18) * Math.PI) / 180)} Z`}
          fill="#10b981"
          opacity="0.15"
        />
      ))}
      
      <defs>
        <radialGradient id="glowGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
        </radialGradient>
      </defs>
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
      {/* Glow */}
      <ellipse
        cx="12"
        cy="12"
        rx="9"
        ry="11"
        fill="#10b981"
        opacity="0.2"
      />
      
      {/* Main lemon shape */}
      <ellipse
        cx="12"
        cy="12"
        rx="7"
        ry="9"
        fill="#10b981"
        stroke="#059669"
        strokeWidth="1.5"
      />
      
      {/* Stem */}
      <path
        d="M12 3C12 3 13.5 4.5 13.5 6"
        stroke="#34d399"
        strokeWidth="2"
        strokeLinecap="round"
      />
      
      {/* Highlight */}
      <ellipse
        cx="10"
        cy="10"
        rx="3"
        ry="4"
        fill="#34d399"
        opacity="0.3"
      />
    </svg>
  )
}
