/**
 * useAuth Hook
 * 
 * Custom hook for accessing authentication context.
 * Provides user state and auth methods.
 */

import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

/**
 * Hook to access authentication context
 * @returns {object} Auth context value
 * @throws {Error} If used outside AuthProvider
 */
const useAuth = () => {
  const context = useContext(AuthContext)
  
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  
  return context
}

export default useAuth
