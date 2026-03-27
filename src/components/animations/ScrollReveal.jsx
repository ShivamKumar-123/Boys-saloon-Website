/**
 * ScrollReveal Component
 * 
 * Reveals content with animation when scrolled into view.
 * Uses Framer Motion's useInView hook for intersection detection.
 */

import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

// Animation direction variants
const directions = {
  up: { y: 60, x: 0 },
  down: { y: -60, x: 0 },
  left: { x: 60, y: 0 },
  right: { x: -60, y: 0 },
  none: { x: 0, y: 0 },
}

/**
 * ScrollReveal Component
 * @param {object} props - Component props
 * @param {React.ReactNode} props.children - Content to reveal
 * @param {string} props.direction - Animation direction
 * @param {number} props.delay - Animation delay in seconds
 * @param {number} props.duration - Animation duration in seconds
 * @param {boolean} props.once - Animate only once
 * @param {number} props.threshold - Viewport threshold (0-1)
 */
const ScrollReveal = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.6,
  once = true,
  threshold = 0.2,
  className = '',
}) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { 
    once, 
    amount: threshold,
  })

  const directionOffset = directions[direction] || directions.up

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{
        opacity: 0,
        ...directionOffset,
      }}
      animate={{
        opacity: isInView ? 1 : 0,
        x: isInView ? 0 : directionOffset.x,
        y: isInView ? 0 : directionOffset.y,
      }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      {children}
    </motion.div>
  )
}

/**
 * ScrollRevealGroup Component
 * Staggers children animations
 */
export const ScrollRevealGroup = ({
  children,
  staggerDelay = 0.1,
  direction = 'up',
  className = '',
}) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const directionOffset = directions[direction] || directions.up

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: {
      opacity: 0,
      ...directionOffset,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {React.Children.map(children, (child) => (
        <motion.div variants={itemVariants}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  )
}

export default ScrollReveal
