/**
 * Booking Context
 * 
 * Provides booking state and methods throughout the app.
 * Handles creating, updating, and canceling bookings with localStorage persistence.
 * Services and barbers data is synced with AdminContext via localStorage.
 */

import React, { createContext, useState, useEffect, useCallback, useRef } from 'react'
import { STORAGE_KEYS, getStorageItem, setStorageItem } from '../utils/localStorageHelpers'

// Create the context
export const BookingContext = createContext(null)

// Booking status types
export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
}

// Storage keys for admin data (must match AdminContext)
const ADMIN_STORAGE_KEYS = {
  SERVICES: 'elitecuts_services',
  BARBERS: 'elitecuts_barbers',
}

// Default services data (used if no admin data exists)
const DEFAULT_SERVICES = [
  {
    id: 1,
    name: 'Classic Haircut',
    description: 'Traditional haircut with precision styling',
    duration: 30,
    price: 35,
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400',
    active: true,
  },
  {
    id: 2,
    name: 'Beard Styling',
    description: 'Expert beard trim and shaping',
    duration: 20,
    price: 25,
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400',
    active: true,
  },
  {
    id: 3,
    name: 'Hair Coloring',
    description: 'Professional color treatment',
    duration: 60,
    price: 75,
    image: 'https://images.unsplash.com/photo-1560869713-bf0cd9d78694?w=400',
    active: true,
  },
  {
    id: 4,
    name: 'Premium Grooming',
    description: 'Full grooming package with hot towel',
    duration: 45,
    price: 55,
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400',
    active: true,
  },
  {
    id: 5,
    name: 'Fade Haircut',
    description: 'Modern fade with clean lines',
    duration: 40,
    price: 45,
    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400',
    active: true,
  },
  {
    id: 6,
    name: 'Kids Haircut',
    description: 'Gentle haircut for young gentlemen',
    duration: 25,
    price: 25,
    image: 'https://images.unsplash.com/photo-1634480537414-5d07807e2cff?w=400',
    active: true,
  },
]

// Default barbers data (used if no admin data exists)
const DEFAULT_BARBERS = [
  {
    id: 1,
    name: 'Marcus Johnson',
    specialty: 'Fade Specialist',
    experience: 8,
    rating: 4.9,
    reviews: 234,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    bio: 'Master barber with expertise in modern fades and classic cuts.',
    workingDays: [1, 2, 3, 4, 5, 6],
    workingHours: { start: '09:00', end: '19:00' },
    active: true,
  },
  {
    id: 2,
    name: 'David Chen',
    specialty: 'Beard Expert',
    experience: 6,
    rating: 4.8,
    reviews: 189,
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    bio: 'Specializing in beard styling and traditional hot towel shaves.',
    workingDays: [1, 2, 3, 4, 5],
    workingHours: { start: '10:00', end: '20:00' },
    active: true,
  },
  {
    id: 3,
    name: 'James Wilson',
    specialty: 'Color Specialist',
    experience: 10,
    rating: 4.9,
    reviews: 312,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    bio: 'Award-winning colorist with a passion for creative transformations.',
    workingDays: [2, 3, 4, 5, 6],
    workingHours: { start: '09:00', end: '18:00' },
    active: true,
  },
  {
    id: 4,
    name: 'Michael Brown',
    specialty: 'Classic Cuts',
    experience: 12,
    rating: 5.0,
    reviews: 456,
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
    bio: 'Old-school barber bringing timeless techniques to modern styles.',
    workingDays: [1, 2, 3, 4, 5, 6],
    workingHours: { start: '08:00', end: '17:00' },
    active: true,
  },
]

/**
 * Booking Provider Component
 * Wraps the app to provide booking functionality
 */
