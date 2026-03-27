/**
 * Hover3D Component
 * 
 * Creates a 3D tilt effect on hover using mouse position.
 * Includes depth shadow and perspective effects.
 */

import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * Hover3D Component
 * @param {object} props - Component props
 * @param {React.ReactNode} props.children - Content to apply effect to
 * @param {number} props.intensity - Tilt intensity (default: 15)
 * @param {number} props.scale - Hover scale (default: 1.02)
 * @param {boolean} props.shadow - Enable dynamic shadow
 * @param {boolean} props.glare - Enable glare effect
 */
const Hover3D = ({
  children,
  intensity = 15,
  scale = 1.02,
  shadow = true,
  glare = true,
  className = '',
}) => {
  const ref = useRef(null)
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  // Handle mouse movement for 3D effect
  const handleMouseMove = (e) => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const mouseX = e.clientX - centerX
    const mouseY = e.clientY - centerY

    // Calculate rotation based on mouse position
    const rotateXValue = (mouseY / (rect.height / 2)) * -intensity
    const rotateYValue = (mouseX / (rect.width / 2)) * intensity

    setRotateX(rotateXValue)
    setRotateY(rotateYValue)
  }

  // Reset rotation on mouse leave
  const handleMouseLeave = () => {
    setRotateX(0)
    setRotateY(0)
    setIsHovered(false)
  }

  // Calculate dynamic shadow based on rotation
  const shadowX = rotateY * 0.5
  const shadowY = rotateX * -0.5
  const shadowBlur = isHovered ? 30 : 20
  const shadowSpread = isHovered ? -5 : -10

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      style={{
        perspective: '1000px',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="relative w-full h-full"
        animate={{
          rotateX,
          rotateY,
          scale: isHovered ? scale : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 20,
        }}
        style={{
          boxShadow: shadow
            ? `${shadowX}px ${shadowY}px ${shadowBlur}px ${shadowSpread}px rgba(0, 0, 0, 0.3)`
            : 'none',
        }}
      >
        {children}

        {/* Glare effect overlay */}
        {glare && (
          <div
            className="absolute inset-0 pointer-events-none rounded-inherit overflow-hidden"
            style={{
              background: `linear-gradient(
                ${105 + rotateY}deg,
                rgba(255, 255, 255, 0) 0%,
                rgba(255, 255, 255, ${isHovered ? 0.1 : 0}) 50%,
                rgba(255, 255, 255, 0) 100%
              )`,
              borderRadius: 'inherit',
            }}
          />
        )}
      </motion.div>
    </div>
  )
}

export default Hover3D
