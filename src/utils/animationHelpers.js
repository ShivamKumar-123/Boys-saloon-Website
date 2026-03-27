/**
 * Animation Helpers
 * 
 * Utility functions and configurations for GSAP and Framer Motion animations.
 * Provides reusable animation presets and helper functions.
 */

// ============================================
// FRAMER MOTION VARIANTS
// ============================================

/**
 * Fade in animation variants
 */
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' }
  },
  exit: { 
    opacity: 0,
    transition: { duration: 0.3, ease: 'easeIn' }
  }
}

/**
 * Fade in with upward movement
 */
export const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
  },
  exit: { 
    opacity: 0, 
    y: -20,
    transition: { duration: 0.3 }
  }
}

/**
 * Fade in with downward movement
 */
export const fadeInDown = {
  hidden: { opacity: 0, y: -40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

/**
 * Fade in from left
 */
export const fadeInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

/**
 * Fade in from right
 */
export const fadeInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

/**
 * Scale up animation
 */
export const scaleUp = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }
  },
  exit: { 
    opacity: 0, 
    scale: 0.9,
    transition: { duration: 0.3 }
  }
}

/**
 * Stagger children animation container
 */
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    }
  }
}

/**
 * Stagger children with faster timing
 */
export const staggerContainerFast = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    }
  }
}

/**
 * Card hover animation
 */
export const cardHover = {
  rest: { 
    scale: 1,
    y: 0,
    transition: { duration: 0.3, ease: 'easeOut' }
  },
  hover: { 
    scale: 1.02,
    y: -8,
    transition: { duration: 0.3, ease: 'easeOut' }
  }
}

/**
 * Button hover animation
 */
export const buttonHover = {
  rest: { scale: 1 },
  hover: { scale: 1.05 },
  tap: { scale: 0.98 }
}

/**
 * Page transition variants
 */
export const pageTransition = {
  initial: { 
    opacity: 0, 
    y: 20,
    filter: 'blur(10px)'
  },
  animate: { 
    opacity: 1, 
    y: 0,
    filter: 'blur(0px)',
    transition: { 
      duration: 0.5, 
      ease: [0.25, 0.46, 0.45, 0.94] 
    }
  },
  exit: { 
    opacity: 0, 
    y: -20,
    filter: 'blur(10px)',
    transition: { 
      duration: 0.3, 
      ease: 'easeIn' 
    }
  }
}

/**
 * Modal animation variants
 */
export const modalOverlay = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.3 }
  },
  exit: { 
    opacity: 0,
    transition: { duration: 0.2, delay: 0.1 }
  }
}

export const modalContent = {
  hidden: { 
    opacity: 0, 
    scale: 0.9,
    y: 20
  },
  visible: { 
    opacity: 1, 
    scale: 1,
    y: 0,
    transition: { 
      duration: 0.4, 
      ease: [0.25, 0.46, 0.45, 0.94] 
    }
  },
  exit: { 
    opacity: 0, 
    scale: 0.95,
    y: 10,
    transition: { duration: 0.2 }
  }
}

/**
 * Floating animation for decorative elements
 */
export const floating = {
  animate: {
    y: [0, -20, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
}

/**
 * Pulse glow animation
 */
export const pulseGlow = {
  animate: {
    boxShadow: [
      '0 0 20px rgba(251, 191, 36, 0.4)',
      '0 0 40px rgba(251, 191, 36, 0.6)',
      '0 0 20px rgba(251, 191, 36, 0.4)'
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
}

// ============================================
// GSAP ANIMATION HELPERS
// ============================================

/**
 * GSAP scroll trigger defaults
 */
export const scrollTriggerDefaults = {
  start: 'top 80%',
  end: 'bottom 20%',
  toggleActions: 'play none none reverse',
}

/**
 * GSAP ease presets
 */
export const gsapEase = {
  smooth: 'power2.out',
  bounce: 'back.out(1.7)',
  elastic: 'elastic.out(1, 0.5)',
  expo: 'expo.out',
  circ: 'circ.out',
}

/**
 * Create GSAP timeline with common settings
 * @param {object} options - Timeline options
 * @returns {object} Timeline configuration
 */
export const createTimeline = (options = {}) => ({
  defaults: {
    duration: 0.8,
    ease: gsapEase.smooth,
  },
  ...options,
})

// ============================================
// 3D TRANSFORM HELPERS
// ============================================

/**
 * Calculate 3D rotation based on mouse position
 * @param {number} x - Mouse X position
 * @param {number} y - Mouse Y position
 * @param {object} rect - Element bounding rect
 * @param {number} intensity - Rotation intensity (default: 15)
 * @returns {object} Rotation values { rotateX, rotateY }
 */
export const calculate3DRotation = (x, y, rect, intensity = 15) => {
  const centerX = rect.left + rect.width / 2
  const centerY = rect.top + rect.height / 2
  
  const rotateX = ((y - centerY) / (rect.height / 2)) * -intensity
  const rotateY = ((x - centerX) / (rect.width / 2)) * intensity
  
  return { rotateX, rotateY }
}

/**
 * Calculate parallax offset based on scroll position
 * @param {number} scrollY - Current scroll position
 * @param {number} elementTop - Element's top position
 * @param {number} speed - Parallax speed multiplier
 * @returns {number} Offset value
 */
export const calculateParallax = (scrollY, elementTop, speed = 0.5) => {
  return (scrollY - elementTop) * speed
}

// ============================================
// SPRING CONFIGURATIONS
// ============================================

/**
 * Spring configurations for Framer Motion
 */
export const springs = {
  gentle: { type: 'spring', stiffness: 100, damping: 15 },
  wobbly: { type: 'spring', stiffness: 180, damping: 12 },
  stiff: { type: 'spring', stiffness: 300, damping: 20 },
  slow: { type: 'spring', stiffness: 50, damping: 20 },
  molasses: { type: 'spring', stiffness: 30, damping: 25 },
}
