/**
 * useTheme Hook
 * 
 * Custom hook for accessing theme context.
 */

import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

/**
 * Hook to access theme context
 * @returns {object} Theme context value
 * @throws {Error} If used outside ThemeProvider
 */
const useTheme = () => {
  const context = useContext(ThemeContext)
  
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  
  return context
}

export default useTheme
