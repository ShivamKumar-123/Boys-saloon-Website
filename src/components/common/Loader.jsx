/**
 * Loader Component
 * 
 * Animated loading indicators:
 * - Spinner: Rotating circle
 * - Dots: Bouncing dots
 * - Pulse: Pulsing circle
 * - Bars: Animated bars
 */

import React from 'react'
import { motion } from 'framer-motion'

// Size configurations
const sizes = {
  sm: { spinner: 'w-5 h-5', dots: 'w-2 h-2', bars: 'w-1 h-4' },
  md: { spinner: 'w-8 h-8', dots: 'w-3 h-3', bars: 'w-1.5 h-6' },
  lg: { spinner: 'w-12 h-12', dots: 'w-4 h-4', bars: 'w-2 h-8' },
  xl: { spinner: 'w-16 h-16', dots: 'w-5 h-5', bars: 'w-2.5 h-10' },
}

/**
 * Spinner Loader
 */
const Spinner = ({ size = 'md', className = '' }) => (
  <motion.div
    className={`${sizes[size].spinner} ${className}`}
    animate={{ rotate: 360 }}
    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
  >
    <svg
      className="w-full h-full text-primary-500"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  </motion.div>
)

/**
 * Bouncing Dots Loader
 */
const Dots = ({ size = 'md', className = '' }) => {
  const dotVariants = {
    initial: { y: 0 },
    animate: { y: -10 },
  }

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {[0, 1, 2].map((index) => (
        <motion.div
          key={index}
          className={`${sizes[size].dots} rounded-full bg-primary-500`}
          variants={dotVariants}
          initial="initial"
          animate="animate"
          transition={{
            duration: 0.4,
            repeat: Infinity,
            repeatType: 'reverse',
            delay: index * 0.15,
          }}
        />
      ))}
    </div>
  )
}

/**
 * Pulse Loader
 */
const Pulse = ({ size = 'md', className = '' }) => (
  <div className={`relative ${sizes[size].spinner} ${className}`}>
    <motion.div
      className="absolute inset-0 rounded-full bg-primary-500"
      animate={{
        scale: [1, 1.5, 1],
        opacity: [0.5, 0, 0.5],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
    <motion.div
      className="absolute inset-0 rounded-full bg-primary-500"
      animate={{
        scale: [1, 1.3, 1],
        opacity: [0.7, 0.2, 0.7],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: 0.2,
      }}
    />
    <div className="absolute inset-2 rounded-full bg-primary-500" />
  </div>
)

/**
 * Bars Loader
 */
const Bars = ({ size = 'md', className = '' }) => {
  const barVariants = {
    initial: { scaleY: 0.5 },
    animate: { scaleY: 1 },
  }

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {[0, 1, 2, 3, 4].map((index) => (
        <motion.div
          key={index}
          className={`${sizes[size].bars} rounded-full bg-primary-500 origin-bottom`}
          variants={barVariants}
          initial="initial"
          animate="animate"
          transition={{
            duration: 0.4,
            repeat: Infinity,
            repeatType: 'reverse',
            delay: index * 0.1,
          }}
        />
      ))}
    </div>
  )
}

/**
 * Full Page Loader
 */
const FullPage = ({ text = 'Loading...' }) => (
  <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-dark-950">
    {/* Animated logo */}
    <motion.div
      className="mb-8"
      animate={{
        scale: [1, 1.1, 1],
        opacity: [0.8, 1, 0.8],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-neon-lg">
        <span className="text-3xl font-display font-bold text-dark-950">E</span>
      </div>
    </motion.div>

    {/* Loading bars */}
    <Bars size="lg" />

    {/* Loading text */}
    <motion.p
      className="mt-6 text-dark-400 text-lg"
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 1.5, repeat: Infinity }}
    >
      {text}
    </motion.p>
  </div>
)

/**
 * Main Loader Component
 * @param {object} props - Component props
 * @param {string} props.variant - Loader type: spinner, dots, pulse, bars, fullpage
 * @param {string} props.size - Loader size
 * @param {string} props.text - Loading text (for fullpage)
 */
const Loader = ({ variant = 'spinner', size = 'md', text, className = '' }) => {
  const loaders = {
    spinner: <Spinner size={size} className={className} />,
    dots: <Dots size={size} className={className} />,
    pulse: <Pulse size={size} className={className} />,
    bars: <Bars size={size} className={className} />,
    fullpage: <FullPage text={text} />,
  }

  return loaders[variant] || loaders.spinner
}

// Export individual components for direct use
Loader.Spinner = Spinner
Loader.Dots = Dots
Loader.Pulse = Pulse
Loader.Bars = Bars
Loader.FullPage = FullPage

export default Loader
