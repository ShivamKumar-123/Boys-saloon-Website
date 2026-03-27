/**
 * useBookings Hook
 * 
 * Custom hook for accessing booking context.
 * Provides booking state and management methods.
 */

import { useContext } from 'react'
import { BookingContext } from '../context/BookingContext'

/**
 * Hook to access booking context
 * @returns {object} Booking context value
 * @throws {Error} If used outside BookingProvider
 */
const useBookings = () => {
  const context = useContext(BookingContext)
  
  if (!context) {
    throw new Error('useBookings must be used within a BookingProvider')
  }
  
  return context
}

export default useBookings
