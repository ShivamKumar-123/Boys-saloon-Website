/**
 * ParallaxHero Component
 * 
 * Creates a parallax scrolling effect for hero sections.
 * Uses GSAP ScrollTrigger for smooth parallax animations.
 */

import React, { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import gsap from 'gsap'

/**
 * ParallaxHero Component
 * @param {object} props - Component props
 * @param {React.ReactNode} props.children - Hero content
 * @param {string} props.backgroundImage - Background image URL
 * @param {number} props.speed - Parallax speed multiplier
 * @param {string} props.overlay - Overlay gradient
 */
const ParallaxHero = ({
  children,
  backgroundImage,
  speed = 0.5,
  overlay = 'linear-gradient(to bottom, rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.9))',
  className = '',
  height = '100vh',
}) => {
  const containerRef = useRef(null)
  const contentRef = useRef(null)

  // Framer Motion scroll progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  // Transform values based on scroll
  const y = useTransform(scrollYProgress, [0, 1], ['0%', `${speed * 50}%`])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.5])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1])

  // GSAP animation for content elements
  useEffect(() => {
    if (!contentRef.current) return

    const ctx = gsap.context(() => {
      // Animate hero content on load
      gsap.from(contentRef.current.children, {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 0.3,
      })
    }, contentRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      style={{ height }}
    >
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{ y, scale }}
      >
        {backgroundImage && (
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
        )}
        
        {/* Overlay gradient */}
        <div
          className="absolute inset-0"
          style={{ background: overlay }}
        />
      </motion.div>

      {/* Animated particles/decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary-500/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        ref={contentRef}
        className="relative z-10 h-full flex flex-col items-center justify-center"
        style={{ opacity }}
      >
        {children}
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-950 to-transparent" />
    </div>
  )
}

export default ParallaxHero
