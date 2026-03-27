/**
 * Theme Context
 * 
 * Provides theme management functionality with:
 * - Multiple color themes
 * - Persistent theme selection
 * - CSS variable updates
 */

import React, { createContext, useState, useEffect, useCallback } from 'react'
import { getStorageItem, setStorageItem } from '../utils/localStorageHelpers'

// Create the context
export const ThemeContext = createContext(null)

// Storage key
const THEME_STORAGE_KEY = 'elitecuts_theme'

// Available themes
export const THEMES = {
  gold: {
    id: 'gold',
    name: 'Royal Gold',
    description: 'Classic luxury gold theme',
    primary: '#f59e0b',
    primaryLight: '#fbbf24',
    primaryDark: '#d97706',
    accent: '#fef3c7',
    preview: 'from-amber-400 to-amber-600',
  },
  emerald: {
    id: 'emerald',
    name: 'Emerald Elite',
    description: 'Sophisticated green elegance',
    primary: '#10b981',
    primaryLight: '#34d399',
    primaryDark: '#059669',
    accent: '#d1fae5',
    preview: 'from-emerald-400 to-emerald-600',
  },
  sapphire: {
    id: 'sapphire',
    name: 'Sapphire Blue',
    description: 'Cool and professional blue',
    primary: '#3b82f6',
    primaryLight: '#60a5fa',
    primaryDark: '#2563eb',
    accent: '#dbeafe',
    preview: 'from-blue-400 to-blue-600',
  },
  ruby: {
    id: 'ruby',
    name: 'Ruby Red',
    description: 'Bold and passionate red',
    primary: '#ef4444',
    primaryLight: '#f87171',
    primaryDark: '#dc2626',
    accent: '#fee2e2',
    preview: 'from-red-400 to-red-600',
  },
  amethyst: {
    id: 'amethyst',
    name: 'Amethyst Purple',
    description: 'Royal purple sophistication',
    primary: '#8b5cf6',
    primaryLight: '#a78bfa',
    primaryDark: '#7c3aed',
    accent: '#ede9fe',
    preview: 'from-violet-400 to-violet-600',
  },
  rose: {
    id: 'rose',
    name: 'Rose Pink',
    description: 'Modern and trendy pink',
    primary: '#ec4899',
    primaryLight: '#f472b6',
    primaryDark: '#db2777',
    accent: '#fce7f3',
    preview: 'from-pink-400 to-pink-600',
  },
  cyan: {
    id: 'cyan',
    name: 'Cyan Frost',
    description: 'Fresh and modern cyan',
    primary: '#06b6d4',
    primaryLight: '#22d3ee',
    primaryDark: '#0891b2',
    accent: '#cffafe',
    preview: 'from-cyan-400 to-cyan-600',
  },
  orange: {
    id: 'orange',
    name: 'Sunset Orange',
    description: 'Warm and energetic orange',
    primary: '#f97316',
    primaryLight: '#fb923c',
    primaryDark: '#ea580c',
    accent: '#ffedd5',
    preview: 'from-orange-400 to-orange-600',
  },
}

// Default theme
const DEFAULT_THEME = 'gold'

/**
 * Apply theme CSS variables to document
 * Updates all CSS custom properties for consistent theming
 */
const applyTheme = (theme) => {
  const root = document.documentElement
  
  // Core theme colors
  root.style.setProperty('--color-primary', theme.primary)
  root.style.setProperty('--color-primary-light', theme.primaryLight)
  root.style.setProperty('--color-primary-dark', theme.primaryDark)
  root.style.setProperty('--color-accent', theme.accent)
  
  // RGB values for rgba() usage
  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '245, 158, 11'
  }
  
  root.style.setProperty('--color-primary-rgb', hexToRgb(theme.primary))
  root.style.setProperty('--color-primary-light-rgb', hexToRgb(theme.primaryLight))
  root.style.setProperty('--color-primary-dark-rgb', hexToRgb(theme.primaryDark))
  
  // Gradient colors
  root.style.setProperty('--gradient-primary', `linear-gradient(135deg, ${theme.primaryLight}, ${theme.primaryDark})`)
  root.style.setProperty('--gradient-glow', `0 0 20px ${theme.primary}66, 0 0 40px ${theme.primary}33`)
}

/**
 * Theme Provider Component
 */
export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState(DEFAULT_THEME)
  const [loading, setLoading] = useState(true)

  // Load theme from storage on mount
  useEffect(() => {
    const savedTheme = getStorageItem(THEME_STORAGE_KEY)
    if (savedTheme && THEMES[savedTheme]) {
      setCurrentTheme(savedTheme)
      applyTheme(THEMES[savedTheme])
    } else {
      applyTheme(THEMES[DEFAULT_THEME])
    }
    setLoading(false)
  }, [])

  // Change theme
  const changeTheme = useCallback((themeId) => {
    if (THEMES[themeId]) {
      setCurrentTheme(themeId)
      setStorageItem(THEME_STORAGE_KEY, themeId)
      applyTheme(THEMES[themeId])
    }
  }, [])

  // Get current theme object
  const theme = THEMES[currentTheme]

  // Context value
  const value = {
    currentTheme,
    theme,
    themes: THEMES,
    changeTheme,
    loading,
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

export default ThemeContext