export const BookingProvider = ({ children }) => {
  // All bookings
  const [bookings, setBookings] = useState([])
  // Services and barbers from admin (synced via localStorage)
  const [services, setServices] = useState([])
  const [barbers, setBarbers] = useState([])
  // Current booking being created
  const [currentBooking, setCurrentBooking] = useState({
    service: null,
    barber: null,
    date: null,
    time: null,
  })
  // Loading state
  const [loading, setLoading] = useState(true)

  // Load initial data from localStorage on mount
  useEffect(() => {
    // Load bookings
    const storedBookings = getStorageItem(STORAGE_KEYS.BOOKINGS, [])
    setBookings(storedBookings)
    
    // Load services from admin storage (filter only active ones)
    const storedServices = getStorageItem(ADMIN_STORAGE_KEYS.SERVICES, DEFAULT_SERVICES)
    setServices(storedServices.filter(s => s.active !== false))
    
    // Load barbers from admin storage (filter only active ones)
    const storedBarbers = getStorageItem(ADMIN_STORAGE_KEYS.BARBERS, DEFAULT_BARBERS)
    setBarbers(storedBarbers.filter(b => b.active !== false))
    
    setLoading(false)
  }, [])

  // Listen for admin data changes (same tab)
  useEffect(() => {
    const handleAdminDataChanged = () => {
      const storedServices = getStorageItem(ADMIN_STORAGE_KEYS.SERVICES, DEFAULT_SERVICES)
      setServices(storedServices.filter(s => s.active !== false))
      
      const storedBarbers = getStorageItem(ADMIN_STORAGE_KEYS.BARBERS, DEFAULT_BARBERS)
      setBarbers(storedBarbers.filter(b => b.active !== false))
    }
    
    window.addEventListener('adminDataChanged', handleAdminDataChanged)
    
    return () => {
      window.removeEventListener('adminDataChanged', handleAdminDataChanged)
    }
  }, [])

  // Save bookings to localStorage whenever they change (skip initial load)
  const isInitialMount = useRef(true)
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false
      return
    }
    if (!loading) {
      setStorageItem(STORAGE_KEYS.BOOKINGS, bookings)
    }
  }, [bookings, loading])

  /**
   * Create a new booking
   * @param {object} bookingData - Booking details
   * @returns {object} Result with success status
   */
  const createBooking = useCallback((bookingData) => {
    try {
      const newBooking = {
        id: Date.now().toString(),
        ...bookingData,
        status: BOOKING_STATUS.PENDING, // Bookings start as pending until admin confirms
        createdAt: new Date().toISOString(),
      }
      
      setBookings(prev => [...prev, newBooking])
      
      // Reset current booking
      setCurrentBooking({
        service: null,
        barber: null,
        date: null,
        time: null,
      })
      
      return { success: true, booking: newBooking }
    } catch (error) {
      return { success: false, error: 'Failed to create booking' }
    }
  }, [])

  /**
   * Confirm a booking (admin only)
   * @param {string} bookingId - Booking ID to confirm
   * @returns {object} Result with success status
   */
  const confirmBooking = useCallback((bookingId) => {
    try {
      setBookings(prev => 
        prev.map(booking => 
          booking.id === bookingId 
            ? { ...booking, status: BOOKING_STATUS.CONFIRMED }
            : booking
        )
      )
      return { success: true }
    } catch (error) {
      return { success: false, error: 'Failed to confirm booking' }
    }
  }, [])

  /**
   * Cancel a booking
   * @param {string} bookingId - Booking ID to cancel
   * @returns {object} Result with success status
   */
  const cancelBooking = useCallback((bookingId) => {
    try {
      setBookings(prev => 
        prev.map(booking => 
          booking.id === bookingId 
            ? { ...booking, status: BOOKING_STATUS.CANCELLED }
            : booking
        )
      )
      return { success: true }
    } catch (error) {
      return { success: false, error: 'Failed to cancel booking' }
    }
  }, [])

  /**
   * Get bookings for a specific user
   * @param {string} userId - User ID
   * @returns {array} User's bookings
   */
  const getUserBookings = useCallback((userId) => {
    return bookings.filter(booking => booking.userId === userId)
  }, [bookings])

  /**
   * Get bookings for a specific barber on a date
   * @param {string} barberId - Barber ID
   * @param {string} date - Date string (YYYY-MM-DD)
   * @returns {array} Barber's bookings for the date
   */
  const getBarberBookings = useCallback((barberId, date) => {
    return bookings.filter(
      booking => 
        booking.barberId === barberId && 
        booking.date === date &&
        booking.status !== BOOKING_STATUS.CANCELLED
    )
  }, [bookings])

  /**
   * Check if a time slot is available
   * @param {string} barberId - Barber ID
   * @param {string} date - Date string
   * @param {string} time - Time string
   * @returns {boolean} Availability status
   */
  const isSlotAvailable = useCallback((barberId, date, time) => {
    const barberBookings = getBarberBookings(barberId, date)
    return !barberBookings.some(booking => booking.time === time)
  }, [getBarberBookings])

  /**
   * Update current booking step
   * @param {object} updates - Partial booking updates
   */
  const updateCurrentBooking = useCallback((updates) => {
    setCurrentBooking(prev => ({ ...prev, ...updates }))
  }, [])

  /**
   * Reset current booking
   */
  const resetCurrentBooking = useCallback(() => {
    setCurrentBooking({
      service: null,
      barber: null,
      date: null,
      time: null,
    })
  }, [])

  // Context value
  const value = {
    bookings,
    currentBooking,
    loading,
    services,
    barbers,
    createBooking,
    confirmBooking,
    cancelBooking,
    getUserBookings,
    getBarberBookings,
    isSlotAvailable,
    updateCurrentBooking,
    resetCurrentBooking,
  }

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  )
}

export default BookingContext
