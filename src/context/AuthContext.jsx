/**
 * Auth Context
 * 
 * Provides authentication state and methods throughout the app.
 * Handles user registration, login, logout with localStorage persistence.
 */

import React, { createContext, useState, useEffect, useCallback } from 'react'
import { STORAGE_KEYS, getStorageItem, setStorageItem, removeStorageItem } from '../utils/localStorageHelpers'

// Create the context
export const AuthContext = createContext(null)

/**
 * Auth Provider Component
 * Wraps the app to provide authentication functionality
 */
export const AuthProvider = ({ children }) => {
  // Current logged-in user
  const [user, setUser] = useState(null)
  // Loading state for initial auth check
  const [loading, setLoading] = useState(true)
  // Error state for auth operations
  const [error, setError] = useState(null)

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = getStorageItem(STORAGE_KEYS.USER)
    if (storedUser) {
      setUser(storedUser)
    }
    setLoading(false)
  }, [])

  /**
   * Register a new user
   * @param {object} userData - User registration data
   * @returns {object} Result with success status
   */
  const register = useCallback(async (userData) => {
    setError(null)
    
    try {
      // Get existing users
      const users = getStorageItem(STORAGE_KEYS.USERS, [])
      
      // Check if email already exists
      const existingUser = users.find(u => u.email === userData.email)
      if (existingUser) {
        setError('Email already registered')
        return { success: false, error: 'Email already registered' }
      }
      
      // Create new user object
      const newUser = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        password: userData.password, // In real app, this would be hashed
        phone: userData.phone || '',
        avatar: userData.avatar || null,
        createdAt: new Date().toISOString(),
      }
      
      // Save to users list
      const updatedUsers = [...users, newUser]
      setStorageItem(STORAGE_KEYS.USERS, updatedUsers)
      
      // Auto-login after registration
      const { password, ...userWithoutPassword } = newUser
      setUser(userWithoutPassword)
      setStorageItem(STORAGE_KEYS.USER, userWithoutPassword)
      
      return { success: true, user: userWithoutPassword }
    } catch (err) {
      setError('Registration failed')
      return { success: false, error: 'Registration failed' }
    }
  }, [])

  /**
   * Login user with email and password
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {object} Result with success status
   */
  const login = useCallback(async (email, password) => {
    setError(null)
    
    try {
      // Get users from storage
      const users = getStorageItem(STORAGE_KEYS.USERS, [])
      
      // Find user by email and password
      const foundUser = users.find(
        u => u.email === email && u.password === password
      )
      
      if (!foundUser) {
        setError('Invalid email or password')
        return { success: false, error: 'Invalid email or password' }
      }
      
      // Set user without password
      const { password: _, ...userWithoutPassword } = foundUser
      setUser(userWithoutPassword)
      setStorageItem(STORAGE_KEYS.USER, userWithoutPassword)
      
      return { success: true, user: userWithoutPassword }
    } catch (err) {
      setError('Login failed')
      return { success: false, error: 'Login failed' }
    }
  }, [])

  /**
   * Logout current user
   */
  const logout = useCallback(() => {
    setUser(null)
    removeStorageItem(STORAGE_KEYS.USER)
  }, [])

  /**
   * Update user profile
   * @param {object} updates - Profile updates
   * @returns {object} Result with success status
   */
  const updateProfile = useCallback((updates) => {
    if (!user) {
      return { success: false, error: 'Not logged in' }
    }
    
    try {
      // Update current user
      const updatedUser = { ...user, ...updates }
      setUser(updatedUser)
      setStorageItem(STORAGE_KEYS.USER, updatedUser)
      
      // Update in users list
      const users = getStorageItem(STORAGE_KEYS.USERS, [])
      const updatedUsers = users.map(u => 
        u.id === user.id ? { ...u, ...updates } : u
      )
      setStorageItem(STORAGE_KEYS.USERS, updatedUsers)
      
      return { success: true, user: updatedUser }
    } catch (err) {
      return { success: false, error: 'Update failed' }
    }
  }, [user])

  /**
   * Clear any auth errors
   */
  const clearError = useCallback(() => {
    setError(null)
  }, [])

  // Context value
  const value = {
    user,
    loading,
    error,
    isAuthenticated: !!user,
    register,
    login,
    logout,
    updateProfile,
    clearError,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext
