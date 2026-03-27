/**
 * FloatingGlassCards Component
 * 
 * Creates floating glassmorphism cards with subtle animations.
 * Used for decorative elements and feature highlights.
 */

import React from 'react'
import { motion } from 'framer-motion'

/**
 * Single Floating Glass Card
 */
const FloatingCard = ({
  children,
  delay = 0,
  duration = 6,
  className = '',
  style = {},
}) => {
  return (
    <motion.div
      className={`
        glass-card p-6
        ${className}
      `}
      style={style}
      initial={{ y: 0, opacity: 0 }}
      animate={{
        y: [0, -20, 0],
        opacity: 1,
      }}
      transition={{
        y: {
          duration,
          repeat: Infinity,
          ease: 'easeInOut',
          delay,
        },
        opacity: {
          duration: 0.6,
          delay: delay * 0.5,
        },
      }}
    >
      {children}
    </motion.div>
  )
}

/**
 * FloatingGlassCards Container
 * Renders multiple floating cards with staggered animations
 */
const FloatingGlassCards = ({
  cards = [],
  className = '',
}) => {
  return (
    <div className={`relative ${className}`}>
      {cards.map((card, index) => (
        <FloatingCard
          key={index}
          delay={index * 0.5}
          duration={5 + index}
          className={card.className}
          style={card.style}
        >
          {card.content}
        </FloatingCard>
      ))}
    </div>
  )
}

/**
 * Decorative Floating Elements
 * Pre-configured floating elements for backgrounds
 */
export const FloatingDecorations = ({ className = '' }) => {
  const decorations = [
    { size: 'w-32 h-32', position: 'top-20 left-10', delay: 0 },
    { size: 'w-24 h-24', position: 'top-40 right-20', delay: 1 },
    { size: 'w-40 h-40', position: 'bottom-32 left-1/4', delay: 0.5 },
    { size: 'w-20 h-20', position: 'bottom-20 right-1/3', delay: 1.5 },
    { size: 'w-28 h-28', position: 'top-1/3 right-10', delay: 2 },
  ]

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {decorations.map((deco, index) => (
        <motion.div
          key={index}
          className={`
            absolute ${deco.size} ${deco.position}
            rounded-full
            bg-gradient-to-br from-primary-500/10 to-primary-600/5
            backdrop-blur-3xl
            border border-white/5
          `}
          animate={{
            y: [0, -30, 0],
            x: [0, 10, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 8 + index * 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: deco.delay,
          }}
        />
      ))}

      {/* Gradient orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary-500/5 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-primary-600/5 blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  )
}

/**
 * Glass Card with Glow Effect
 */
export const GlowingGlassCard = ({
  children,
  glowColor = 'rgba(251, 191, 36, 0.3)',
  className = '',
}) => {
  return (
    <motion.div
      className={`
        relative glass-card overflow-hidden
        ${className}
      `}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      {/* Glow effect */}
      <motion.div
        className="absolute -inset-1 rounded-2xl opacity-0"
        style={{
          background: `radial-gradient(circle at center, ${glowColor}, transparent 70%)`,
        }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  )
}

FloatingGlassCards.Card = FloatingCard
FloatingGlassCards.Decorations = FloatingDecorations
FloatingGlassCards.Glowing = GlowingGlassCard

export default FloatingGlassCards
