/**
 * Input Component
 * 
 * Glassmorphism styled input field with:
 * - Floating label animation
 * - Error state handling
 * - Icon support
 * - Multiple variants
 */

import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

/**
 * Input Component
 * @param {object} props - Component props
 * @param {string} props.label - Input label
 * @param {string} props.type - Input type
 * @param {string} props.error - Error message
 * @param {React.ReactNode} props.icon - Left icon
 * @param {React.ReactNode} props.rightIcon - Right icon
 * @param {string} props.className - Additional classes
 */
const Input = ({
  label,
  type = 'text',
  error,
  icon,
  rightIcon,
  className = '',
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  // Determine if label should float
  const shouldFloat = isFocused || props.value

  // Handle password visibility toggle
  const inputType = type === 'password' && showPassword ? 'text' : type

  return (
    <div className={`relative ${className}`}>
      {/* Input container */}
      <div className="relative">
        {/* Left icon */}
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400 z-10">
            {icon}
          </div>
        )}

        {/* Input field */}
        <input
          type={inputType}
          className={`
            w-full px-4 pt-6 pb-3
            ${icon ? 'pl-12' : ''}
            ${rightIcon || type === 'password' ? 'pr-12' : ''}
            bg-dark-900/80 backdrop-blur-sm
            border rounded-xl
            text-white text-base placeholder-transparent
            transition-all duration-300
            focus:outline-none
            caret-primary-400
            ${error 
              ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
              : 'border-white/20 focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20'
            }
          `}
          style={{ color: '#ffffff', WebkitTextFillColor: '#ffffff' }}
          placeholder={label}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />

        {/* Floating label - always at top position */}
        <label
          className={`
            absolute top-2 pointer-events-none text-xs font-medium
            transition-colors duration-300
            ${icon ? 'left-12' : 'left-4'}
            ${error ? 'text-red-400' : (isFocused || props.value) ? 'text-primary-400' : 'text-dark-400'}
          `}
        >
          {label}
        </label>

        {/* Password toggle */}
        {type === 'password' && (
          <button
            type="button"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400 hover:text-white transition-colors"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            )}
          </button>
        )}

        {/* Right icon (if not password) */}
        {rightIcon && type !== 'password' && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400">
            {rightIcon}
          </div>
        )}
      </div>

      {/* Error message */}
      <AnimatePresence>
        {error && (
          <motion.p
            className="mt-2 text-sm text-red-400 flex items-center gap-1"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Input
