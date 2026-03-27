/**
 * Admin Context
 * 
 * Provides admin authentication and management functionality.
 * Includes hardcoded admin credentials and CRUD operations for services/barbers.
 */

import React, { createContext, useState, useEffect, useCallback } from 'react'
import { STORAGE_KEYS, getStorageItem, setStorageItem } from '../utils/localStorageHelpers'

// Create the context
export const AdminContext = createContext(null)

// Admin credentials (hardcoded)
const ADMIN_CREDENTIALS = {
  email: 'admin@elitecuts.com',
  password: 'admin123',
}

// Storage keys for admin data
const ADMIN_STORAGE_KEYS = {
  ADMIN_USER: 'elitecuts_admin',
  SERVICES: 'elitecuts_services',
  BARBERS: 'elitecuts_barbers',
}

// Default services data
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

// Default barbers data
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
 * Admin Provider Component
 */
export const AdminProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null)
  const [loading, setLoading] = useState(true)
  const [services, setServices] = useState([])
  const [barbers, setBarbers] = useState([])

  // Initialize data on mount
  useEffect(() => {
    // Check for existing admin session
    const storedAdmin = getStorageItem(ADMIN_STORAGE_KEYS.ADMIN_USER)
    if (storedAdmin) {
      setAdmin(storedAdmin)
    }

    // Load services (from storage or defaults)
    const storedServices = getStorageItem(ADMIN_STORAGE_KEYS.SERVICES)
    if (storedServices && storedServices.length > 0) {
      setServices(storedServices)
    } else {
      setServices(DEFAULT_SERVICES)
      setStorageItem(ADMIN_STORAGE_KEYS.SERVICES, DEFAULT_SERVICES)
    }

    // Load barbers (from storage or defaults)
    const storedBarbers = getStorageItem(ADMIN_STORAGE_KEYS.BARBERS)
    if (storedBarbers && storedBarbers.length > 0) {
      setBarbers(storedBarbers)
    } else {
      setBarbers(DEFAULT_BARBERS)
      setStorageItem(ADMIN_STORAGE_KEYS.BARBERS, DEFAULT_BARBERS)
    }

    setLoading(false)
  }, [])

  // Save services to storage when changed and dispatch event
  useEffect(() => {
    if (!loading && services.length > 0) {
      setStorageItem(ADMIN_STORAGE_KEYS.SERVICES, services)
      // Dispatch custom event to notify other components
      window.dispatchEvent(new CustomEvent('adminDataChanged', { detail: { type: 'services' } }))
    }
  }, [services, loading])

  // Save barbers to storage when changed and dispatch event
  useEffect(() => {
    if (!loading && barbers.length > 0) {
      setStorageItem(ADMIN_STORAGE_KEYS.BARBERS, barbers)
      // Dispatch custom event to notify other components
      window.dispatchEvent(new CustomEvent('adminDataChanged', { detail: { type: 'barbers' } }))
    }
  }, [barbers, loading])

  /**
   * Admin login
   */
  const adminLogin = useCallback((email, password) => {
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      const adminUser = {
        email: ADMIN_CREDENTIALS.email,
        name: 'Administrator',
        role: 'admin',
        loginTime: new Date().toISOString(),
      }
      setAdmin(adminUser)
      setStorageItem(ADMIN_STORAGE_KEYS.ADMIN_USER, adminUser)
      return { success: true }
    }
    return { success: false, error: 'Invalid admin credentials' }
  }, [])

  /**
   * Admin logout
   */
  const adminLogout = useCallback(() => {
    setAdmin(null)
    localStorage.removeItem(ADMIN_STORAGE_KEYS.ADMIN_USER)
  }, [])

  // ============================================
  // SERVICE CRUD OPERATIONS
  // ============================================

  const addService = useCallback((serviceData) => {
    const newService = {
      ...serviceData,
      id: Date.now(),
      active: true,
    }
    setServices(prev => [...prev, newService])
    return { success: true, service: newService }
  }, [])

  const updateService = useCallback((id, updates) => {
    setServices(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s))
    return { success: true }
  }, [])

  const deleteService = useCallback((id) => {
    setServices(prev => prev.filter(s => s.id !== id))
    return { success: true }
  }, [])

  const toggleServiceActive = useCallback((id) => {
    setServices(prev => prev.map(s => s.id === id ? { ...s, active: !s.active } : s))
    return { success: true }
  }, [])

  // ============================================
  // BARBER CRUD OPERATIONS
  // ============================================

  const addBarber = useCallback((barberData) => {
    const newBarber = {
      ...barberData,
      id: Date.now(),
      rating: 5.0,
      reviews: 0,
      active: true,
    }
    setBarbers(prev => [...prev, newBarber])
    return { success: true, barber: newBarber }
  }, [])

  const updateBarber = useCallback((id, updates) => {
    setBarbers(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b))
    return { success: true }
  }, [])

  const deleteBarber = useCallback((id) => {
    setBarbers(prev => prev.filter(b => b.id !== id))
    return { success: true }
  }, [])

  const toggleBarberActive = useCallback((id) => {
    setBarbers(prev => prev.map(b => b.id === id ? { ...b, active: !b.active } : b))
    return { success: true }
  }, [])

  // Context value
  const value = {
    admin,
    isAdmin: !!admin,
    loading,
    adminLogin,
    adminLogout,
    // Services
    services,
    addService,
    updateService,
    deleteService,
    toggleServiceActive,
    // Barbers
    barbers,
    addBarber,
    updateBarber,
    deleteBarber,
    toggleBarberActive,
    // Credentials for display
    adminCredentials: ADMIN_CREDENTIALS,
  }

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  )
}

export default AdminContext
