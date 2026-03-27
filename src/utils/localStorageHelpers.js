/**
 * Local Storage Helpers
 * 
 * Utility functions for interacting with browser's localStorage.
 * Provides type-safe get/set operations with JSON serialization.
 */

// Storage keys used throughout the application
export const STORAGE_KEYS = {
  USER: 'elitecuts_user',
  USERS: 'elitecuts_users',
  BOOKINGS: 'elitecuts_bookings',
  AUTH_TOKEN: 'elitecuts_auth_token',
}

/**
 * Get item from localStorage with JSON parsing
 * @param {string} key - Storage key
 * @param {*} defaultValue - Default value if key doesn't exist
 * @returns {*} Parsed value or default
 */
export const getStorageItem = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch (error) {
    console.error(`Error reading from localStorage key "${key}":`, error)
    return defaultValue
  }
}

/**
 * Set item in localStorage with JSON serialization
 * @param {string} key - Storage key
 * @param {*} value - Value to store
 * @returns {boolean} Success status
 */
export const setStorageItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch (error) {
    console.error(`Error writing to localStorage key "${key}":`, error)
    return false
  }
}

/**
 * Remove item from localStorage
 * @param {string} key - Storage key
 * @returns {boolean} Success status
 */
export const removeStorageItem = (key) => {
  try {
    localStorage.removeItem(key)
    return true
  } catch (error) {
    console.error(`Error removing localStorage key "${key}":`, error)
    return false
  }
}

/**
 * Clear all app-related items from localStorage
 * @returns {boolean} Success status
 */
export const clearAppStorage = () => {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key)
    })
    return true
  } catch (error) {
    console.error('Error clearing app storage:', error)
    return false
  }
}

/**
 * Check if localStorage is available
 * @returns {boolean} Availability status
 */
export const isStorageAvailable = () => {
  try {
    const testKey = '__storage_test__'
    localStorage.setItem(testKey, testKey)
    localStorage.removeItem(testKey)
    return true
  } catch (error) {
    return false
  }
}

/**
 * Get storage usage info
 * @returns {object} Storage usage details
 */
export const getStorageUsage = () => {
  let totalSize = 0
  const items = {}
  
  for (let key in localStorage) {
    if (localStorage.hasOwnProperty(key)) {
      const itemSize = localStorage[key].length * 2 // UTF-16 = 2 bytes per char
      items[key] = itemSize
      totalSize += itemSize
    }
  }
  
  return {
    totalBytes: totalSize,
    totalKB: (totalSize / 1024).toFixed(2),
    items,
  }
}
