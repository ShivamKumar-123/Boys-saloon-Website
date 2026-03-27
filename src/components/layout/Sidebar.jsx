/**
 * Sidebar Component
 * 
 * Collapsible sidebar for booking flow and user dashboard.
 * Features glassmorphism design with smooth animations.
 */

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronRight } from 'lucide-react'

/**
 * Sidebar Component
 * @param {object} props - Component props
 * @param {boolean} props.isOpen - Sidebar visibility state
 * @param {function} props.onClose - Close handler
 * @param {string} props.title - Sidebar title
 * @param {React.ReactNode} props.children - Sidebar content
 * @param {string} props.position - Sidebar position: 'left' or 'right'
 */
const Sidebar = ({
  isOpen,
  onClose,
  title,
  children,
  position = 'right',
  className = '',
}) => {
  // Animation variants based on position
  const sidebarVariants = {
    hidden: {
      x: position === 'right' ? '100%' : '-100%',
      opacity: 0,
    },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      },
    },
    exit: {
      x: position === 'right' ? '100%' : '-100%',
      opacity: 0,
      transition: {
        duration: 0.2,
      },
    },
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40 bg-dark-950/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Sidebar */}
          <motion.aside
            className={`
              fixed top-0 ${position === 'right' ? 'right-0' : 'left-0'} 
              z-50 h-full w-full max-w-md
              bg-dark-900/95 backdrop-blur-xl
              border-${position === 'right' ? 'l' : 'r'} border-white/10
              flex flex-col
              ${className}
            `}
            variants={sidebarVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <h2 className="text-xl font-semibold text-white">{title}</h2>
              <motion.button
                className="p-2 rounded-lg text-dark-400 hover:text-white hover:bg-white/10 transition-colors"
                onClick={onClose}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={20} />
              </motion.button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto scrollbar-custom p-6">
              {children}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

/**
 * Sidebar Navigation Item
 */
export const SidebarNavItem = ({
  icon: Icon,
  label,
  isActive,
  onClick,
  badge,
}) => {
  return (
    <motion.button
      className={`
        w-full flex items-center justify-between px-4 py-3 rounded-xl
        transition-colors
        ${isActive 
          ? 'bg-primary-500/10 text-primary-400 border border-primary-500/30' 
          : 'text-dark-300 hover:bg-white/5 hover:text-white'
        }
      `}
      onClick={onClick}
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center gap-3">
        {Icon && <Icon size={20} />}
        <span className="font-medium">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        {badge && (
          <span className="px-2 py-0.5 text-xs rounded-full bg-primary-500 text-dark-950">
            {badge}
          </span>
        )}
        <ChevronRight size={16} className="text-dark-500" />
      </div>
    </motion.button>
  )
}

/**
 * Sidebar Section
 */
export const SidebarSection = ({ title, children }) => {
  return (
    <div className="mb-6">
      {title && (
        <h3 className="text-xs font-semibold text-dark-500 uppercase tracking-wider mb-3 px-4">
          {title}
        </h3>
      )}
      <div className="space-y-1">
        {children}
      </div>
    </div>
  )
}

Sidebar.NavItem = SidebarNavItem
Sidebar.Section = SidebarSection

export default Sidebar
