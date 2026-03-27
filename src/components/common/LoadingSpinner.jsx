/**
 * Loading Spinner Component
 * 
 * Salon-themed loading animation with:
 * - Animated scissors
 * - Theme-aware colors
 * - Multiple sizes
 */

import React from 'react'
import { motion } from 'framer-motion'

/**
 * Scissors Loading Animation
 */
const ScissorsLoader = ({ size = 'md' }) => {
  const sizes = {
    sm: { container: 40, scissors: 20 },
    md: { container: 60, scissors: 30 },
    lg: { container: 80, scissors: 40 },
    xl: { container: 120, scissors: 60 },
  }

  const { container, scissors } = sizes[size] || sizes.md

  return (
    <div 
      className="relative"
      style={{ width: container, height: container }}
    >
      {/* Rotating circle */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-dashed"
        style={{ borderColor: 'var(--color-primary)' }}
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
      />
      
      {/* Scissors icon */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{ 
          rotate: [0, 10, -10, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ 
          duration: 1.5, 
          repeat: Infinity, 
          ease: 'easeInOut' 
        }}
      >
        <svg 
          width={scissors} 
          height={scissors} 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor"
          style={{ color: 'var(--color-primary)' }}
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <circle cx="6" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <line x1="20" y1="4" x2="8.12" y2="15.88" />
          <line x1="14.47" y1="14.48" x2="20" y2="20" />
          <line x1="8.12" y1="8.12" x2="12" y2="12" />
        </svg>
      </motion.div>
    </div>
  )
}

/**
 * Comb Loading Animation
 */
const CombLoader = ({ size = 'md' }) => {
  const sizes = {
    sm: 30,
    md: 50,
    lg: 70,
    xl: 100,
  }

  const width = sizes[size] || sizes.md

  return (
    <motion.div
      className="flex items-end gap-1"
      style={{ height: width * 0.6 }}
    >
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="rounded-full"
          style={{ 
            width: width / 8,
            backgroundColor: 'var(--color-primary)',
          }}
          animate={{
            height: [width * 0.3, width * 0.6, width * 0.3],
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.1,
            ease: 'easeInOut',
          }}
        />
      ))}
    </motion.div>
  )
}

/**
 * Barber Pole Loading Animation
 */
const BarberPoleLoader = ({ size = 'md' }) => {
  const sizes = {
    sm: { width: 20, height: 40 },
    md: { width: 30, height: 60 },
    lg: { width: 40, height: 80 },
    xl: { width: 50, height: 100 },
  }

  const { width, height } = sizes[size] || sizes.md

  return (
    <div 
      className="relative overflow-hidden rounded-full"
      style={{ 
        width, 
        height,
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        border: '2px solid rgba(255,255,255,0.1)',
      }}
    >
      <motion.div
        className="absolute inset-0"
        style={{
          background: `repeating-linear-gradient(
            45deg,
            var(--color-primary),
            var(--color-primary) 10px,
            transparent 10px,
            transparent 20px,
            #ef4444 20px,
            #ef4444 30px,
            transparent 30px,
            transparent 40px
          )`,
          backgroundSize: '200% 200%',
        }}
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    </div>
  )
}

/**
 * Main Loading Spinner Component
 */
const LoadingSpinner = ({ 
  variant = 'scissors', 
  size = 'md',
  text = '',
  fullScreen = false,
  overlay = false,
}) => {
  const loaders = {
    scissors: ScissorsLoader,
    comb: CombLoader,
    pole: BarberPoleLoader,
  }

  const Loader = loaders[variant] || ScissorsLoader

  const content = (
    <div className="flex flex-col items-center gap-4">
      <Loader size={size} />
      {text && (
        <motion.p
          className="text-sm font-medium"
          style={{ color: 'var(--color-primary)' }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          {text}
        </motion.p>
      )}
    </div>
  )

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark-950">
        {content}
      </div>
    )
  }

  if (overlay) {
    return (
      <div className="absolute inset-0 z-40 flex items-center justify-center bg-dark-950/80 backdrop-blur-sm">
        {content}
      </div>
    )
  }

  return content
}

export default LoadingSpinner
