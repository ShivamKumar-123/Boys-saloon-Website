/**
 * Button Component
 * 
 * Reusable button with multiple variants:
 * - primary: Theme gradient with neon glow
 * - secondary: Ghost/outline style
 * - ghost: Transparent with hover effect
 * 
 * Includes Framer Motion animations for hover and tap.
 * Uses CSS variables for theme-aware colors.
 */

import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

// Size configurations
const sizes = {
  sm: 'px-4 py-2 text-sm rounded-lg',
  md: 'px-6 py-3 text-base rounded-xl',
  lg: 'px-8 py-4 text-lg rounded-xl',
  xl: 'px-10 py-5 text-xl rounded-2xl',
}

// Variant-specific classes
const variantClasses = {
  primary: 'text-dark-950 font-semibold border-0',
  secondary: 'bg-transparent border-2 font-medium',
  ghost: 'bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 hover:border-white/20',
  danger: 'bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold hover:from-red-600 hover:to-red-700',
}

// Get dynamic styles based on variant (uses CSS variables for theme colors)
const getVariantStyles = (variant) => {
  switch (variant) {
    case 'primary':
      return {
        background: 'var(--gradient-primary)',
        boxShadow: '0 0 20px rgba(var(--color-primary-rgb), 0.4)',
      }
    case 'secondary':
      return {
        borderColor: 'rgba(var(--color-primary-rgb), 0.5)',
        color: 'var(--color-primary)',
      }
    default:
      return {}
  }
}

/**
 * Button Component
 * 
 * @param {string} to - If provided, renders as a Link instead of button
 */
const Button = ({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
  children,
  icon,
  className = '',
  to,
  ...props
}) => {
  // Combine all classes
  const buttonClasses = `
    relative inline-flex items-center justify-center gap-2
    transition-all duration-300 ease-out cursor-pointer
    disabled:opacity-50 disabled:cursor-not-allowed
    ${variantClasses[variant] || ''}
    ${sizes[size]}
    ${fullWidth ? 'w-full' : ''}
    ${className}
  `.trim()

  const content = (
    <>
      {/* Loading spinner */}
      {loading && (
        <svg
          className="animate-spin h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      
      {/* Icon */}
      {!loading && icon && <span className="flex-shrink-0">{icon}</span>}
      
      {/* Button text */}
      <span>{children}</span>
      
      {/* Shine effect for primary variant */}
      {variant === 'primary' && !disabled && (
        <motion.div
          className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none"
          initial={{ x: '-100%' }}
          whileHover={{ x: '100%' }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
        </motion.div>
      )}
    </>
  )

  // If 'to' prop is provided, render as Link
  if (to) {
    return (
      <Link
        to={to}
        className={buttonClasses}
        style={getVariantStyles(variant)}
        {...props}
      >
        {content}
      </Link>
    )
  }

  // Otherwise render as button
  return (
    <motion.button
      className={buttonClasses}
      style={getVariantStyles(variant)}
      disabled={disabled || loading}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      transition={{ duration: 0.2 }}
      {...props}
    >
      {content}
    </motion.button>
  )
}

export default Button
