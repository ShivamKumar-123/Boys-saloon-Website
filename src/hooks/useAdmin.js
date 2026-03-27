/**
 * useAdmin Hook
 * 
 * Custom hook for accessing admin context.
 */

import { useContext } from 'react'
import { AdminContext } from '../context/AdminContext'

/**
 * Hook to access admin context
 * @returns {object} Admin context value
 * @throws {Error} If used outside AdminProvider
 */
const useAdmin = () => {
  const context = useContext(AdminContext)
  
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider')
  }
  
  return context
}

export default useAdmin
